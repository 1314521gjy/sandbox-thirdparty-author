# sandbox-thirdparty-author

第三方作者模拟沙箱·仅测试。

这是 `sandbox-hello` 的发行面测试仓，用于验证第三方插件从 GitHub raw 自动进入画布/网页端目录与安装链路。不是官方插件，不含生产业务。

## 文件

- `sandbox-hello.js`：客户端 ESM 插件（`format=module`），导出 CanvasPlugin 对象。
- `plugin.json`：插件清单（id/version/engines/permissions/contributes）。
- `SHA256SUMS`：发行文件校验和。
- 本仓不包含画布核心源码；发行 URL 指向 `sandbox-hello.js`。
- GitHub raw 的 `main` 地址在推送后可能因 CDN 缓存短暂返回旧文件；catalog 使用 commit pin 以保证 sha256 对齐。

## 插件

- id: `sandbox-hello`
- version: `0.1.0`
- action: `sandbox-hello:hello`（任意节点悬浮工具条 → “沙箱问候”，创建一张文本测试卡）
- permissions: network 无、secrets 无、storage=plugin、fs 无
- raw（release pin）: https://raw.githubusercontent.com/1314521gjy/sandbox-thirdparty-author/7cc9053cd4cdfbf01a44e9c973f01c816aac8c78/sandbox-hello.js
- sha256: `eb793619828f2fbaf3c2cf64155abe292b25f848ab146b2574ad3f72a01ebf19`

## 验证

仅用于 THIRDPARTY-SANDBOX-P1 测试筹备；catalog 注入/魔搭上传/画布安装属于阶段 2。
