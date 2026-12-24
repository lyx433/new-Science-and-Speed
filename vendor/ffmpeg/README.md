# ffmpeg.wasm 本地转码引擎

本目录用于在浏览器无法原生解码 HEVC/H.265 时，将视频在本地转换为 H.264 MP4。

来源与版本：

- `@ffmpeg/ffmpeg` 0.12.10（MIT）：<https://www.npmjs.com/package/@ffmpeg/ffmpeg/v/0.12.10>
- `@ffmpeg/core` 0.12.6（单线程版，MIT 包许可）：<https://www.npmjs.com/package/@ffmpeg/core/v/0.12.6>
- 项目主页：<https://github.com/ffmpegwasm/ffmpeg.wasm>

包含文件：

- `ffmpeg.js`：主线程 API
- `814.ffmpeg.js`：Web Worker 分块
- `ffmpeg-core.js`：FFmpeg WebAssembly 加载脚本
- `ffmpeg-core.wasm.part1`、`ffmpeg-core.wasm.part2`：供网页服务模式读取的解码核心分块，加载时按顺序重组
- `ffmpeg-offline-core.js`、`ffmpeg-offline-wasm-1.js`、`ffmpeg-offline-wasm-2.js`：供 `file://` 直接打开时离线加载的打包分块

所有文件均小于 GitHub 网页单文件 25 MB 的上传限制；分块会在浏览器内存中自动重组，无需手动合并。

`@ffmpeg/core` 内含 FFmpeg 与 libx264 等组件，其上游组件分别遵循各自的许可证；分发或商用前请同时核对 FFmpeg 与 x264 的许可证及所需声明。

网页只会在遇到当前浏览器不能原生解码的 HEVC 视频时加载这些文件。视频数据不会离开浏览器。
