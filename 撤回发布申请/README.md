# 发布申请撤回功能

`stPlannedPage.vue` 是在原始 Vue 3 组件基础上完成的完整修改版。

## 修改标识

- `<!-- 撤回发布申请 -->`：底部撤回按钮。
- `<!-- ==================== 撤回发布申请弹窗 ==================== -->`：`BaseDialog` 撤回弹窗。
- `showWithdrawButton`：按钮显示条件，使用接口返回的 `hasApplyPublish` 原始状态。
- `isShowWithdrawDialog`、`withdrawStatement`、`withdrawLoading`：弹窗及提交状态。
- `handleWithdrawPublish`、`closeWithdrawDialog`、`confirmWithdrawPublish`：打开、关闭、校验与确认流程。
- `withdrawDialogBtnInfo`：撤回弹窗按钮配置。
- `withdrawPublish`：撤回接口占位方法。

## 占位接口

```text
POST /ugtm/api/v1/solutionTopic/withdrawPublish
```

请求参数：

```js
{
  stEntityId: stId.value,
  withdrawStatement: statement,
}
```

后端接口确定后，替换 `withdrawPublish` 方法中的地址及参数字段即可。

## 当前状态与刷新链路

- `data.state` 赋给 `published`，表示发布状态。
- `data.hasApplyPublish` 赋给 `hasApplyStatus`，表示是否存在待处理的发布申请。
- 撤回成功后关闭弹窗、清空撤回声明，并调用现有 `refresh()`。
- `refresh()` 会重新调用 `getDetail()` 和 `getPublishDetail()`。
