// ../../../../Documents/Qoder/2026-10-24/07842353-plugins-repo/infinite-canvas/plugins/canvas/sdk/src/define-plugin.ts
function definePlugin(input) {
  return input;
}

// ../../../../Documents/Qoder/2026-10-24/07842353-plugins-repo/infinite-canvas/plugins/canvas/sdk/src/runtime.ts
function getRuntime() {
  const runtime = globalThis.InfiniteCanvasRuntime;
  if (!runtime) {
    throw new Error("[plugin-sdk] Infinite Canvas \u8FD0\u884C\u65F6\u672A\u5C31\u7EEA:\u8BF7\u5728\u753B\u5E03\u5BBF\u4E3B\u4E2D\u52A0\u8F7D\u672C\u63D2\u4EF6");
  }
  return runtime;
}
var lucide = getRuntime().lucide;

// src/index.ts
var index_default = definePlugin({
  id: "sandbox-hello",
  name: "\u6C99\u7BB1\u95EE\u5019",
  version: "0.1.0",
  description: "\u7B2C\u4E09\u65B9\u4F5C\u8005\u6A21\u62DF\u6C99\u7BB1\uFF1A\u5728\u4EFB\u610F\u8282\u70B9\u60AC\u6D6E\u5DE5\u5177\u6761\u6CE8\u5165\u4E00\u4E2A\u6700\u5C0F\u52A8\u4F5C\uFF0C\u4EC5\u7528\u4E8E\u94FE\u8DEF\u6D4B\u8BD5\u3002",
  defaultEnabled: true,
  permissions: { network: [], secrets: "none", storage: "plugin", fs: "none" },
  nodes: [],
  actions: [
    {
      id: "sandbox-hello:hello",
      title: "\u6C99\u7BB1\u95EE\u5019",
      label: "\u6C99\u7BB1",
      icon: "\u{1F44B}",
      toolbarOrder: 990,
      when: () => true,
      run: ({ node, host }) => {
        const stamp = (/* @__PURE__ */ new Date()).toLocaleTimeString("zh-CN", { hour12: false });
        host.createNodeAtCenter("text", {
          content: `sandbox-hello \u5DF2\u89E6\u53D1
\u8282\u70B9\uFF1A${node.title || node.id}
\u65F6\u95F4\uFF1A${stamp}`
        });
      }
    }
  ]
});
export {
  index_default as default
};
