const { defineConfig } = require("@vue/cli-service");
const path = require("path");

/**
 * unplugin 兼容 CJS / ESM
 */
const AutoImportModule = require("unplugin-auto-import/webpack");
const ComponentsModule = require("unplugin-vue-components/webpack");

const AutoImport = AutoImportModule.default || AutoImportModule;
const Components = ComponentsModule.default || ComponentsModule;

const ElementPlus = require("unplugin-element-plus/webpack");
const {
  ElementPlusResolver,
} = require("unplugin-vue-components/resolvers");

/**
 * Element Plus Icons
 *
 * 原来：
 * const iconNames = Object.keys(Icons);
 * iconNames.includes(componentName)
 *
 * 改成 Set：
 * iconNames.has(componentName)
 *
 * 组件解析次数比较多时，Set 查询效率更稳定。
 */
const Icons = require("@element-plus/icons-vue");
const iconNames = new Set(Object.keys(Icons));

const isProd = process.env.NODE_ENV === "production";

/**
 * ============================================================
 * mark 清理
 * ============================================================
 */

const MARK_CSS_PROP_RE = /^placeholder-mark-id$/i;

const MARK_COMMENT_RE =
  /(?:^|[|;\s])(?:random:\d+|range:\d+-\d+|(?:script|style|template):\d+-\d+)(?:$|[|;\s])/;

const MARK_TEMPLATE_ATTR_RE =
  /^(?:data-mark(?:-[\w-]+)?|placeholder-mark-id)$/i;

/**
 * PostCSS：
 * 删除 CSS 中 mark 属性、mark 注释
 */
const removeMarkCssPlugin = {
  postcssPlugin: "remove-mark-css-plugin",

  Declaration(decl) {
    if (MARK_CSS_PROP_RE.test(String(decl.prop || ""))) {
      decl.remove();
    }
  },

  Comment(comment) {
    if (MARK_COMMENT_RE.test(comment.text || "")) {
      comment.remove();
    }
  },
};

/**
 * Vue template compiler：
 * 删除 template 中 data-mark-* 属性
 */
const removeMarkTemplateCompilerModule = {
  preTransformNode(el) {
    removeMarkTemplateAttrs(el);
    return el;
  },

  transformNode(el) {
    removeMarkTemplateAttrs(el);
    return el;
  },
};

function removeMarkTemplateAttrs(el) {
  if (!el) {
    return;
  }

  if (Array.isArray(el.attrsList)) {
    el.attrsList = el.attrsList.filter(
      attr => !isMarkTemplateAttr(attr && attr.name)
    );
  }

  if (el.attrsMap) {
    Object.keys(el.attrsMap).forEach(name => {
      if (isMarkTemplateAttr(name)) {
        delete el.attrsMap[name];
      }
    });
  }

  if (Array.isArray(el.attrs)) {
    el.attrs = el.attrs.filter(
      attr => !isMarkTemplateAttr(attr && attr.name)
    );
  }
}

function isMarkTemplateAttr(name) {
  return MARK_TEMPLATE_ATTR_RE.test(String(name || ""));
}

/**
 * ============================================================
 * Terser
 * ============================================================
 *
 * Vue CLI production 本身已经会启用 Terser，
 * 这里只保留你需要的：
 *
 * 1. 删除无用代码
 * 2. Tree Shaking 辅助
 * 3. 不删除 console
 * 4. 不输出注释
 *
 * passes 不建议继续设置成 2。
 * passes=2 会为了很小的体积收益增加压缩时间。
 */
function patchTerserOptions(args) {
  const options = args[0] || {};

  options.terserOptions = options.terserOptions || {};

  options.terserOptions.compress = {
    ...(options.terserOptions.compress || {}),

    side_effects: true,
    dead_code: true,
    unused: true,
    evaluate: true,

    /**
     * 保留 console
     */
    drop_console: false,

    /**
     * 1 次基本已经够了。
     *
     * 如果以后明确追求极限包体，
     * 可以重新设置为 2。
     */
    passes: 1,
  };

  options.terserOptions.format = {
    ...(options.terserOptions.format || {}),
    comments: false,
  };

  /**
   * 不生成 LICENSE.txt 等注释文件
   */
  options.extractComments = false;

  args[0] = options;

  return args;
}

/**
 * ============================================================
 * path
 * ============================================================
 */

function resolve(dir) {
  return path.join(__dirname, dir);
}

/**
 * ============================================================
 * 本地开发域名
 * ============================================================
 */

// 占位域名：使用时请替换为实际的本地开发域名。
let hostName = "localhost.example.com";

const serveUgtm = process.env.SERVE_UGTM;

if (serveUgtm === "ugtm") {
  hostName = "localhost.ugtm.example.com";
}

/**
 * ============================================================
 * Vue CLI
 * ============================================================
 */

module.exports = defineConfig({
  /**
   * ----------------------------------------------------------
   * Babel
   * ----------------------------------------------------------
   *
   * 原来：
   *
   * transpileDependencies: true
   *
   * 会让 babel-loader 去处理所有 node_modules。
   *
   * Vue CLI 官方也明确说明：
   * 全量 transpileDependencies 会降低构建性能。
   *
   * 正常 Vue3 + Element Plus 项目建议 false。
   *
   * 如果以后发现某个旧依赖需要 Babel：
   *
   * transpileDependencies: [
   *   "xxx-package"
   * ]
   */
  transpileDependencies: false,

  /**
   * 相对路径部署
   */
  publicPath: "./",

  /**
   * 输出目录
   */
  outputDir: "UgtmPlatformWeb",

  /**
   * 生产环境禁止 sourcemap
   *
   * 可以减少：
   * 1. 打包时间
   * 2. 产物体积
   */
  productionSourceMap: false,

  /**
   * ==========================================================
   * Dev Server
   * ==========================================================
   */
  devServer: {
    host: hostName,
    open: true,
    https: true,
    port: 8080,

    historyApiFallback: true,

    proxy: {
      "/IntelligentQaService/": {
        // 占位 IP：192.0.2.0/24 是专用于文档示例的地址段。
        target: "http://192.0.2.10:60001",
        changeOrigin: true,
        secure: false,
      },

      "/llm-chat-service/": {
        // AI 数字人调平台大小模型
        // 占位域名：使用时请替换为实际服务地址。
        target: "https://ai.example.com/",
        changeOrigin: true,
        secure: false,
      },

      "/exp-user-common/": {
        // 占位域名：使用时请替换为实际服务地址。
        target: "http://ugtm-sit.example.com/",
        changeOrigin: true,
        secure: false,
      },
    },
  },

  /**
   * ==========================================================
   * chainWebpack
   * ==========================================================
   */
  chainWebpack: config => {
    /**
     * alias
     */
    config.resolve.alias
      .set("@P", resolve("./public"))
      .set("@", resolve("./src"));

    /**
     * template mark 清理
     */
    config.module
      .rule("vue")
      .use("vue-loader")
      .tap(options => {
        const nextOptions = options || {};

        const compilerOptions =
          nextOptions.compilerOptions || {};

        const modules =
          compilerOptions.modules || [];

        nextOptions.compilerOptions = {
          ...compilerOptions,

          modules: [
            ...modules,
            removeMarkTemplateCompilerModule,
          ],
        };

        return nextOptions;
      });

    /**
     * development 不处理下面 production 优化
     */
    if (!isProd) {
      return;
    }

    /**
     * Terser
     */
    const minimizers =
      config.optimization.minimizers;

    if (
      minimizers &&
      minimizers.has &&
      minimizers.has("terser")
    ) {
      config.optimization
        .minimizer("terser")
        .tap(patchTerserOptions);
    }
  },

  /**
   * ==========================================================
   * Webpack
   * ==========================================================
   */
  configureWebpack: {
    /**
     * --------------------------------------------------------
     * Webpack filesystem cache
     * --------------------------------------------------------
     *
     * Webpack 5 production 默认并不会开启 filesystem cache。
     *
     * 开启以后：
     *
     * 第一次 build：
     * 正常构建
     *
     * 第二次 build：
     * 可以复用 webpack module cache
     *
     * 对大型 Vue 项目非常有价值。
     */
    cache: {
      type: "filesystem",

      /**
       * vue.config.js 改变以后自动失效
       */
      buildDependencies: {
        config: [__filename],
      },

      /**
       * 避免不同启动环境共用错误缓存
       */
      name: [
        "ugtm",
        process.env.NODE_ENV || "development",
        serveUgtm || "default",
      ].join("-"),
    },

    /**
     * --------------------------------------------------------
     * 插件
     * --------------------------------------------------------
     */
    plugins: [
      /**
       * 自动导入：
       *
       * ref
       * reactive
       * computed
       * ElMessage
       * ...
       */
      AutoImport({
        resolvers: [
          ElementPlusResolver(),
        ],
      }),

      /**
       * 自动注册 Vue Component
       */
      Components({
        resolvers: [
          /**
           * Element Plus
           */
          ElementPlusResolver(),

          /**
           * Element Plus Icon
           *
           * <Edit />
           *
           * 自动：
           *
           * import {
           *   Edit
           * } from "@element-plus/icons-vue";
           */
          componentName => {
            if (iconNames.has(componentName)) {
              return {
                name: componentName,
                from: "@element-plus/icons-vue",
              };
            }

            return undefined;
          },
        ],
      }),

      /**
       * Element Plus style transform
       */
      ElementPlus({
        useSource: false,
      }),
    ],

    /**
     * --------------------------------------------------------
     * Webpack 文件名
     * --------------------------------------------------------
     *
     * 重点修改。
     *
     * 原来：
     *
     * main.20260811150000.abcdefg.js
     *
     * 即使 main.js 内容完全没变化，
     * 下一次 build 时间戳改变：
     *
     * main.20260811151000.xxxxxxx.js
     *
     * 浏览器缓存直接全部失效。
     *
     * contenthash：
     *
     * 内容不变
     *     ↓
     * hash 不变
     *     ↓
     * 浏览器继续使用缓存
     */
    output: {
      filename: isProd
        ? "assets/js/[name].[contenthash:8].js"
        : "assets/js/[name].js",

      chunkFilename: isProd
        ? "assets/js/[name].[contenthash:8].js"
        : "assets/js/[name].js",
    },

    /**
     * --------------------------------------------------------
     * Sourcemap
     * --------------------------------------------------------
     *
     * development：
     * eval-cheap-module-source-map
     *
     * 相比完整 source-map：
     * rebuild / HMR 更快。
     *
     * production：
     * false
     */
    devtool: isProd
      ? false
      : "eval-cheap-module-source-map",

    /**
     * --------------------------------------------------------
     * Webpack optimization
     * --------------------------------------------------------
     */
    optimization: isProd
      ? {
          /**
           * 稳定 module id
           *
           * 某个业务模块改变，
           * 不容易导致其他 chunk hash 连锁变化。
           */
          moduleIds: "deterministic",

          /**
           * 稳定 chunk id
           */
          chunkIds: "deterministic",

          /**
           * Webpack runtime 独立。
           *
           * main / vendor 内容没改变时，
           * 缓存更加稳定。
           */
          runtimeChunk: "single",

          splitChunks: {
            /**
             * 同时处理：
             *
             * initial chunk
             * async chunk
             */
            chunks: "all",

            /**
             * 30KB 以下模块通常没必要单独拆。
             */
            minSize: 30 * 1024,

            /**
             * 原来只有：
             *
             * maxAsyncRequests: 5
             * maxInitialRequests: 3
             *
             * 太保守。
             *
             * HTTP/2 环境下可以允许更多并行 chunk。
             */
            maxAsyncRequests: 20,

            maxInitialRequests: 10,

            /**
             * 300 KB。
             *
             * 原来是 50 KB：
             *
             * maxSize: 50000
             *
             * 太小，很容易把 bundle 切得过碎。
             *
             * maxSize 本身只是 Webpack 的拆分提示。
             */
            maxSize: 300 * 1024,

            /**
             * 防止拆完以后残留一个特别小的 chunk。
             */
            minRemainingSize: 30 * 1024,

            cacheGroups: {
              /**
               * ==================================================
               * Vue 核心
               * ==================================================
               *
               * Vue / Vue Router / Pinia / @vue/*
               *
               * 单独形成稳定缓存。
               */
              vue: {
                test:
                  /[\\/]node_modules[\\/](vue|vue-router|pinia|@vue)[\\/]/,

                name: "chunk-vue",

                chunks: "all",

                priority: 40,

                reuseExistingChunk: true,
              },

              /**
               * ==================================================
               * Element Plus
               * ==================================================
               */
              elementPlus: {
                test:
                  /[\\/]node_modules[\\/](element-plus|@element-plus)[\\/]/,

                name: "chunk-element-plus",

                chunks: "all",

                priority: 30,

                reuseExistingChunk: true,
              },

              /**
               * ==================================================
               * 第三方依赖
               * ==================================================
               */
              vendors: {
                test: /[\\/]node_modules[\\/]/,

                name: "chunk-vendors",

                chunks: "all",

                priority: 10,

                reuseExistingChunk: true,
              },

              /**
               * ==================================================
               * 项目公共代码
               * ==================================================
               *
               * 被至少两个 chunk 使用：
               *
               * A page
               *      \
               *       common
               *      /
               * B page
               *
               * 就抽出来。
               */
              common: {
                name: "chunk-common",

                minChunks: 2,

                chunks: "all",

                priority: 5,

                reuseExistingChunk: true,
              },
            },
          },
        }
      : {},
  },

  /**
   * ==========================================================
   * CSS
   * ==========================================================
   */
  css: {
    loaderOptions: {
      postcss: {
        postcssOptions: {
          plugins: [
            removeMarkCssPlugin,
          ],
        },
      },
    },
  },
});
