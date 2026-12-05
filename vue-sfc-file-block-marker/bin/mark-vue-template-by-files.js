#!/usr/bin/env node

const fs = require("fs");
const path = require("path");

function parseCliArgs(argv) {
  const options = {
    inputFile: null,
    dryRun: false,
    backup: false,
  };

  for (const arg of argv) {
    if (!arg.startsWith("--") && !options.inputFile) {
      options.inputFile = arg;
      continue;
    }

    if (arg === "--dry-run") {
      options.dryRun = true;
      continue;
    }

    if (arg === "--backup") {
      options.backup = true;
      continue;
    }

    throw new Error(`未知参数：${arg}`);
  }

  if (!options.inputFile) {
    throw new Error("缺少 ranges.json 参数");
  }

  return options;
}

function getVueFileListFromInput(inputData) {
  if (Array.isArray(inputData)) {
    return inputData.filter(
      (item) => typeof item === "string" && item.trim() !== ""
    );
  }

  if (inputData && typeof inputData === "object") {
    return Object.keys(inputData);
  }

  return [];
}

function readFileListFromRangesJson(inputFile) {
  const absInputPath = path.resolve(process.cwd(), inputFile);

  if (!fs.existsSync(absInputPath)) {
    throw new Error(`ranges.json 不存在：${absInputPath}`);
  }

  const rawText = fs.readFileSync(absInputPath, "utf8").replace(/^\uFEFF/, "");
  const inputData = JSON.parse(rawText);
  const fileList = getVueFileListFromInput(inputData);

  if (!fileList.length) {
    throw new Error("ranges.json 中没有找到需要处理的 Vue 文件");
  }

  return fileList;
}

function isVueFile(filePath) {
  return filePath.toLowerCase().endsWith(".vue");
}

function parseTagAt(source, index) {
  if (source[index] !== "<") return null;

  let cursor = index + 1;
  let closing = false;

  if (source[cursor] === "/") {
    closing = true;
    cursor++;
  }

  if (!/[A-Za-z]/.test(source[cursor] || "")) return null;

  const nameStart = cursor;

  while (/[A-Za-z0-9:_\-.]/.test(source[cursor] || "")) cursor++;

  const nameEnd = cursor;
  let quote = null;

  while (cursor < source.length) {
    const char = source[cursor];

    if (quote) {
      if (char === quote) quote = null;
    } else if (char === '"' || char === "'") {
      quote = char;
    } else if (char === ">") {
      const beforeEnd = source.slice(nameEnd, cursor);

      return {
        start: index,
        end: cursor,
        closing,
        name: source.slice(nameStart, nameEnd),
        nameLower: source.slice(nameStart, nameEnd).toLowerCase(),
        nameEnd,
        selfClosing: !closing && /\/\s*$/.test(beforeEnd),
      };
    }

    cursor++;
  }

  return null;
}

function skipHtmlComment(source, index) {
  const end = source.indexOf("-->", index + 4);
  return end < 0 ? source.length : end + 3;
}

function skipInterpolation(source, index) {
  let cursor = index + 2;
  let quote = null;
  let escaped = false;
  let lineComment = false;
  let blockComment = false;

  while (cursor < source.length) {
    const char = source[cursor];
    const next = source[cursor + 1];

    if (lineComment) {
      if (char === "\n" || char === "\r") lineComment = false;
      cursor++;
      continue;
    }

    if (blockComment) {
      if (char === "*" && next === "/") {
        blockComment = false;
        cursor += 2;
      } else {
        cursor++;
      }
      continue;
    }

    if (quote) {
      if (escaped) {
        escaped = false;
      } else if (char === "\\") {
        escaped = true;
      } else if (char === quote) {
        quote = null;
      }
      cursor++;
      continue;
    }

    if (char === '"' || char === "'" || char === "`") {
      quote = char;
      cursor++;
      continue;
    }

    if (char === "/" && next === "/") {
      lineComment = true;
      cursor += 2;
      continue;
    }

    if (char === "/" && next === "*") {
      blockComment = true;
      cursor += 2;
      continue;
    }

    if (char === "}" && next === "}") return cursor + 2;

    cursor++;
  }

  return source.length;
}

function findMatchingClosingTag(source, openTag) {
  const rawTextTags = new Set([
    "script",
    "style",
    "textarea",
    "title",
    "xmp",
    "iframe",
    "noembed",
    "noframes",
  ]);

  if (rawTextTags.has(openTag.nameLower)) {
    const closePattern = new RegExp(`<\\/\\s*${openTag.nameLower}\\s*>`, "ig");
    closePattern.lastIndex = openTag.end + 1;
    const match = closePattern.exec(source);
    return match ? parseTagAt(source, match.index) : null;
  }

  let depth = 1;
  let cursor = openTag.end + 1;

  while (cursor < source.length) {
    if (source.startsWith("<!--", cursor)) {
      cursor = skipHtmlComment(source, cursor);
      continue;
    }

    if (source.startsWith("{{", cursor)) {
      cursor = skipInterpolation(source, cursor);
      continue;
    }

    const tag = parseTagAt(source, cursor);

    if (!tag) {
      cursor++;
      continue;
    }

    if (tag.nameLower === openTag.nameLower) {
      if (tag.closing) {
        depth--;
        if (depth === 0) return tag;
      } else if (!tag.selfClosing) {
        depth++;
      }
    }

    if (!tag.closing && !tag.selfClosing && rawTextTags.has(tag.nameLower)) {
      const rawCloseTag = findMatchingClosingTag(source, tag);
      cursor = rawCloseTag ? rawCloseTag.end + 1 : tag.end + 1;
      continue;
    }

    cursor = tag.end + 1;
  }

  return null;
}

function readOpenTagAttributes(source, tag) {
  const attributes = [];
  let cursor = tag.nameEnd;

  while (cursor < tag.end) {
    while (/\s/.test(source[cursor] || "")) cursor++;
    if (cursor >= tag.end || source[cursor] === "/") break;

    const nameStart = cursor;

    while (cursor < tag.end && !/[\s=/>]/.test(source[cursor])) cursor++;

    const name = source.slice(nameStart, cursor);
    while (/\s/.test(source[cursor] || "")) cursor++;

    let value = null;

    if (source[cursor] === "=") {
      cursor++;
      while (/\s/.test(source[cursor] || "")) cursor++;

      const quote = source[cursor];

      if (quote === '"' || quote === "'") {
        cursor++;
        const valueStart = cursor;
        while (cursor < tag.end && source[cursor] !== quote) cursor++;
        value = source.slice(valueStart, cursor);
        if (source[cursor] === quote) cursor++;
      } else {
        const valueStart = cursor;
        while (cursor < tag.end && !/[\s>]/.test(source[cursor])) cursor++;
        value = source.slice(valueStart, cursor);
      }
    }

    if (name) attributes.push({ name, value });
  }

  return attributes;
}

function hasDataMarkInTag(source, tag) {
  return readOpenTagAttributes(source, tag).some((item) =>
    /^data-mark-\d+$/i.test(item.name)
  );
}

function isHtmlTemplateBlock(source, tag) {
  const attributes = readOpenTagAttributes(source, tag);
  if (attributes.some((item) => item.name.toLowerCase() === "src")) return false;

  const langAttribute = attributes.find(
    (item) => item.name.toLowerCase() === "lang"
  );

  if (!langAttribute) return true;
  if (langAttribute.value == null) return false;

  return (
    langAttribute.value === "" ||
    langAttribute.value.toLowerCase() === "html"
  );
}

function findTemplateBlockOffsets(source) {
  const blocks = [];
  let cursor = 0;

  while (cursor < source.length) {
    if (source.startsWith("<!--", cursor)) {
      cursor = skipHtmlComment(source, cursor);
      continue;
    }

    const openTag = parseTagAt(source, cursor);

    if (!openTag || openTag.closing) {
      cursor++;
      continue;
    }

    const closeTag = openTag.selfClosing
      ? null
      : findMatchingClosingTag(source, openTag);

    if (
      openTag.nameLower === "template" &&
      closeTag &&
      isHtmlTemplateBlock(source, openTag)
    ) {
      blocks.push({
        type: "template",
        openTag,
        closeTag,
        contentStart: openTag.end + 1,
        contentEnd: closeTag.start,
      });
    }

    cursor = closeTag ? closeTag.end + 1 : openTag.end + 1;
  }

  return blocks;
}

function lineNumberAtOffset(source, offset) {
  let line = 1;

  for (let index = 0; index < offset; index++) {
    if (source[index] === "\n") line++;
  }

  return line;
}

function detectTemplateBlocks(lines) {
  const source = lines.join("\n");

  return findTemplateBlockOffsets(source).map((block) => {
    const openLine = lineNumberAtOffset(source, block.openTag.start);
    const openEndLine = lineNumberAtOffset(source, block.openTag.end);
    const closeLine = lineNumberAtOffset(source, block.closeTag.start);

    return {
      type: "template",
      openLine,
      openEndLine,
      closeLine,
      contentStartLine: openEndLine + 1,
      contentEndLine: closeLine - 1,
    };
  });
}

function createRandomId(usedIds = new Set()) {
  for (let attempt = 0; attempt < 1000; attempt++) {
    const id = Math.floor(Math.random() * 90000000) + 10000000;
    if (!usedIds.has(id)) return id;
  }

  for (let id = 10000000; id <= 99999999; id++) {
    if (!usedIds.has(id)) return id;
  }

  throw new Error("无法生成唯一的 data-mark ID");
}

function collectUsedDataMarkIds(source) {
  const ids = new Set();
  const pattern = /\bdata-mark-(\d+)\b/g;
  let match;

  while ((match = pattern.exec(source))) ids.add(Number(match[1]));

  return ids;
}

function collectMarkInsertions(source, start, end, usedIds) {
  const insertions = [];
  const rawTextTags = new Set([
    "script",
    "style",
    "textarea",
    "title",
    "xmp",
    "iframe",
    "noembed",
    "noframes",
  ]);
  let cursor = start;

  while (cursor < end) {
    if (source.startsWith("<!--", cursor)) {
      cursor = Math.min(skipHtmlComment(source, cursor), end);
      continue;
    }

    if (source.startsWith("{{", cursor)) {
      cursor = Math.min(skipInterpolation(source, cursor), end);
      continue;
    }

    const tag = parseTagAt(source, cursor);

    if (!tag || tag.end >= end) {
      cursor++;
      continue;
    }

    if (
      !tag.closing &&
      tag.nameLower !== "template" &&
      !hasDataMarkInTag(source, tag)
    ) {
      const id = createRandomId(usedIds);
      usedIds.add(id);
      insertions.push({ index: tag.nameEnd, text: ` data-mark-${id}` });
    }

    if (!tag.closing && !tag.selfClosing && rawTextTags.has(tag.nameLower)) {
      const closeTag = findMatchingClosingTag(source, tag);
      cursor = closeTag ? closeTag.end + 1 : tag.end + 1;
      continue;
    }

    cursor = tag.end + 1;
  }

  return insertions;
}

function applyInsertions(source, insertions) {
  let nextSource = source;

  for (const insertion of [...insertions].sort((a, b) => b.index - a.index)) {
    nextSource =
      nextSource.slice(0, insertion.index) +
      insertion.text +
      nextSource.slice(insertion.index);
  }

  return nextSource;
}

function insertDataMarkIntoTemplateLine(line) {
  const usedIds = collectUsedDataMarkIds(line);
  const insertions = collectMarkInsertions(line, 0, line.length, usedIds);

  return {
    changed: insertions.length > 0,
    line: applyInsertions(line, insertions),
    inserted: insertions.length,
  };
}

function processTemplateBlock(lines, block) {
  const startIndex = Math.max(0, block.contentStartLine - 1);
  const endIndex = Math.min(lines.length, block.contentEndLine);

  if (startIndex >= endIndex) return 0;

  const fragment = lines.slice(startIndex, endIndex).join("\n");
  const result = insertDataMarkIntoTemplateLine(fragment);

  if (result.changed) {
    lines.splice(startIndex, endIndex - startIndex, ...result.line.split("\n"));
  }

  return result.inserted;
}

function processVueFile(filePath, options) {
  const absFilePath = path.resolve(process.cwd(), filePath);

  if (!isVueFile(absFilePath)) {
    console.log(`[skip] ${filePath} 不是 .vue 文件`);
    return {
      changed: false,
      inserted: 0,
    };
  }

  if (!fs.existsSync(absFilePath)) {
    console.log(`[skip] ${filePath} 文件不存在`);
    return {
      changed: false,
      inserted: 0,
    };
  }

  const content = fs.readFileSync(absFilePath, "utf8");
  const templateBlocks = findTemplateBlockOffsets(content);

  if (!templateBlocks.length) {
    console.log(`[skip] ${filePath} 没有 template 块`);
    return {
      changed: false,
      inserted: 0,
    };
  }

  const usedIds = collectUsedDataMarkIds(content);
  const insertions = templateBlocks.flatMap((block) =>
    collectMarkInsertions(
      content,
      block.contentStart,
      block.contentEnd,
      usedIds
    )
  );
  const totalInserted = insertions.length;

  if (totalInserted === 0) {
    console.log(`[skip] ${filePath} 没有可插入标签或已经插过`);
    return {
      changed: false,
      inserted: 0,
    };
  }

  const nextContent = applyInsertions(content, insertions);

  if (options.dryRun) {
    console.log(`[dry-run] ${filePath} 将插入 ${totalInserted} 个 data-mark`);
    return {
      changed: true,
      inserted: totalInserted,
    };
  }

  if (options.backup) {
    fs.writeFileSync(`${absFilePath}.bak`, content, "utf8");
    console.log(`[backup] ${absFilePath}.bak`);
  }

  fs.writeFileSync(absFilePath, nextContent, "utf8");
  console.log(`[ok] ${filePath} 插入 ${totalInserted} 个 data-mark`);

  return {
    changed: true,
    inserted: totalInserted,
  };
}

function main() {
  const options = parseCliArgs(process.argv.slice(2));
  const fileList = readFileListFromRangesJson(options.inputFile);
  let fileCount = 0;
  let changedCount = 0;
  let insertedCount = 0;

  for (const filePath of fileList) {
    fileCount++;

    const result = processVueFile(filePath, options);

    if (result.changed) {
      changedCount++;
      insertedCount += result.inserted;
    }
  }

  console.log("");
  console.log("完成：");
  console.log(`- ranges.json 文件数：${fileCount}`);
  console.log(`- 变更文件数：${changedCount}`);
  console.log(`- 插入 data-mark 数：${insertedCount}`);

  if (options.dryRun) {
    console.log("");
    console.log("当前是 --dry-run 模式，没有写入文件。");
  }
}

if (require.main === module) {
  try {
    main();
  } catch (error) {
    console.error(`[error] ${error.message}`);
    process.exit(1);
  }
}

module.exports = {
  detectTemplateBlocks,
  getVueFileListFromInput,
  insertDataMarkIntoTemplateLine,
  processTemplateBlock,
  processVueFile,
};
