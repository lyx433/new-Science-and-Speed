# MediaPipe Pose 本地姿态识别引擎

本目录用于在浏览器本地识别人体 33 个姿态关键点，不向服务器上传视频帧。

来源与版本：

- `@mediapipe/tasks-vision` 1.4.0（Apache-2.0）
- Pose Landmarker Full Float16 模型
- 项目主页：<https://github.com/google-ai-edge/mediapipe>
- 模型说明：<https://ai.google.dev/edge/mediapipe/solutions/vision/pose_landmarker>

包含文件：

- `vision_bundle.mjs`：浏览器姿态识别模块
- `wasm/vision_wasm_internal.js`、`wasm/vision_wasm_internal.wasm`：浏览器 Wasm 推理核心
- `pose_landmarker_full.task`：33 关键点人体姿态模型
- `pose-offline-core.js`、`pose-offline-wasm.js`、`pose-offline-model.js`：供 `file://` 直接打开时离线加载的打包分块
- 所有离线分块均小于 GitHub 网页单文件 25 MB 的上传限制，页面会在浏览器内存中自动加载并组合
- `LICENSE`、`NOTICE`：上游许可证与声明

姿态关键点仅用于二维角度计算与训练建议，不等同于三维动作捕捉或医学诊断。
