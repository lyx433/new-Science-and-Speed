(() => {
  "use strict";

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
  const lerp = (a, b, t) => a + (b - a) * t;
  const quantile = (values, q) => {
    if (!values.length) return 0;
    const sorted = [...values].sort((a, b) => a - b);
    const position = (sorted.length - 1) * q;
    const lower = Math.floor(position);
    const upper = Math.ceil(position);
    return lerp(sorted[lower], sorted[upper], position - lower);
  };

  const els = {
    landingView: $("#landingView"),
    workspaceView: $("#workspaceView"),
    fileInput: $("#fileInput"),
    demoButton: $("#demoButton"),
    backHome: $("#backHome"),
    projectName: $("#projectName"),
    sourceBadge: $("#sourceBadge"),
    sessionTitle: $("#sessionTitle"),
    sessionMeta: $("#sessionMeta"),
    modeDescription: $("#modeDescription"),
    modeSwitch: $("#modeSwitch"),
    replaceVideoButton: $("#replaceVideoButton"),
    exportButton: $("#exportButton"),
    overlayToggle: $("#overlayToggle"),
    overlayToggleLabel: $("#overlayToggleLabel"),
    calibrateToggle: $("#calibrateToggle"),
    measureToggle: $("#measureToggle"),
    measureToggleLabel: $("#measureToggleLabel"),
    zoomControls: $("#zoomControls"),
    zoomOutButton: $("#zoomOutButton"),
    zoomResetButton: $("#zoomResetButton"),
    zoomInButton: $("#zoomInButton"),
    zoomValue: $("#zoomValue"),
    videoShell: $("#videoShell"),
    videoAspect: $("#videoAspect"),
    video: $("#analysisVideo"),
    demoCanvas: $("#demoCanvas"),
    overlayCanvas: $("#overlayCanvas"),
    calibrationHint: $("#calibrationHint"),
    measurementTray: $("#measurementTray"),
    measurementScaleInfo: $("#measurementScaleInfo"),
    measurementList: $("#measurementList"),
    scaleLengthInput: $("#scaleLengthInput"),
    setScaleButton: $("#setScaleButton"),
    clearSegmentsButton: $("#clearSegmentsButton"),
    trackingAlert: $("#trackingAlert"),
    processingOverlay: $("#processingOverlay"),
    processingTitle: $("#processingTitle"),
    processingText: $("#processingText"),
    processingBar: $("#processingBar"),
    processingPercent: $("#processingPercent"),
    processingCancelButton: $("#processingCancelButton"),
    timecodeBadge: $("#timecodeBadge"),
    phaseBadge: $("#phaseBadge"),
    stepBackButton: $("#stepBackButton"),
    playButton: $("#playButton"),
    stepForwardButton: $("#stepForwardButton"),
    currentTimeLabel: $("#currentTimeLabel"),
    durationLabel: $("#durationLabel"),
    speedControl: $("#speedControl"),
    distanceInput: $("#distanceInput"),
    distanceControl: $("#distanceControl"),
    keyboardTip: $("#keyboardTip"),
    gaitActions: $("#gaitActions"),
    markContactButton: $("#markContactButton"),
    markOffButton: $("#markOffButton"),
    undoEventButton: $("#undoEventButton"),
    clearEventsButton: $("#clearEventsButton"),
    poseActions: $("#poseActions"),
    poseFrameButton: $("#poseFrameButton"),
    poseStepsButton: $("#poseStepsButton"),
    poseTrackButton: $("#poseTrackButton"),
    poseTrackButtonLabel: $("#poseTrackButtonLabel"),
    timelineLabels: $("#timelineLabels"),
    timeline: $("#timeline"),
    timelinePhases: $("#timelinePhases"),
    timelineProgress: $("#timelineProgress"),
    timelineEvents: $("#timelineEvents"),
    timelineThumb: $("#timelineThumb"),
    confidencePill: $("#confidencePill"),
    scoreRingValue: $("#scoreRingValue"),
    scoreValue: $("#scoreValue"),
    scoreHeadline: $("#scoreHeadline"),
    scoreDescription: $("#scoreDescription"),
    metricPeakSpeed: $("#metricPeakSpeed"),
    metricPeakTime: $("#metricPeakTime"),
    metricAvgSpeed: $("#metricAvgSpeed"),
    metricAvgHint: $("#metricAvgHint"),
    metricAccel: $("#metricAccel"),
    metricAccelHint: $("#metricAccelHint"),
    metricCadence: $("#metricCadence"),
    metricCadenceHint: $("#metricCadenceHint"),
    resultNote: $("#resultNote"),
    speedSummaryBody: $("#speedSummaryBody"),
    gaitSummaryBody: $("#gaitSummaryBody"),
    gaitConfidencePill: $("#gaitConfidencePill"),
    gaitRingValue: $("#gaitRingValue"),
    gaitDutyValue: $("#gaitDutyValue"),
    gaitHeadline: $("#gaitHeadline"),
    gaitDescription: $("#gaitDescription"),
    gaitContactAvg: $("#gaitContactAvg"),
    gaitContactHint: $("#gaitContactHint"),
    gaitFlightAvg: $("#gaitFlightAvg"),
    gaitFlightHint: $("#gaitFlightHint"),
    gaitRatio: $("#gaitRatio"),
    gaitRatioHint: $("#gaitRatioHint"),
    gaitCadence: $("#gaitCadence"),
    gaitCadenceHint: $("#gaitCadenceHint"),
    poseSummaryBody: $("#poseSummaryBody"),
    poseConfidencePill: $("#poseConfidencePill"),
    poseRingValue: $("#poseRingValue"),
    poseScoreValue: $("#poseScoreValue"),
    poseSourceLabel: $("#poseSourceLabel"),
    poseHeadline: $("#poseHeadline"),
    poseDescription: $("#poseDescription"),
    poseTorsoLean: $("#poseTorsoLean"),
    poseMetricLabelTorso: $("#poseMetricLabelTorso"),
    poseTorsoHint: $("#poseTorsoHint"),
    poseKneeAngle: $("#poseKneeAngle"),
    poseMetricLabelKnee: $("#poseMetricLabelKnee"),
    poseKneeHint: $("#poseKneeHint"),
    poseHipAngle: $("#poseHipAngle"),
    poseMetricLabelHip: $("#poseMetricLabelHip"),
    poseHipHint: $("#poseHipHint"),
    poseElbowAngle: $("#poseElbowAngle"),
    poseMetricLabelElbow: $("#poseMetricLabelElbow"),
    poseElbowHint: $("#poseElbowHint"),
    poseDetailPanel: $("#poseDetailPanel"),
    poseStepLengthBox: $("#poseStepLengthBox"),
    poseStepScaleInfo: $("#poseStepScaleInfo"),
    poseStepLengthList: $("#poseStepLengthList"),
    poseAngleTable: $("#poseAngleTable"),
    chartStage: $("#chartStage"),
    velocityChart: $("#velocityChart"),
    chartKicker: $("#chartKicker"),
    chartTitle: $("#chartTitle"),
    chartLegend: $("#chartLegend"),
    chartTooltip: $("#chartTooltip"),
    tooltipTime: $("#tooltipTime"),
    tooltipSpeed: $("#tooltipSpeed"),
    tooltipPhase: $("#tooltipPhase"),
    phaseKicker: $("#phaseKicker"),
    phaseTitle: $("#phaseTitle"),
    phaseTotal: $("#phaseTotal"),
    phaseList: $("#phaseList"),
    insightKicker: $("#insightKicker"),
    insightTitle: $("#insightTitle"),
    insightNote: $("#insightNote"),
    insightGrid: $("#insightGrid"),
    correctionPanel: $("#correctionPanel"),
    correctionNote: $("#correctionNote"),
    correctionBody: $("#correctionBody"),
    benchmarkPanel: $("#benchmarkPanel"),
    benchmarkNote: $("#benchmarkNote"),
    benchmarkRegionTabs: $("#benchmarkRegionTabs"),
    benchmarkBody: $("#benchmarkBody"),
    modelHubPanel: $("#modelHubPanel"),
    saveModelButton: $("#saveModelButton"),
    exportModelsButton: $("#exportModelsButton"),
    importModelsButton: $("#importModelsButton"),
    importModelsInput: $("#importModelsInput"),
    modelAthleteSelect: $("#modelAthleteSelect"),
    newAthleteButton: $("#newAthleteButton"),
    newAthleteForm: $("#newAthleteForm"),
    newAthleteName: $("#newAthleteName"),
    newAthleteGroup: $("#newAthleteGroup"),
    createAthleteButton: $("#createAthleteButton"),
    cancelAthleteButton: $("#cancelAthleteButton"),
    compareHistoryToggle: $("#compareHistoryToggle"),
    modelBaselineSelect: $("#modelBaselineSelect"),
    modelRecordNote: $("#modelRecordNote"),
    modelHubNotice: $("#modelHubNotice"),
    modelComparisonBody: $("#modelComparisonBody"),
    modelHistoryArea: $("#modelHistoryArea"),
    toastRegion: $("#toastRegion"),
  };

  const PHASE_COLORS = {
    prep: "#b8bbb3",
    drive: "#ff643f",
    accelerate: "#f2b84b",
    maximum: "#b7eb3f",
    hold: "#5d8ff4",
  };

  const state = {
    view: "landing",
    source: "demo",
    tracking: null,
    analysis: null,
    currentTime: 0,
    playing: false,
    speed: 1,
    fps: 60,
    overlayVisible: true,
    calibrating: false,
    draggingHandle: null,
    timelineDragging: false,
    hoverTime: null,
    objectUrl: null,
    analysisRunId: 0,
    rafId: null,
    lastTick: 0,
    chartSize: { width: 0, height: 0, margin: null },
    resizeTimer: null,
    fpsDetection: null,
    fpsFromContainer: false,
    ffmpegRuntime: null,
    ffmpegBusy: false,
    analysisMode: "speed",
    gaitEvents: [],
    lastGaitAction: null,
    videoZoom: 1,
    videoPanX: 0,
    videoPanY: 0,
    panningVideo: false,
    panPointerId: null,
    panStartClientX: 0,
    panStartClientY: 0,
    panStartX: 0,
    panStartY: 0,
    poseRuntime: null,
    poseFrames: [],
    poseSelectedId: null,
    poseRunId: 0,
    poseBusy: false,
    poseFrameTracking: false,
    livePoseFrame: null,
    livePoseTimer: null,
    livePoseRequestId: 0,
    livePoseRawAngles: null,
    livePoseLastTime: null,
    livePoseRenderAt: 0,
    livePoseWarningShownAt: 0,
    correctionRenderAt: 0,
    correctionTimer: null,
    benchmarkRegion: "world",
    segments: [],
    measureMode: false,
    drawingSegment: null,
    selectedSegmentId: null,
    manualScale: null,
    segmentSeq: 0,
    modelLibrary: { athletes: [], records: [] },
    modelLibraryLoaded: false,
    modelStorageAvailable: true,
    selectedModelAthleteId: null,
    compareBaselineId: null,
    compareHistory: false,
    showNewAthleteForm: false,
    currentModelRecordId: null,
    modelRecordNoteDraft: "",
    modelHubTimer: null,
  };

  /* -----------------------------------------------------------------------
     通用格式化与通知
  ----------------------------------------------------------------------- */

  function formatTimer(seconds) {
    const safe = Math.max(0, Number.isFinite(seconds) ? seconds : 0);
    return safe.toFixed(2).padStart(5, "0");
  }

  function formatClock(seconds) {
    const safe = Math.max(0, Number.isFinite(seconds) ? seconds : 0);
    return safe.toFixed(4).padStart(7, "0");
  }

  function formatPreciseSeconds(seconds) {
    if (seconds === null || seconds === undefined || !Number.isFinite(seconds)) return "--";
    return seconds.toFixed(3);
  }

  function formatTimecode(seconds) {
    const safe = Math.max(0, Number.isFinite(seconds) ? seconds : 0);
    const minutes = Math.floor(safe / 60);
    const rest = safe - minutes * 60;
    return `${String(minutes).padStart(2, "0")}:${rest.toFixed(4).padStart(7, "0")}`;
  }

  function escapeHtml(value) {
    return String(value)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function cleanFileName(name) {
    return name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim() || "未命名分析";
  }

  function isMobileClient() {
    return (
      /Android|iPhone|iPad|iPod|Mobile|HarmonyOS|OpenHarmony/i.test(navigator.userAgent || "") ||
      (navigator.maxTouchPoints > 1 && Math.min(window.screen?.width || 9999, window.screen?.height || 9999) < 1100)
    );
  }

  function readBlobWithFileReader(blob, timeoutMs = 12000, onProgress) {
    return new Promise((resolve, reject) => {
      let settled = false;
      let inactivityTimer = null;
      const reader = new FileReader();
      const finish = (error, result) => {
        if (settled) return;
        settled = true;
        window.clearTimeout(inactivityTimer);
        reader.onload = null;
        reader.onerror = null;
        reader.onabort = null;
        reader.onprogress = null;
        if (error) reject(error);
        else resolve(result);
      };
      const armWatchdog = () => {
        window.clearTimeout(inactivityTimer);
        inactivityTimer = window.setTimeout(() => {
          try {
            reader.abort();
          } catch {
            // 忽略无法中止的读取
          }
          finish(new Error("手机读取文件超时"));
        }, timeoutMs);
      };
      armWatchdog();
      reader.onprogress = (event) => {
        if (settled) return;
        armWatchdog();
        if (onProgress && event.lengthComputable && event.total > 0) {
          onProgress(clamp(event.loaded / event.total, 0.08, 0.98));
        }
      };
      reader.onload = () => finish(null, reader.result);
      reader.onerror = () => finish(reader.error || new Error("无法读取手机文件"));
      reader.onabort = () => finish(new Error("文件读取被中断"));
      try {
        reader.readAsArrayBuffer(blob);
      } catch (error) {
        finish(error);
      }
    });
  }

  async function materializeMobileVideoFile(file, runId, onProgress) {
    const limit = 220 * 1024 * 1024;
    if (!isMobileClient() || file.size > limit || file.size <= 0) return file;
    onProgress(0.08);
    // 在 change 事件的有效期内直接读取整个 File，避免安卓 content URI 后续失效。
    const buffer = await readBlobWithFileReader(file, 12000, onProgress);
    if (runId !== state.analysisRunId) throw new Error("分析已取消");
    onProgress(1);
    return new File([buffer], file.name || "mobile-video.mp4", {
      type: file.type && file.type !== "application/octet-stream" ? file.type : "video/mp4",
      lastModified: file.lastModified || Date.now(),
    });
  }

  function showToast(message, type = "success") {
    const toast = document.createElement("div");
    toast.className = `toast${type === "error" ? " is-error" : ""}`;
    toast.innerHTML = `<i>${type === "error" ? "!" : "✓"}</i><span>${escapeHtml(message)}</span>`;
    els.toastRegion.appendChild(toast);
    window.setTimeout(() => {
      toast.classList.add("is-leaving");
      window.setTimeout(() => toast.remove(), 240);
    }, type === "error" ? 6500 : 3200);
  }

  function iconSvg(name) {
    const icons = {
      clock: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="5.5"/><path d="M8 5v3.2l2 1.3"/></svg>',
      frame: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="3.5" width="12" height="9" rx="2"/><path d="M5 8h6M8 6v4"/></svg>',
      ruler: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2 5.5h12v5H2zM5 5.5v2M8 5.5v3M11 5.5v2"/></svg>',
      lock: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="3" y="7" width="10" height="7" rx="2"/><path d="M5.5 7V5a2.5 2.5 0 0 1 5 0v2"/></svg>',
      pulse: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M1.5 8h3l1.5-4 3 8 1.5-4h4"/></svg>',
    };
    return icons[name] || "";
  }

  /* -----------------------------------------------------------------------
     示例数据
  ----------------------------------------------------------------------- */

  function createDemoTracking() {
    const duration = 5.86;
    const distance = 40;
    const rate = 180;
    const count = Math.round(duration * rate);
    const rawSpeed = [];
    let integral = 0;

    for (let i = 0; i <= count; i += 1) {
      const t = (i / count) * duration;
      const movingTime = Math.max(0, t - 0.08);
      let speed = 15 * (1 - Math.exp(-Math.pow(movingTime / 1.46, 1.5)));
      if (movingTime > 3.05) {
        speed *= Math.max(0.85, 1 - 0.044 * (movingTime - 3.05));
      }
      rawSpeed.push(speed);
      if (i > 0) {
        integral += ((rawSpeed[i] + rawSpeed[i - 1]) * 0.5 * duration) / count;
      }
    }

    const scale = distance / integral;
    let position = 0;
    const samples = [];

    for (let i = 0; i <= count; i += 1) {
      const t = (i / count) * duration;
      if (i > 0) {
        position += ((rawSpeed[i] + rawSpeed[i - 1]) * 0.5 * duration * scale) / count;
      }
      const progress = clamp(position / distance, 0, 1);
      const fx = lerp(0.12, 0.88, progress);
      const active = t >= 0.08;
      const stride = Math.sin(Math.PI * 2 * 4.42 * Math.max(0, t - 0.08));
      const activity = active
        ? clamp(61 + 16 * stride + 4 * Math.sin(Math.PI * 2 * 1.2 * t), 20, 96)
        : clamp(5 + 2.5 * Math.sin(t * 8), 2, 10);
      const confidence = active ? clamp(0.91 + progress * 0.06, 0, 1) : 0.72;
      const y = 0.657 - 0.02 * progress + 0.018 * Math.sin(Math.PI * 2 * 2.21 * Math.max(0, t - 0.08));
      samples.push({ t, fx, y, activity, confidence });
    }

    return {
      samples,
      duration,
      fps: 60,
      width: 1920,
      height: 1080,
      distance: 40,
      calibration: { start: 0.12, end: 0.88, direction: 1 },
      cadenceHint: 4.42,
      isDemo: true,
    };
  }

  function startDemo() {
    stopMedia();
    revokeObjectUrl();
    state.source = "demo";
    state.tracking = createDemoTracking();
    state.analysisRunId += 1;
    state.fps = state.tracking.fps;
    state.fpsFromContainer = true;
    state.currentTime = 0;
    state.playing = false;
    state.calibrating = false;
    state.overlayVisible = true;
    state.analysisMode = "speed";
    state.gaitEvents = [];
    state.lastGaitAction = null;
    state.poseRunId += 1;
    state.poseFrames = [];
    state.poseSelectedId = null;
    state.poseBusy = false;
    state.currentModelRecordId = null;
    state.modelRecordNoteDraft = "";
    resetMeasurementState();
    resetLivePoseTracking();
    resetVideoZoom();
    els.distanceInput.value = state.tracking.distance;
    buildAndRenderAnalysis();
    enterWorkspace();
    showToast("示例分析已载入，可直接播放或拖动标定线体验");
  }

  /* -----------------------------------------------------------------------
     视频分析：基于本地帧采样 + 中值背景差分
  ----------------------------------------------------------------------- */

  function seekVideo(video, time) {
    return new Promise((resolve) => {
      let settled = false;
      const finish = () => {
        if (settled) return;
        settled = true;
        video.removeEventListener("seeked", finish);
        resolve();
      };
      video.addEventListener("seeked", finish);
      try {
        video.currentTime = time;
      } catch {
        finish();
      }
      window.setTimeout(finish, isMobileClient() ? 3200 : 1400);
    });
  }

  function waitForMetadata(video, timeoutMs = 15000) {
    return new Promise((resolve, reject) => {
      let settled = false;
      const finish = (error) => {
        if (settled) return;
        settled = true;
        video.removeEventListener("loadedmetadata", onLoaded);
        video.removeEventListener("error", onError);
        if (error) reject(error);
        else resolve();
      };
      const onLoaded = () => finish();
      const onError = () =>
        finish(
          new Error(
            isMobileClient()
              ? "当前手机浏览器无法解码这段视频。请尝试系统 Edge、Chrome 或 Safari；如果是 HEVC/MOV，可先在相册中导出为 1080p H.264 MP4。"
              : "浏览器无法解码这段视频，请尝试 MP4 (H.264) 或 WebM 格式。",
          ),
        );
      video.addEventListener("loadedmetadata", onLoaded);
      video.addEventListener("error", onError);
      window.setTimeout(
        () =>
          finish(
            new Error(
              isMobileClient()
                ? "手机读取视频超时。请确认视频已完整下载到本机（不是仅保存在云端），或先裁剪成 5–15 秒短片后重试。"
                : "读取视频超时，请换一段更小的视频重试。",
            ),
          ),
        timeoutMs,
      );
    });
  }

  function waitForFirstVideoFrame(video, timeoutMs = 8000) {
    if (video.readyState >= 2 && video.videoWidth > 0) return Promise.resolve(true);
    return new Promise((resolve) => {
      let settled = false;
      const finish = (ready) => {
        if (settled) return;
        settled = true;
        video.removeEventListener("loadeddata", onReady);
        video.removeEventListener("canplay", onReady);
        window.clearTimeout(timer);
        resolve(ready);
      };
      const onReady = () => finish(video.readyState >= 2 && video.videoWidth > 0);
      const timer = window.setTimeout(() => finish(video.readyState >= 2 && video.videoWidth > 0), timeoutMs);
      video.addEventListener("loadeddata", onReady, { once: true });
      video.addEventListener("canplay", onReady, { once: true });
    });
  }

  function updateProcessing(progress, title, text) {
    const percent = Math.round(clamp(progress, 0, 1) * 100);
    els.processingBar.style.width = `${percent}%`;
    els.processingPercent.textContent = `${percent}%`;
    if (title) els.processingTitle.textContent = title;
    if (text) els.processingText.textContent = text;
  }

  /* -----------------------------------------------------------------------
     HEVC/H.265 兼容：容器探测、原生检测与浏览器本地 H.264 转码
  ----------------------------------------------------------------------- */

  function containsHevcSampleEntry(bytes) {
    for (let i = 0; i <= bytes.length - 4; i += 1) {
      const a = bytes[i];
      const b = bytes[i + 1];
      const c = bytes[i + 2];
      const d = bytes[i + 3];
      const isHvc1 = a === 0x68 && b === 0x76 && c === 0x63 && d === 0x31;
      const isHev1 = a === 0x68 && b === 0x65 && c === 0x76 && d === 0x31;
      const isHvcC = a === 0x68 && b === 0x76 && c === 0x63 && d === 0x43;
      if (isHvc1 || isHev1 || isHvcC) return true;
    }
    return false;
  }

  function readMp4Boxes(bytes, start = 0, end = bytes.length) {
    const boxes = [];
    const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
    let offset = start;
    while (offset + 8 <= end) {
      let size = view.getUint32(offset, false);
      let headerSize = 8;
      if (size === 1) {
        if (offset + 16 > end) break;
        const extended = view.getBigUint64(offset + 8, false);
        if (extended > BigInt(Number.MAX_SAFE_INTEGER)) break;
        size = Number(extended);
        headerSize = 16;
      } else if (size === 0) {
        size = end - offset;
      }
      if (size < headerSize || offset + size > end) break;
      const type = String.fromCharCode(bytes[offset + 4], bytes[offset + 5], bytes[offset + 6], bytes[offset + 7]);
      boxes.push({ type, start: offset, contentStart: offset + headerSize, end: offset + size });
      offset += size;
    }
    return boxes;
  }

  function findMp4Box(bytes, parent, type) {
    return readMp4Boxes(bytes, parent.contentStart, parent.end).find((box) => box.type === type) || null;
  }

  function extractMp4VideoFps(moovBytes) {
    try {
      const bytes = moovBytes;
      const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
      const tracks = readMp4Boxes(bytes, 0, bytes.length).filter((box) => box.type === "trak");
      const rates = [];
      tracks.forEach((trak) => {
        const mdia = findMp4Box(bytes, trak, "mdia");
        if (!mdia) return;
        const hdlr = findMp4Box(bytes, mdia, "hdlr");
        const mdhd = findMp4Box(bytes, mdia, "mdhd");
        if (!hdlr || !mdhd || hdlr.contentStart + 12 > hdlr.end) return;
        const handler = String.fromCharCode(
          bytes[hdlr.contentStart + 8],
          bytes[hdlr.contentStart + 9],
          bytes[hdlr.contentStart + 10],
          bytes[hdlr.contentStart + 11],
        );
        if (handler !== "vide") return;
        const version = bytes[mdhd.contentStart];
        const timescaleOffset = mdhd.contentStart + (version === 1 ? 20 : 12);
        if (timescaleOffset + 4 > mdhd.end) return;
        const timescale = view.getUint32(timescaleOffset, false);
        const minf = findMp4Box(bytes, mdia, "minf");
        const stbl = minf ? findMp4Box(bytes, minf, "stbl") : null;
        const stts = stbl ? findMp4Box(bytes, stbl, "stts") : null;
        if (!stts || stts.contentStart + 8 > stts.end) return;
        const entryCount = view.getUint32(stts.contentStart + 4, false);
        let sampleCount = 0;
        let durationTicks = 0;
        for (let i = 0; i < entryCount; i += 1) {
          const entryOffset = stts.contentStart + 8 + i * 8;
          if (entryOffset + 8 > stts.end) break;
          const count = view.getUint32(entryOffset, false);
          const delta = view.getUint32(entryOffset + 4, false);
          sampleCount += count;
          durationTicks += count * delta;
        }
        if (timescale > 0 && sampleCount > 0 && durationTicks > 0) {
          const fps = (sampleCount * timescale) / durationTicks;
          if (fps >= 5 && fps <= 300) rates.push(fps);
        }
      });
      return rates.length ? rates[0] : null;
    } catch {
      return null;
    }
  }

  function normalizeDetectedFps(value) {
    if (!Number.isFinite(value) || value < 5 || value > 300) return null;
    const standards = [23.976, 24, 25, 29.97, 30, 48, 50, 59.94, 60, 90, 100, 119.88, 120, 144, 240];
    let nearest = standards[0];
    let bestRelative = Infinity;
    standards.forEach((candidate) => {
      const relative = Math.abs(value - candidate) / candidate;
      if (relative < bestRelative) {
        bestRelative = relative;
        nearest = candidate;
      }
    });
    if (bestRelative <= 0.035) return nearest;
    return Math.round(value * 100) / 100;
  }

  function formatFpsValue(fps) {
    if (!Number.isFinite(fps)) return "30";
    return Math.abs(fps - Math.round(fps)) < 0.015 ? String(Math.round(fps)) : fps.toFixed(2);
  }

  function fpsMetaChipHtml(fps) {
    const safeFps = Math.max(1, Number(fps) || 30);
    return `<span class="meta-chip">${iconSvg("frame")} ${formatFpsValue(safeFps)} fps · 每帧 ${(1 / safeFps).toFixed(4)} s</span>`;
  }

  async function probeMediaFile(file) {
    const name = file.name || "";
    const type = (file.type || "").toLowerCase();
    const extension = (name.match(/\.[^.]+$/) || [""])[0].toLowerCase();
    if (/\.(hevc|h265)$/i.test(name) || /(?:hevc|h265|h\.265)/i.test(type)) {
      return { isHevc: true, container: extension || ".hevc", fps: null };
    }
    let isMp4Family = /\.(mp4|mov|m4v|qt)$/i.test(name) || /video\/(?:mp4|quicktime)/i.test(type);
    if (!isMp4Family && (!type || type === "application/octet-stream") && file.size >= 12) {
      try {
        const header = new Uint8Array(await file.slice(0, 16).arrayBuffer());
        const fourcc = String.fromCharCode(header[4], header[5], header[6], header[7]);
        isMp4Family = ["ftyp", "moov", "mdat", "free", "wide"].includes(fourcc);
      } catch {
        // 保持通用文件类型判断，继续交给浏览器解码器。
      }
    }
    if (!isMp4Family) return { isHevc: false, container: extension, fps: null };

    try {
      let offset = 0;
      let guard = 0;
      while (offset + 8 <= file.size && guard < 512) {
        guard += 1;
        const header = new Uint8Array(await file.slice(offset, offset + 16).arrayBuffer());
        if (header.length < 8) break;
        const view = new DataView(header.buffer, header.byteOffset, header.byteLength);
        let size = view.getUint32(0, false);
        let headerSize = 8;
        if (size === 1) {
          if (header.length < 16) break;
          const extended = view.getBigUint64(8, false);
          if (extended > BigInt(Number.MAX_SAFE_INTEGER)) break;
          size = Number(extended);
          headerSize = 16;
        } else if (size === 0) {
          size = file.size - offset;
        }
        if (size < headerSize) break;
        const boxType = String.fromCharCode(header[4], header[5], header[6], header[7]);
        if (boxType === "moov") {
          const payloadSize = size - headerSize;
          const start = offset + headerSize;
          if (payloadSize <= 32 * 1024 * 1024) {
            const moov = new Uint8Array(await file.slice(start, start + payloadSize).arrayBuffer());
            const detectedFps = normalizeDetectedFps(extractMp4VideoFps(moov));
            if (containsHevcSampleEntry(moov)) {
              return { isHevc: true, container: extension || ".mp4", fps: detectedFps };
            }
            return { isHevc: false, container: extension || ".mp4", fps: detectedFps };
          } else {
            const head = new Uint8Array(await file.slice(start, start + 8 * 1024 * 1024).arrayBuffer());
            const tailStart = Math.max(start + 8 * 1024 * 1024, start + payloadSize - 8 * 1024 * 1024);
            const tail = new Uint8Array(await file.slice(tailStart, start + payloadSize).arrayBuffer());
            if (containsHevcSampleEntry(head) || containsHevcSampleEntry(tail)) {
              return { isHevc: true, container: extension || ".mp4", fps: null };
            }
          }
          return { isHevc: false, container: extension || ".mp4", fps: null };
        }
        offset += size;
      }
    } catch {
      // 容器探测失败时继续交给浏览器原生解码器判断。
    }
    return { isHevc: false, container: extension, fps: null };
  }

  function canDecodeHevcFileNatively(file, timeoutMs = 3200) {
    return new Promise((resolve) => {
      const probe = document.createElement("video");
      const objectUrl = URL.createObjectURL(file);
      probe.style.cssText = "position:fixed;left:-4px;top:-4px;width:2px;height:2px;opacity:.01;pointer-events:none";
      document.body.appendChild(probe);
      let settled = false;
      let frameCheckTimer = null;
      const finish = (supported) => {
        if (settled) return;
        settled = true;
        window.clearTimeout(timer);
        window.clearTimeout(frameCheckTimer);
        probe.removeEventListener("loadeddata", onReady);
        probe.removeEventListener("error", onError);
        probe.removeEventListener("seeked", onSeeked);
        probe.removeAttribute("src");
        probe.load();
        probe.remove();
        URL.revokeObjectURL(objectUrl);
        resolve(supported);
      };
      const frameIsReadable = () => {
        if (!probe.videoWidth || !probe.videoHeight) return false;
        try {
          const canvas = document.createElement("canvas");
          canvas.width = 64;
          canvas.height = 36;
          const context = canvas.getContext("2d", { willReadFrequently: true });
          context.drawImage(probe, 0, 0, canvas.width, canvas.height);
          const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
          let nonBlack = 0;
          let lumaSum = 0;
          let lumaSquareSum = 0;
          let count = 0;
          for (let index = 0; index < pixels.length; index += 16) {
            const luma = 0.2126 * pixels[index] + 0.7152 * pixels[index + 1] + 0.0722 * pixels[index + 2];
            if (luma > 8) nonBlack += 1;
            lumaSum += luma;
            lumaSquareSum += luma * luma;
            count += 1;
          }
          if (!count) return false;
          const mean = lumaSum / count;
          const variance = Math.max(0, lumaSquareSum / count - mean * mean);
          return nonBlack / count > 0.02 && variance > 6;
        } catch {
          return false;
        }
      };
      const checkFrameSoon = (delay = 120) => {
        window.clearTimeout(frameCheckTimer);
        frameCheckTimer = window.setTimeout(() => finish(frameIsReadable()), delay);
      };
      const onSeeked = () => checkFrameSoon(140);
      const onReady = () => {
        if (!probe.videoWidth || !probe.videoHeight) {
          finish(false);
          return;
        }
        const duration = Number.isFinite(probe.duration) ? probe.duration : 0;
        if (duration > 0.35) {
          probe.addEventListener("seeked", onSeeked, { once: true });
          try {
            probe.currentTime = Math.min(Math.max(duration * 0.3, 0.1), 1.5);
            return;
          } catch {
            // 无法跳转时直接检查当前已解码画面。
          }
        }
        checkFrameSoon(180);
      };
      const onError = () => finish(false);
      const timer = window.setTimeout(() => finish(false), timeoutMs);
      probe.muted = true;
      probe.playsInline = true;
      probe.preload = "auto";
      probe.setAttribute("playsinline", "");
      probe.setAttribute("webkit-playsinline", "");
      probe.setAttribute("x5-playsinline", "true");
      probe.addEventListener("loadeddata", onReady, { once: true });
      probe.addEventListener("error", onError, { once: true });
      probe.src = objectUrl;
      probe.load();
    });
  }

  async function detectPlaybackFrameRate(objectUrl, timeoutMs = 2800) {
    const probe = document.createElement("video");
    probe.style.cssText = "position:fixed;left:-4px;top:-4px;width:2px;height:2px;opacity:.01;pointer-events:none";
    document.body.appendChild(probe);
    probe.muted = true;
    probe.playsInline = true;
    probe.preload = "auto";
    probe.setAttribute("playsinline", "");
    probe.setAttribute("webkit-playsinline", "");
    probe.setAttribute("x5-playsinline", "true");
    try {
      const ready = await new Promise((resolve) => {
        let settled = false;
        const finish = (value) => {
          if (settled) return;
          settled = true;
          probe.removeEventListener("loadeddata", onLoaded);
          probe.removeEventListener("error", onError);
          window.clearTimeout(timer);
          resolve(value);
        };
        const onLoaded = () => finish(true);
        const onError = () => finish(false);
        const timer = window.setTimeout(() => finish(false), 1800);
        probe.addEventListener("loadeddata", onLoaded, { once: true });
        probe.addEventListener("error", onError, { once: true });
        probe.src = objectUrl;
        probe.load();
      });
      if (!ready || typeof probe.requestVideoFrameCallback !== "function") return null;

      return await new Promise((resolve) => {
        const mediaTimes = [];
        let lastMediaTime = -Infinity;
        let settled = false;
        let timer = null;
        const finish = (fps) => {
          if (settled) return;
          settled = true;
          window.clearTimeout(timer);
          resolve(fps);
        };
        const onFrame = (_now, metadata) => {
          if (settled) return;
          if (metadata.mediaTime > lastMediaTime + 0.0005) {
            mediaTimes.push(metadata.mediaTime);
            lastMediaTime = metadata.mediaTime;
          }
          const span = mediaTimes.length > 1 ? mediaTimes[mediaTimes.length - 1] - mediaTimes[0] : 0;
          if (mediaTimes.length >= 24 || (mediaTimes.length >= 8 && span >= 0.32)) {
            finish(normalizeDetectedFps((mediaTimes.length - 1) / Math.max(0.0001, span)));
            return;
          }
          probe.requestVideoFrameCallback(onFrame);
        };
        timer = window.setTimeout(() => {
          const span = mediaTimes.length > 1 ? mediaTimes[mediaTimes.length - 1] - mediaTimes[0] : 0;
          finish(span > 0.04 ? normalizeDetectedFps((mediaTimes.length - 1) / span) : null);
        }, timeoutMs);
        probe.requestVideoFrameCallback(onFrame);
        probe.playbackRate = 1;
        probe.play().catch(() => finish(null));
      });
    } catch {
      return null;
    } finally {
      probe.pause();
      probe.removeAttribute("src");
      probe.load();
      probe.remove();
    }
  }

  function getFfmpegAssetGroups() {
    const groups = [];
    if (/^https?:$/i.test(window.location.protocol)) {
      const localBase = new URL("vendor/ffmpeg/", window.location.href).href;
      groups.push({
        label: "项目内置引擎",
        ffmpegBase: localBase,
        coreBase: localBase,
        coreWasmParts: [`${localBase}ffmpeg-core.wasm.part1`, `${localBase}ffmpeg-core.wasm.part2`],
      });
    }
    groups.push(
      {
        label: "unpkg 引擎",
        ffmpegBase: "https://unpkg.com/@ffmpeg/ffmpeg@0.12.10/dist/umd/",
        coreBase: "https://unpkg.com/@ffmpeg/core@0.12.6/dist/umd/",
      },
      {
        label: "jsDelivr 引擎",
        ffmpegBase: "https://cdn.jsdelivr.net/npm/@ffmpeg/ffmpeg@0.12.10/dist/umd/",
        coreBase: "https://cdn.jsdelivr.net/npm/@ffmpeg/core@0.12.6/dist/umd/",
      },
    );
    return groups;
  }

  async function fetchBlobAsset(source, mimeType, onProgress) {
    const urls = Array.isArray(source) ? source : [source];
    const blobs = [];
    let receivedTotal = 0;
    let expectedTotal = 0;
    for (let index = 0; index < urls.length; index += 1) {
      const response = await fetch(urls[index], { mode: "cors", cache: "force-cache" });
      if (!response.ok) throw new Error(`资源请求失败 (${response.status})`);
      const total = Number(response.headers.get("content-length")) || 0;
      if (response.body?.getReader) {
        const reader = response.body.getReader();
        const chunks = [];
        let received = 0;
        while (true) {
          const { done, value } = await reader.read();
          if (done) break;
          chunks.push(value);
          received += value.byteLength;
          if (onProgress) {
            const partRatio = total ? clamp(received / total, 0, 1) : 0;
            onProgress((index + partRatio) / urls.length, receivedTotal + received, expectedTotal + total);
          }
        }
        const blob = new Blob(chunks, { type: mimeType });
        blobs.push(blob);
        receivedTotal += blob.size;
        expectedTotal += total || blob.size;
      } else {
        const blob = new Blob([await response.arrayBuffer()], { type: mimeType });
        blobs.push(blob);
        receivedTotal += blob.size;
        expectedTotal += total || blob.size;
        if (onProgress) onProgress((index + 1) / urls.length, receivedTotal, expectedTotal);
      }
    }
    const blob = new Blob(blobs, { type: mimeType });
    return { url: URL.createObjectURL(blob), size: blob.size };
  }

  function loadExternalScript(url) {
    return new Promise((resolve, reject) => {
      const script = document.createElement("script");
      script.src = url;
      script.async = true;
      script.onload = () => {
        script.remove();
        resolve();
      };
      script.onerror = () => {
        script.remove();
        reject(new Error("引擎脚本加载失败"));
      };
      document.head.appendChild(script);
    });
  }

  async function startFfmpegRuntime(assets, blobUrls, label) {
    await loadExternalScript(assets.ffmpegUrl);
    const FFmpegClass = window.FFmpegWASM?.FFmpeg;
    if (!FFmpegClass) throw new Error("转码模块初始化失败");
    const instance = new FFmpegClass();
    updateProcessing(0.22, "正在启动本地转码引擎…", "解码核心准备中，随后会把 HEVC 转为 H.264。");
    // UMD 主脚本会按自身地址寻找 814.ffmpeg.js。这里将 Worker 请求重定向到
    // 已准备好的 Blob 分块，并保持 classic worker 模式，确保 importScripts 可加载解码核心。
    const NativeWorker = window.Worker;
    const PatchedWorker = function patchedWorker(url, options) {
      if (String(url).endsWith("814.ffmpeg.js")) {
        const classicOptions = options?.name ? { name: options.name } : undefined;
        return new NativeWorker(assets.workerUrl, classicOptions);
      }
      return new NativeWorker(url, options);
    };
    PatchedWorker.prototype = NativeWorker.prototype;
    window.Worker = PatchedWorker;
    try {
      await instance.load({
        coreURL: assets.coreJsUrl,
        wasmURL: assets.wasmUrl,
      });
    } finally {
      window.Worker = NativeWorker;
    }
    const runtime = { instance, blobUrls, source: label };
    state.ffmpegRuntime = runtime;
    return runtime;
  }

  function base64ToBytes(base64) {
    const binary = atob(base64);
    const bytes = new Uint8Array(binary.length);
    const chunkSize = 0x8000;
    for (let offset = 0; offset < binary.length; offset += chunkSize) {
      const end = Math.min(binary.length, offset + chunkSize);
      for (let i = offset; i < end; i += 1) bytes[i] = binary.charCodeAt(i);
    }
    return bytes;
  }

  async function startBundledFfmpegRuntime(runId, onStatus) {
    onStatus(0.03, "正在加载内置 HEVC 转码引擎", "使用项目自带引擎，无需联网或连接 CDN。");
    const offlineFiles = [
      "ffmpeg-offline-core.js",
      "ffmpeg-offline-wasm-1.js",
      "ffmpeg-offline-wasm-2.js",
    ];
    if (!window.STRIDELAB_FFMPEG_ASSETS || window.STRIDELAB_FFMPEG_WASM_BASE64_PARTS?.length !== 2) {
      for (const fileName of offlineFiles) {
        await loadExternalScript(new URL(`vendor/ffmpeg/${fileName}`, window.location.href).href);
      }
    }
    if (runId !== state.analysisRunId) throw new Error("分析已取消");
    const packed = window.STRIDELAB_FFMPEG_ASSETS;
    const coreWasmBase64 = window.STRIDELAB_FFMPEG_WASM_BASE64_PARTS?.join("") || packed?.coreWasmBase64;
    if (!packed?.coreJs || !coreWasmBase64) throw new Error("内置转码引擎文件不完整");
    updateProcessing(0.1, "正在解压内置 HEVC 转码引擎…", "引擎只在本机内存中解压，视频不会上传。");
    await new Promise((resolve) => requestAnimationFrame(resolve));
    const blobUrls = [];
    try {
      const ffmpegUrl = URL.createObjectURL(new Blob([packed.ffmpegJs], { type: "text/javascript" }));
      blobUrls.push(ffmpegUrl);
      const workerUrl = URL.createObjectURL(new Blob([packed.workerJs], { type: "text/javascript" }));
      blobUrls.push(workerUrl);
      const coreJsUrl = URL.createObjectURL(new Blob([packed.coreJs], { type: "text/javascript" }));
      blobUrls.push(coreJsUrl);
      const wasmBytes = base64ToBytes(coreWasmBase64);
      const wasmUrl = URL.createObjectURL(new Blob([wasmBytes], { type: "application/wasm" }));
      blobUrls.push(wasmUrl);
      window.STRIDELAB_FFMPEG_ASSETS = null;
      window.STRIDELAB_FFMPEG_WASM_BASE64_PARTS = null;
      return await startFfmpegRuntime({ ffmpegUrl, workerUrl, coreJsUrl, wasmUrl }, blobUrls, "离线内置引擎");
    } catch (error) {
      blobUrls.forEach((url) => URL.revokeObjectURL(url));
      throw error;
    }
  }

  async function startNetworkFfmpegRuntime(group, runId, onStatus) {
    const blobUrls = [];
    try {
      onStatus(0.02, "正在加载 HEVC 本地转码引擎", `正在连接 ${group.label}，首次使用约需下载 31 MB。`);
      const mainAsset = await fetchBlobAsset(`${group.ffmpegBase}ffmpeg.js`, "text/javascript");
      blobUrls.push(mainAsset.url);
      const workerAsset = await fetchBlobAsset(`${group.ffmpegBase}814.ffmpeg.js`, "text/javascript");
      blobUrls.push(workerAsset.url);
      const coreJsAsset = await fetchBlobAsset(`${group.coreBase}ffmpeg-core.js`, "text/javascript");
      blobUrls.push(coreJsAsset.url);
      const wasmSource = group.coreWasmParts?.length ? group.coreWasmParts : `${group.coreBase}ffmpeg-core.wasm`;
      const wasmAsset = await fetchBlobAsset(wasmSource, "application/wasm", (ratio) => {
        onStatus(
          0.04 + ratio * 0.17,
          "正在加载 HEVC 本地转码引擎",
          `正在下载解码核心 ${Math.round(ratio * 100)}%，完成后会缓存。视频不会离开本机。`,
        );
      });
      blobUrls.push(wasmAsset.url);
      if (runId !== state.analysisRunId) throw new Error("分析已取消");
      return await startFfmpegRuntime(
        {
          ffmpegUrl: mainAsset.url,
          workerUrl: workerAsset.url,
          coreJsUrl: coreJsAsset.url,
          wasmUrl: wasmAsset.url,
        },
        blobUrls,
        group.label,
      );
    } catch (error) {
      blobUrls.forEach((url) => URL.revokeObjectURL(url));
      throw error;
    }
  }

  async function ensureFfmpegRuntime(runId, onStatus) {
    if (state.ffmpegRuntime?.instance?.loaded) return state.ffmpegRuntime;
    let lastError = null;
    const groups = getFfmpegAssetGroups();
    const isHttp = /^https?:$/i.test(window.location.protocol);
    const isMobile = isMobileClient();
    const attempts = [];

    if (isMobile) {
      // 手机内存更紧张：优先流式获取 31 MB Wasm，跳过 43 MB Base64 离线包。
      if (isHttp) attempts.push({ type: "network", group: groups[0] });
      groups
        .filter((group) => group.label !== "项目内置引擎")
        .forEach((group) => attempts.push({ type: "network", group }));
    } else if (isHttp) {
      attempts.push({ type: "network", group: groups[0] });
      attempts.push({ type: "bundled" });
      groups.slice(1).forEach((group) => attempts.push({ type: "network", group }));
    } else {
      attempts.push({ type: "bundled" });
      groups.forEach((group) => attempts.push({ type: "network", group }));
    }

    for (const attempt of attempts) {
      if (runId !== state.analysisRunId) throw new Error("分析已取消");
      try {
        return attempt.type === "bundled"
          ? await startBundledFfmpegRuntime(runId, onStatus)
          : await startNetworkFfmpegRuntime(attempt.group, runId, onStatus);
      } catch (error) {
        lastError = error;
      }
    }

    const error = new Error(
      isMobile
        ? "手机端 HEVC 转码引擎加载失败。请连接网络后重试，或先在手机相册中把视频导出为 1080p H.264 MP4 再选择。"
        : "HEVC 本地转码引擎加载失败。请确认完整解压了项目文件夹（包含 vendor/ffmpeg），再重试；也可以安装系统 HEVC 视频扩展或先把视频导出为 H.264 MP4。",
    );
    error.cause = lastError;
    throw error;
  }

  function terminateFfmpegRuntime() {
    const runtime = state.ffmpegRuntime;
    if (!runtime) return;
    try {
      runtime.instance.terminate();
    } catch {
      // 忽略已经终止的实例
    }
    runtime.blobUrls.forEach((url) => URL.revokeObjectURL(url));
    state.ffmpegRuntime = null;
  }

  async function transcodeHevcToH264(file, runId) {
    state.ffmpegBusy = true;
    try {
      const runtime = await ensureFfmpegRuntime(runId, (ratio, title, detail) => {
        updateProcessing(0.04 + ratio * 0.24, title, detail);
      });
      if (runId !== state.analysisRunId) throw new Error("分析已取消");
      const ffmpeg = runtime.instance;
      const rawExtension = (file.name.match(/\.[^.]+$/) || [".mp4"])[0].toLowerCase();
      const inputName = `input${/^\.(mp4|mov|m4v|qt|hevc|h265|ts|mkv)$/.test(rawExtension) ? rawExtension : ".mp4"}`;
      const outputName = "stridelab-h264.mp4";
      const inputBytes = new Uint8Array(await file.arrayBuffer());
      let inputDuration = 0;
      let mediaTime = 0;
      let lastProgressUpdate = 0;
      const recentLogs = [];
      const transcodeFilter = isMobileClient() ? "scale=960:-2" : "scale=trunc(iw/2)*2:trunc(ih/2)*2";

      const onProgress = ({ progress }) => {
        if (!Number.isFinite(progress)) return;
        const now = performance.now();
        if (now - lastProgressUpdate < 80) return;
        lastProgressUpdate = now;
        const normalized = clamp(progress, 0, 1);
        updateProcessing(
          0.29 + normalized * 0.61,
          "正在把 HEVC 转为 H.264…",
          `本地转码 ${Math.round(normalized * 100)}%，完成后会自动进入逐帧分析。`,
        );
      };
      const onLog = ({ message }) => {
        if (!message) return;
        recentLogs.push(message);
        if (recentLogs.length > 12) recentLogs.shift();
        const durationMatch = message.match(/Duration:\s*(\d+):(\d+):(\d+(?:\.\d+)?)/);
        if (durationMatch) {
          inputDuration = Number(durationMatch[1]) * 3600 + Number(durationMatch[2]) * 60 + Number(durationMatch[3]);
        }
        const timeMatch = message.match(/time=\s*(\d+):(\d+):(\d+(?:\.\d+)?)/);
        if (timeMatch) {
          mediaTime = Number(timeMatch[1]) * 3600 + Number(timeMatch[2]) * 60 + Number(timeMatch[3]);
          if (inputDuration > 0) {
            const fallbackProgress = clamp(mediaTime / inputDuration, 0, 0.99);
            const currentPercent = parseInt(els.processingPercent.textContent, 10) || 0;
            if (fallbackProgress * 90 + 29 > currentPercent) {
              updateProcessing(
                0.29 + fallbackProgress * 0.61,
                "正在把 HEVC 转为 H.264…",
                `本地转码 ${Math.round(fallbackProgress * 100)}%，完成后会自动进入逐帧分析。`,
              );
            }
          }
        }
      };

      ffmpeg.on("progress", onProgress);
      ffmpeg.on("log", onLog);
      try {
        await ffmpeg.deleteFile(inputName).catch(() => {});
        await ffmpeg.deleteFile(outputName).catch(() => {});
        updateProcessing(0.28, "正在写入 HEVC 视频数据…", "视频数据只写入当前浏览器内存。");
        await ffmpeg.writeFile(inputName, inputBytes);
        updateProcessing(0.3, "正在把 HEVC 转为 H.264…", "使用浏览器内本地转码，首次运行会稍慢。");
        const exitCode = await ffmpeg.exec([
          "-hide_banner",
          "-i",
          inputName,
          "-an",
          "-sn",
          "-dn",
          "-vf",
          transcodeFilter,
          "-c:v",
          "libx264",
          "-preset",
          "ultrafast",
          "-crf",
          "24",
          "-pix_fmt",
          "yuv420p",
          "-movflags",
          "+faststart",
          outputName,
        ]);
        if (exitCode !== 0) {
          throw new Error("HEVC 解码或转码失败，视频可能使用了不兼容的编码配置。请尝试重新导出为 H.264 MP4。");
        }
        updateProcessing(0.93, "HEVC 已转为 H.264", "正在读取转换后的视频并开始分析。");
        const outputData = await ffmpeg.readFile(outputName);
        const outputBytes =
          outputData instanceof Uint8Array
            ? outputData
            : typeof outputData === "string"
              ? new TextEncoder().encode(outputData)
              : new Uint8Array(outputData);
        if (outputBytes.byteLength < 1024) {
          throw new Error("转码后的视频为空，请换一段 HEVC 视频重试。");
        }
        const baseName = cleanFileName(file.name).replace(/[\\/:*?"<>|]+/g, "-");
        return new File([outputBytes], `${baseName}-h264.mp4`, {
          type: "video/mp4",
          lastModified: Date.now(),
        });
      } finally {
        ffmpeg.off("progress", onProgress);
        ffmpeg.off("log", onLog);
        await ffmpeg.deleteFile(inputName).catch(() => {});
        await ffmpeg.deleteFile(outputName).catch(() => {});
      }
    } finally {
      state.ffmpegBusy = false;
    }
  }

  function medianFilter(values, radius = 2) {
    return values.map((_, index) => {
      const windowValues = [];
      for (let j = index - radius; j <= index + radius; j += 1) {
        windowValues.push(values[clamp(j, 0, values.length - 1)]);
      }
      windowValues.sort((a, b) => a - b);
      return windowValues[Math.floor(windowValues.length / 2)];
    });
  }

  function smoothSeries(values, radius = 2) {
    return values.map((_, index) => {
      let sum = 0;
      let weightSum = 0;
      const start = Math.max(-radius, -index);
      const end = Math.min(radius, values.length - 1 - index);
      for (let j = start; j <= end; j += 1) {
        const idx = index + j;
        const weight = radius + 1 - Math.abs(j);
        sum += values[idx] * weight;
        weightSum += weight;
      }
      return sum / weightSum;
    });
  }

  function isotonicNondecreasing(values) {
    const blocks = [];
    values.forEach((value, index) => {
      blocks.push({ start: index, end: index, sum: value, count: 1 });
      while (blocks.length > 1) {
        const last = blocks[blocks.length - 1];
        const previous = blocks[blocks.length - 2];
        if (previous.sum / previous.count <= last.sum / last.count) break;
        previous.end = last.end;
        previous.sum += last.sum;
        previous.count += last.count;
        blocks.pop();
      }
    });
    const result = new Array(values.length);
    blocks.forEach((block) => {
      const mean = block.sum / block.count;
      for (let i = block.start; i <= block.end; i += 1) result[i] = mean;
    });
    return result;
  }

  async function analyzeVideoFile(file, runId) {
    if (!file) return;
    const fileType = (file.type || "").toLowerCase();
    const genericMobileType = !fileType || fileType === "application/octet-stream";
    const validType =
      fileType.startsWith("video/") ||
      genericMobileType ||
      /\.(mp4|mov|m4v|webm|ogv|avi|hevc|h265)$/i.test(file.name);
    if (!validType) {
      showToast("请选择 MP4、MOV、HEVC/H.265 或 WebM 等视频文件。", "error");
      return;
    }
    if (!file.size) {
      showToast("选中的视频大小为 0 字节，可能仍在云端或尚未下载完整。请先保存到手机本地后重试。", "error");
      return;
    }
    if (file.size > 1024 * 1024 * 1024) {
      showToast("视频超过 1 GB，建议先压缩或裁剪后再分析。", "error");
      return;
    }

    showProcessingWorkspace(file.name);
    els.processingOverlay.hidden = false;
    updateProcessing(0.03, "正在打开视频…", "视频只在本机浏览器中读取，不会上传。");

    revokeObjectUrl();
    stopMedia();
    const video = els.video;
    let mediaInfo = { isHevc: false, container: "" };
    let nativeHevc = false;
    let transcodedFromHevc = false;
    let workingFile = file;

    try {
      if (isMobileClient() && file.size <= 220 * 1024 * 1024) {
        updateProcessing(
          0.015,
          "正在把手机视频载入浏览器…",
          "正在建立稳定的内存副本；若长时间没有读取进展，会自动切换为直接读取原文件，无需重复选择。",
        );
        try {
          workingFile = await materializeMobileVideoFile(file, runId, (ratio) => {
            updateProcessing(
              0.015 + ratio * 0.025,
              "正在把手机视频载入浏览器…",
              `已读取 ${Math.round(ratio * 100)}%，完成后会自动开始分析。`,
            );
          });
        } catch (error) {
          if (runId !== state.analysisRunId) return;
          // 部分安卓 WebView 无法把 content URI 复制成内存 File，但仍可直接交给 video/Blob URL。
          workingFile = file;
          updateProcessing(
            0.04,
            "正在直接读取所选视频…",
            "手机未允许建立内存副本，已自动切换为直接读取原始文件。",
          );
          await new Promise((resolve) => window.setTimeout(resolve, 180));
          if (runId !== state.analysisRunId) return;
        }
      }
      if (runId !== state.analysisRunId) return;
      mediaInfo = await probeMediaFile(workingFile);
      if (runId !== state.analysisRunId) return;

      if (mediaInfo.isHevc) {
        updateProcessing(
          0.04,
          "正在检测系统 HEVC 解码器…",
          "正在尝试用当前浏览器实际读取视频首帧，兼容系统已安装的 HEVC 扩展。",
        );
        nativeHevc = await canDecodeHevcFileNatively(workingFile, isMobileClient() ? 8500 : 3200);
        if (runId !== state.analysisRunId) return;
        if (nativeHevc) {
          updateProcessing(0.06, "系统 HEVC 解码器可用", "已成功读取 HEVC 画面，将直接在本机分析，无需转码。");
        } else {
          const maxHevcSize = isMobileClient() ? 180 * 1024 * 1024 : 400 * 1024 * 1024;
          if (file.size > maxHevcSize) {
            throw new Error(
              `这段 HEVC 视频超过 ${isMobileClient() ? "180" : "400"} MB，${isMobileClient() ? "手机" : "浏览器"}内转码容易内存不足。请先裁剪到起跑至冲线片段后再试。`,
            );
          }
          updateProcessing(
            0.05,
            "系统 HEVC 解码器未生效",
            "当前浏览器未能直接读取 HEVC，正在切换到项目内置引擎并在本地转换为 H.264。",
          );
          workingFile = await transcodeHevcToH264(workingFile, runId);
          if (runId !== state.analysisRunId) return;
          transcodedFromHevc = true;
        }
      } else {
        updateProcessing(0.06, "正在打开视频…", "视频只在本机浏览器中读取，不会上传。");
      }

      const loadCandidates = [workingFile];
      if (workingFile !== file && !transcodedFromHevc) loadCandidates.push(file);
      let objectUrl = "";
      let sourceLoaded = false;
      let lastLoadError = null;
      for (let candidateIndex = 0; candidateIndex < loadCandidates.length; candidateIndex += 1) {
        if (runId !== state.analysisRunId) return;
        const candidate = loadCandidates[candidateIndex];
        revokeObjectUrl();
        video.pause();
        video.removeAttribute("src");
        video.load();
        els.demoCanvas.hidden = true;
        els.video.hidden = false;
        video.muted = true;
        video.playsInline = true;
        video.preload = "auto";
        video.setAttribute("playsinline", "");
        video.setAttribute("webkit-playsinline", "");
        video.setAttribute("x5-playsinline", "true");
        const candidateUrl = URL.createObjectURL(candidate);
        state.objectUrl = candidateUrl;
        try {
          if (candidateIndex > 0) {
            updateProcessing(
              0.07,
              "正在尝试备用视频读取方式…",
              "内存副本未成功，切换为直接读取原始视频文件。",
            );
          }
          const metadataPromise = waitForMetadata(video, isMobileClient() ? 30000 : 15000);
          video.src = candidateUrl;
          await metadataPromise;
          if (runId !== state.analysisRunId) return;
          const firstFrameReady = await waitForFirstVideoFrame(video, isMobileClient() ? 12000 : 4000);
          if (runId !== state.analysisRunId) return;
          if (!firstFrameReady) {
            throw new Error(
              isMobileClient()
                ? "已读取视频信息，但手机浏览器未能显示首帧。请尝试系统 Edge、Chrome 或 Safari，或先把视频导出为 1080p H.264 MP4。"
                : "已读取视频信息，但未能显示首帧，请尝试重新导出视频。",
            );
          }
          objectUrl = candidateUrl;
          sourceLoaded = true;
          break;
        } catch (error) {
          lastLoadError = error;
          revokeObjectUrl();
          if (candidateIndex < loadCandidates.length - 1) {
            await new Promise((resolve) => window.setTimeout(resolve, 220));
          }
        }
      }
      if (!sourceLoaded) {
        throw lastLoadError || new Error("手机浏览器未能打开所选视频。");
      }

      const duration = Number.isFinite(video.duration) ? video.duration : 0;
      const width = video.videoWidth || 1280;
      const height = video.videoHeight || 720;
      if (duration < 0.4) throw new Error("视频太短，至少需要约 0.5 秒的画面。");
      if (duration > 120) throw new Error("当前版本建议分析 2 分钟以内的短跑片段。");

      let detectedFps = normalizeDetectedFps(mediaInfo.fps);
      state.fpsFromContainer = detectedFps !== null;
      if (!detectedFps) {
        updateProcessing(
          transcodedFromHevc ? 0.94 : 0.065,
          "正在检测真实帧率…",
          "读取连续视频帧的时间间隔，用于精确逐帧步进。",
        );
        detectedFps = await detectPlaybackFrameRate(objectUrl);
        if (runId !== state.analysisRunId) return;
      }
      detectedFps = detectedFps || 30;
      state.fps = detectedFps;

      const visualRatio = clamp(width / height, 1.25, 2.18);
      els.videoAspect.style.aspectRatio = `${visualRatio}`;

      const sampleCount = isMobileClient()
        ? clamp(Math.round(duration * 10), 48, 90)
        : clamp(Math.round(duration * 18), 64, 150);
      const cw = 128;
      const ch = clamp(Math.round(cw * (height / width)), 48, 96);
      const captureCanvas = document.createElement("canvas");
      captureCanvas.width = cw;
      captureCanvas.height = ch;
      const captureCtx = captureCanvas.getContext("2d", { willReadFrequently: true });
      const frames = [];
      const times = [];
      const safeEnd = Math.max(0.05, duration - Math.min(0.08, duration * 0.02));
      const analysisProgress = (baseProgress) =>
        transcodedFromHevc ? 0.94 + clamp(baseProgress, 0, 1) * 0.06 : baseProgress;

      updateProcessing(analysisProgress(0.08), "正在采样视频帧…", `共 ${sampleCount} 个采样点，用于估算运动轨迹。`);

      for (let i = 0; i < sampleCount; i += 1) {
        if (runId !== state.analysisRunId) return;
        const time = i === 0 ? 0.01 : lerp(0.01, safeEnd, i / (sampleCount - 1));
        await seekVideo(video, Math.min(time, duration - 0.02));
        if (runId !== state.analysisRunId) return;
        // 等浏览器把 seek 后的新帧真正提交到视频表面，再绘制到采样画布。
        await new Promise((resolve) => window.setTimeout(resolve, 20));
        if (runId !== state.analysisRunId) return;
        captureCtx.drawImage(video, 0, 0, cw, ch);
        let pixels;
        try {
          pixels = captureCtx.getImageData(0, 0, cw, ch).data;
        } catch {
          throw new Error("浏览器阻止了本地画面读取，请换用 Chrome 或 Edge 打开本页面。");
        }
        const gray = new Float32Array(cw * ch);
        for (let p = 0, g = 0; p < pixels.length; p += 4, g += 1) {
          gray[g] = pixels[p] * 0.299 + pixels[p + 1] * 0.587 + pixels[p + 2] * 0.114;
        }
        frames.push(gray);
        times.push(Math.min(time, duration - 0.02));
        if (i % 2 === 0) {
          updateProcessing(analysisProgress(0.08 + (i / sampleCount) * 0.68));
          await new Promise((resolve) => requestAnimationFrame(resolve));
        }
      }

      updateProcessing(analysisProgress(0.78), "正在分离运动主体…", "通过中值背景差分，估算人物在画面中的位置。");
      await new Promise((resolve) => requestAnimationFrame(resolve));

      const pixelCount = cw * ch;
      const background = new Float32Array(pixelCount);
      const column = new Float32Array(frames.length);
      for (let p = 0; p < pixelCount; p += 1) {
        for (let f = 0; f < frames.length; f += 1) column[f] = frames[f][p];
        column.sort();
        background[p] = column[Math.floor(column.length * 0.5)];
      }

      const rawX = [];
      const rawY = [];
      const presenceActivity = [];
      const confidence = [];
      const threshold = 22;

      for (let f = 0; f < frames.length; f += 1) {
        if (runId !== state.analysisRunId) return;
        const frame = frames[f];
        let sumWeight = 0;
        let sumX = 0;
        let sumY = 0;
        let count = 0;

        for (let p = 0; p < pixelCount; p += 1) {
          const delta = Math.abs(frame[p] - background[p]);
          if (delta > threshold) {
            const weight = Math.min(110, delta - threshold + 6);
            const x = p % cw;
            const y = Math.floor(p / cw);
            sumWeight += weight;
            sumX += weight * x;
            sumY += weight * y;
            count += 1;
          }
        }

        if (sumWeight > 0) {
          rawX.push(sumX / sumWeight / cw);
          rawY.push(sumY / sumWeight / ch);
        } else {
          rawX.push(rawX.length ? rawX[rawX.length - 1] : 0.5);
          rawY.push(rawY.length ? rawY[rawY.length - 1] : 0.55);
        }

        const areaRatio = count / pixelCount;
        presenceActivity.push(clamp((sumWeight / pixelCount) * 3.2, 0, 100) + (areaRatio > 0.006 ? 4 : 0));
        const areaConfidence = clamp(areaRatio / 0.03, 0, 1);
        const strengthConfidence = clamp(sumWeight / Math.max(count, 1) / 58, 0, 1);
        confidence.push(clamp(areaConfidence * 0.62 + strengthConfidence * 0.38, 0.08, 1));

        if (f % 8 === 0) {
          updateProcessing(analysisProgress(0.8 + (f / frames.length) * 0.14));
          await new Promise((resolve) => requestAnimationFrame(resolve));
        }
      }

      const firstQuarter = rawX.slice(0, Math.max(2, Math.floor(rawX.length * 0.24)));
      const lastQuarter = rawX.slice(Math.max(0, rawX.length - Math.max(2, Math.floor(rawX.length * 0.24))));
      const direction = quantile(lastQuarter, 0.5) >= quantile(firstQuarter, 0.5) ? 1 : -1;
      let drift = rawX.map((x) => (direction === 1 ? x : 1 - x));
      const medianed = medianFilter(drift, 2);
      const smoothed = smoothSeries(medianed, 3);
      const monotonic = isotonicNondecreasing(smoothed);
      const gentle = smoothSeries(monotonic, 4);
      const stable = isotonicNondecreasing(gentle);
      drift = smoothSeries(stable, 2);
      const finalY = smoothSeries(medianFilter(rawY, 2), 2);

      const motionActivity = frames.map((frame, frameIndex) => {
        if (frameIndex === 0) return 0;
        const previousFrame = frames[frameIndex - 1];
        let deltaSum = 0;
        for (let p = 0; p < pixelCount; p += 1) {
          deltaSum += Math.abs(frame[p] - previousFrame[p]);
        }
        const meanDelta = deltaSum / pixelCount;
        return clamp((meanDelta - 0.28) * 18, 0, 100);
      });

      const samples = times.map((t, index) => ({
        t,
        fx: clamp(drift[index], 0, 1),
        y: clamp(finalY[index], 0, 1),
        activity: clamp(presenceActivity[index] * 0.42 + motionActivity[index] * 0.9, 0, 100),
        confidence: confidence[index],
      }));

      const activityValues = samples.map((sample) => sample.activity);
      const activityBase = quantile(activityValues, 0.18);
      const activityHigh = quantile(activityValues, 0.86);
      const activeThreshold = activityBase + Math.max(4, (activityHigh - activityBase) * 0.24);
      const activeIndices = samples.map((sample, index) => (sample.activity > activeThreshold ? index : -1)).filter((index) => index >= 0);
      const firstActive = activeIndices.length ? activeIndices[0] : 0;
      const lastActive = activeIndices.length ? activeIndices[activeIndices.length - 1] : samples.length - 1;
      const startDetected = clamp(samples[firstActive].fx, 0.04, 0.58);
      const endDetected = clamp(samples[lastActive].fx, startDetected + 0.14, 0.96);
      const trackRange = endDetected - startDetected;

      const tracking = {
        samples,
        duration,
        fps: detectedFps,
        width,
        height,
        distance: 40,
        calibration: {
          start: trackRange < 0.16 ? 0.12 : startDetected,
          end: trackRange < 0.16 ? 0.88 : endDetected,
          direction,
        },
        cadenceHint: null,
        isDemo: false,
        fileName: file.name,
        isHevc: mediaInfo.isHevc,
        nativeHevc,
        transcodedFromHevc,
        sampleInterval: (safeEnd - 0.01) / (sampleCount - 1),
        warning:
          trackRange < 0.12
            ? "画面中检测到的水平位移较小。建议在“标定距离”中检查起终点线，固定机位侧面拍摄会更准确。"
            : duration > 24
              ? "视频时间跨度较长，采样间隔会降低速度曲线与拐点的细节。建议只保留起跑到冲线的片段。"
              : "",
      };

      updateProcessing(analysisProgress(0.97), "正在生成速度曲线…", "即将完成阶段拆分与训练解读。");
      await new Promise((resolve) => requestAnimationFrame(resolve));
      if (runId !== state.analysisRunId) return;

      state.source = "video";
      state.tracking = tracking;
      state.fps = tracking.fps;
      state.currentTime = 0;
      state.playing = false;
      state.calibrating = false;
      state.overlayVisible = true;
      els.distanceInput.value = tracking.distance;
      video.currentTime = 0;
      els.demoCanvas.hidden = true;
      els.video.hidden = false;
      setupVideoFrameRateDetection();
      buildAndRenderAnalysis();

      els.processingOverlay.hidden = true;
      enterWorkspace();
      showToast(
        transcodedFromHevc
          ? "HEVC 已在本地转为 H.264 并完成分析，可打开“标定距离”微调起终点线。"
          : "视频分析完成。可打开“标定距离”微调起终点线。",
      );
    } catch (error) {
      if (runId !== state.analysisRunId) return;
      els.processingOverlay.hidden = true;
      const fileAccessFailed = ["NotReadableError", "AbortError", "SecurityError", "NotFoundError"].includes(error?.name);
      const message =
        isMobileClient() && fileAccessFailed
          ? "手机没有把所选视频完整交给浏览器，可能仍位于云端或临时文件权限已失效。请先把视频下载到本机，再用系统 Edge、Chrome 或 Safari 重新选择。"
          : error?.message || "视频分析失败，请换一段视频重试。";
      showToast(message, "error");
      if (!state.analysis) goLanding();
    }
  }

  function showProcessingWorkspace(fileName) {
    els.landingView.hidden = true;
    els.workspaceView.hidden = false;
    state.view = "workspace";
    state.playing = false;
    state.source = "video";
    state.analysis = null;
    state.tracking = null;
    state.analysisMode = "speed";
    state.gaitEvents = [];
    state.lastGaitAction = null;
    state.fpsFromContainer = false;
    state.fps = 30;
    state.poseRunId += 1;
    state.poseFrames = [];
    state.poseSelectedId = null;
    state.poseBusy = false;
    state.currentModelRecordId = null;
    state.modelRecordNoteDraft = "";
    resetMeasurementState();
    resetLivePoseTracking();
    resetVideoZoom();
    els.projectName.textContent = cleanFileName(fileName);
    els.sourceBadge.textContent = "视频";
    els.sourceBadge.classList.add("is-video");
    els.sessionTitle.textContent = cleanFileName(fileName);
    els.sessionMeta.innerHTML = `<span class="meta-chip">${iconSvg("pulse")} 正在本地分析</span>`;
    els.video.hidden = true;
    els.demoCanvas.hidden = false;
    els.videoAspect.style.aspectRatio = "16 / 9";
    els.videoAspect.classList.remove("calibrating");
    els.calibrationHint.hidden = true;
    els.trackingAlert.hidden = true;
    els.durationLabel.textContent = "-- s";
    els.currentTimeLabel.textContent = "00.0000";
    els.chartStage.querySelector("svg").innerHTML = "";
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  /* -----------------------------------------------------------------------
     核心分析：轨迹 → 速度曲线 → 阶段 → 评分与建议
  ----------------------------------------------------------------------- */

  function interpolateSample(samples, time, key) {
    if (!samples?.length) return 0;
    if (time <= samples[0].t) return samples[0][key];
    const last = samples[samples.length - 1];
    if (time >= last.t) return last[key];
    let low = 0;
    let high = samples.length - 1;
    while (high - low > 1) {
      const mid = (low + high) >> 1;
      if (samples[mid].t <= time) low = mid;
      else high = mid;
    }
    const a = samples[low];
    const b = samples[high];
    const ratio = (time - a.t) / Math.max(0.0001, b.t - a.t);
    return lerp(a[key], b[key], ratio);
  }

  function interpolateCurve(curve, time) {
    if (!curve?.length) return 0;
    if (time <= curve[0].t) return curve[0].speed;
    const last = curve[curve.length - 1];
    if (time >= last.t) return last.speed;
    let low = 0;
    let high = curve.length - 1;
    while (high - low > 1) {
      const mid = (low + high) >> 1;
      if (curve[mid].t <= time) low = mid;
      else high = mid;
    }
    const a = curve[low];
    const b = curve[high];
    return lerp(a.speed, b.speed, (time - a.t) / Math.max(0.0001, b.t - a.t));
  }

  function estimateCadence(samples, startTime, finishTime) {
    if (finishTime - startTime < 0.9) return null;
    const dt = 0.04;
    const count = Math.floor((finishTime - startTime) / dt) + 1;
    if (count < 26) return null;
    const signal = new Array(count);
    for (let i = 0; i < count; i += 1) {
      signal[i] = interpolateSample(samples, startTime + i * dt, "activity");
    }
    const trendRadius = 5;
    const trend = signal.map((_, index) => {
      let sum = 0;
      for (let j = -trendRadius; j <= trendRadius; j += 1) {
        sum += signal[clamp(index + j, 0, count - 1)];
      }
      return sum / (trendRadius * 2 + 1);
    });
    const centered = signal.map((value, index) => value - trend[index]);
    const variance = centered.reduce((sum, value) => sum + value * value, 0);
    if (variance < 0.0001) return null;

    let best = { frequency: 0, correlation: 0 };
    const fs = 1 / dt;
    const minLag = Math.max(2, Math.floor(fs / 6.2));
    const maxLag = Math.min(Math.floor(count / 2.4), Math.ceil(fs / 2.15));
    for (let lag = minLag; lag <= maxLag; lag += 1) {
      let numerator = 0;
      let leftEnergy = 0;
      let rightEnergy = 0;
      for (let i = 0; i + lag < count; i += 1) {
        const a = centered[i];
        const b = centered[i + lag];
        numerator += a * b;
        leftEnergy += a * a;
        rightEnergy += b * b;
      }
      const correlation = numerator / Math.sqrt(Math.max(0.00001, leftEnergy * rightEnergy));
      if (correlation > best.correlation) {
        best = { frequency: fs / lag, correlation };
      }
    }
    if (best.correlation < 0.16) return null;
    return clamp(best.frequency, 2.2, 6.0);
  }

  function computeAnalysis(tracking, options = {}) {
    const distance = clamp(Number(options.distance ?? tracking.distance ?? 40) || 40, 5, 200);
    const calibration = {
      start: options.start ?? tracking.calibration.start,
      end: options.end ?? tracking.calibration.end,
      direction: tracking.calibration.direction,
    };
    if (calibration.end < calibration.start + 0.06) {
      calibration.end = Math.min(0.97, calibration.start + 0.06);
    }

    const rawSamples = tracking.samples;
    const rawPositions = rawSamples.map((sample) =>
      ((sample.fx - calibration.start) / (calibration.end - calibration.start)) * distance,
    );
    const positions = smoothSeries(rawPositions, 2);
    const rawSpeeds = rawSamples.map((_, index) => {
      const centerTime = rawSamples[index].t;
      let left = index;
      let right = index;
      while (left > 0 && centerTime - rawSamples[left].t < 0.13) left -= 1;
      while (right < rawSamples.length - 1 && rawSamples[right].t - centerTime < 0.13) right += 1;
      let count = 0;
      let sumT = 0;
      let sumP = 0;
      let sumTT = 0;
      let sumTP = 0;
      for (let j = left; j <= right; j += 1) {
        const relativeT = rawSamples[j].t - centerTime;
        count += 1;
        sumT += relativeT;
        sumP += rawPositions[j];
        sumTT += relativeT * relativeT;
        sumTP += relativeT * rawPositions[j];
      }
      const denominator = count * sumTT - sumT * sumT;
      if (count < 2 || denominator <= 0.000001) return 0;
      return Math.max(0, (count * sumTP - sumT * sumP) / denominator);
    });
    const smoothedSpeeds = smoothSeries(rawSpeeds, 1);
    const curve = rawSamples.map((sample, index) => {
      return {
        t: sample.t,
        pos: positions[index],
        speed: smoothedSpeeds[index],
        activity: sample.activity,
        confidence: sample.confidence,
      };
    });

    const activityValues = rawSamples.map((sample) => sample.activity);
    const activityLow = quantile(activityValues, 0.15);
    const activityHigh = quantile(activityValues, 0.86);
    const activeThreshold = activityLow + Math.max(4, (activityHigh - activityLow) * 0.24);

    let activeIndex = 0;
    for (let i = 0; i < rawSamples.length; i += 1) {
      const positionNow = curve[i].pos;
      const enoughProgress = positionNow > distance * 0.006;
      const sustainedActivity =
        rawSamples[i].activity > activeThreshold &&
        (i === 0 || rawSamples[Math.min(rawSamples.length - 1, i + 1)].activity > activeThreshold * 0.84);
      if ((sustainedActivity && enoughProgress) || rawSamples[i].activity > activeThreshold * 1.35) {
        activeIndex = i;
        break;
      }
    }

    const startTime = rawSamples[activeIndex].t;
    let finishIndex = -1;
    for (let i = activeIndex + 2; i < rawSamples.length; i += 1) {
      if (curve[i].pos >= distance * 0.985) {
        finishIndex = i;
        break;
      }
    }
    const completed = finishIndex >= 0;
    let finishTime = rawSamples[rawSamples.length - 1].t;
    if (completed) {
      const crossingIndex = rawPositions.findIndex((position, index) => index > activeIndex + 1 && position >= distance - 0.001);
      if (crossingIndex > 0) {
        const previousPos = rawPositions[crossingIndex - 1];
        const currentPos = rawPositions[crossingIndex];
        const ratio = clamp((distance - previousPos) / Math.max(0.0001, currentPos - previousPos), 0, 1);
        finishTime = lerp(rawSamples[crossingIndex - 1].t, rawSamples[crossingIndex].t, ratio);
      } else {
        finishTime = rawSamples[finishIndex].t;
      }
    }
    const startPos = interpolateSample(curve, startTime, "pos");
    const finishPos = completed ? distance : interpolateSample(curve, finishTime, "pos");
    const activeDuration = Math.max(0.15, finishTime - startTime);
    const coveredDistance = Math.max(0.01, finishPos - startPos);
    const averageSpeed = coveredDistance / activeDuration;

    let peak = { speed: 0, t: startTime, index: activeIndex, pos: startPos };
    const peakSearchEnd = Math.max(startTime + 0.08, finishTime);
    for (let i = activeIndex; i < rawSamples.length && rawSamples[i].t <= peakSearchEnd; i += 1) {
      if (curve[i].speed > peak.speed) {
        peak = { speed: curve[i].speed, t: rawSamples[i].t, index: i, pos: curve[i].pos };
      }
    }
    if (peak.speed <= 0.01) {
      peak = { speed: averageSpeed, t: (startTime + finishTime) * 0.5, index: activeIndex, pos: startPos };
    }

    let maxAccel = { value: 0, t: startTime, index: activeIndex };
    const accelSearchEnd = Math.min(finishTime - 0.08, startTime + Math.max(1.2, activeDuration * 0.58));
    for (let i = activeIndex; i < rawSamples.length && rawSamples[i].t <= accelSearchEnd; i += 1) {
      const targetWindow = 0.12;
      let back = i;
      let ahead = i;
      while (back > activeIndex && rawSamples[i].t - rawSamples[back].t < targetWindow) back -= 1;
      while (ahead < rawSamples.length - 1 && rawSamples[ahead].t - rawSamples[i].t < targetWindow) ahead += 1;
      const dt = Math.max(0.08, rawSamples[ahead].t - rawSamples[back].t);
      const acceleration = Math.max(0, (curve[ahead].speed - curve[back].speed) / dt);
      if (acceleration > maxAccel.value) {
        maxAccel = { value: acceleration, t: rawSamples[i].t, index: i };
      }
    }

    const cadence = tracking.cadenceHint || estimateCadence(rawSamples, startTime, finishTime);

    const driveDuration = clamp(activeDuration * 0.17, 0.52, 1.18);
    const driveEnd = Math.min(finishTime - 0.12, startTime + driveDuration);
    let accelEnd = peak.t;
    for (let i = activeIndex; i < peak.index + 1; i += 1) {
      if (rawSamples[i].t >= driveEnd + 0.08 && curve[i].speed >= peak.speed * 0.9) {
        accelEnd = rawSamples[i].t;
        break;
      }
    }
    if (accelEnd < driveEnd + 0.1) accelEnd = Math.min(peak.t, driveEnd + 0.1);
    accelEnd = clamp(accelEnd, driveEnd + 0.08, Math.max(driveEnd + 0.08, peak.t));
    const maxDuration = clamp(activeDuration * 0.2, 0.65, 1.15);
    const maxEnd = clamp(peak.t + maxDuration, accelEnd + 0.45, finishTime);
    const endSpeed = interpolateCurve(curve, finishTime);
    const retention = clamp(endSpeed / Math.max(0.1, peak.speed), 0, 1.2);
    const holdLabel = retention >= 0.9 ? "速度保持" : "减速调整";

    const phases = [
      {
        key: "drive",
        label: "起跑驱动",
        start: startTime,
        end: driveEnd,
        color: PHASE_COLORS.drive,
        description: "蹬伸启动，建立前进方向",
      },
      {
        key: "accelerate",
        label: "加速衔接",
        start: driveEnd,
        end: accelEnd,
        color: PHASE_COLORS.accelerate,
        description: "步长与步频逐步建立",
      },
      {
        key: "maximum",
        label: "最高速度",
        start: accelEnd,
        end: maxEnd,
        color: PHASE_COLORS.maximum,
        description: "接近并维持峰值速度",
      },
      {
        key: "hold",
        label: holdLabel,
        start: maxEnd,
        end: finishTime,
        color: PHASE_COLORS.hold,
        description: "末段节奏与速度控制",
      },
    ].filter((phase) => phase.end > phase.start + 0.015);

    const activeSamples = rawSamples.filter((sample) => sample.t >= startTime && sample.t <= finishTime);
    const confidence = activeSamples.length
      ? activeSamples.reduce((sum, sample) => sum + sample.confidence, 0) / activeSamples.length
      : 0.3;
    const speedLooksUnphysical = peak.speed > 14.5 || maxAccel.value > 16;
    const anomalyNote = speedLooksUnphysical
      ? "估算结果出现超出常见短跑范围的瞬时峰值，可能由镜头移动、主体遮挡、视频跳帧或标定范围过短造成。请打开“标定距离”重新对齐起终点线。"
      : "";
    const analysisWarning = tracking.warning || anomalyNote;
    const confidenceLevel =
      speedLooksUnphysical || confidence < 0.46 ? "low" : confidence >= 0.7 && completed ? "high" : "medium";

    const accelPhase = phases.find((phase) => phase.key === "accelerate") || phases[0];
    const vAtStart = interpolateCurve(curve, Math.min(finishTime, startTime + 0.12));
    const accelRate = (peak.speed - vAtStart) / Math.max(0.25, peak.t - startTime);
    const refPeak = distance >= 60 ? 11.1 : distance >= 30 ? 10.0 : 8.7;
    const accelScore = clamp(48 + accelRate * 12.2, 45, 98);
    const speedScore = clamp(42 + (peak.speed / refPeak) * 56, 45, 98);
    const holdScore = clamp(50 + (retention - 0.8) * 140, 45, 98);
    const confidenceAdjustment = (confidence - 0.5) * 10 - (completed ? 0 : 5);
    const rawScore = accelScore * 0.31 + speedScore * 0.33 + holdScore * 0.36 + confidenceAdjustment;
    const score = Math.round(clamp(rawScore - (speedLooksUnphysical ? 14 : 0), 35, speedLooksUnphysical ? 62 : 98));

    let scoreHeadline = "整体节奏均衡";
    let scoreDescription = "加速、极速与末段保持衔接自然，没有明显短板。";
    if (speedLooksUnphysical) {
      scoreHeadline = "速度估算需要复核";
      scoreDescription = "轨迹中出现了异常的速度峰值，请先重新对齐起终点线，或使用固定机位、无跳帧的视频。";
    } else if (!completed || confidenceLevel === "low") {
      scoreHeadline = "先校准分析范围";
      scoreDescription = "当前轨迹或冲线信息不够完整，建议重新对齐起终点线后再解读评分。";
    } else if (retention < 0.88) {
      scoreHeadline = "极速突出，末段流失";
      scoreDescription = "最高速之后下降较明显，下一次训练可优先安排速度耐力。";
    } else if (accelRate < 2.35) {
      scoreHeadline = "保持不错，启动偏慢";
      scoreDescription = "末段速度稳定，但进入峰值速度所需时间偏长，可加强起跑加速。";
    } else if (score >= 88) {
      scoreHeadline = "节奏控制出色";
      scoreDescription = "加速衔接顺畅，最高速阶段保持了较好的速度与节奏。";
    } else if (score >= 78) {
      scoreHeadline = "速度结构良好";
      scoreDescription = "已经形成清晰的加速曲线，补齐短板后仍有明显提升空间。";
    }

    const drivePhase = phases.find((phase) => phase.key === "drive") || phases[0];
    const maxPhase = phases.find((phase) => phase.key === "maximum") || phases[phases.length - 1];
    const holdPhase = phases.find((phase) => phase.key === "hold") || phases[phases.length - 1];
    const phaseAverage = (phase) => {
      const startSpeed = interpolateCurve(curve, phase.start);
      const endPhaseSpeed = interpolateCurve(curve, phase.end);
      return (startSpeed + endPhaseSpeed) * 0.5;
    };

    const insightItems = [];
    if (analysisWarning || confidenceLevel === "low") {
      insightItems.push({
        type: "DATA NOTE",
        tone: "warning",
        title: "轨迹可信度偏低，先检查标定",
        text:
          analysisWarning ||
          "自动跟踪没有获得足够清晰的位移信号。请使用固定机位，并拖动起终点线对齐实际跑步范围。",
        action: "打开距离标定",
        seekTo: null,
        calibrate: true,
      });
    }

    if (retention < 0.9) {
      insightItems.push({
        type: "PRIORITY 01",
        tone: "primary",
        title: "先补末段速度保持",
        text: `进入最高速后末速降至峰值的 ${(retention * 100).toFixed(0)}%。建议用 2×30 米节奏跑保持放松摆臂，重点观察最后 10 米。`,
        action: "回看末段阶段",
        seekTo: holdPhase.start,
        winter: WINTER_PRINCIPLES.speedEndurance,
      });
    } else if (accelRate < 2.55 || (accelPhase && accelPhase.end - accelPhase.start > activeDuration * 0.36)) {
      insightItems.push({
        type: "PRIORITY 01",
        tone: "primary",
        title: "把更多速度提前“借”出来",
        text: `从起跑到达到 90% 峰值速度用了约 ${(accelEnd - startTime).toFixed(2)} 秒。可加入 3×20 米行进间加速，要求前 10 米保持低重心、积极前摆。`,
        action: "回看加速阶段",
        seekTo: drivePhase.start,
        winter: WINTER_PRINCIPLES.rocket,
      });
    } else {
      insightItems.push({
        type: "STRENGTH",
        tone: "primary",
        title: "加速衔接是本次亮点",
        text: `速度提升率约 ${accelRate.toFixed(2)} m/s²，并在 ${peak.t.toFixed(2)} 秒到达峰值。下一阶段可把这个节奏复制到更长距离。`,
        action: "定位峰值时刻",
        seekTo: peak.t,
        winter: WINTER_PRINCIPLES.rocket,
      });
    }

    insightItems.push({
      type: "MOMENTUM",
      tone: "normal",
      title: retention >= 0.9 ? "最高速保持得比较完整" : "关注峰值后的速度拐点",
      text:
        retention >= 0.9
          ? `末速约为峰值的 ${(retention * 100).toFixed(0)}%，速度曲线收尾平稳。继续保持高频、放松的摆臂节奏。`
          : `峰值出现在 ${peak.t.toFixed(2)} 秒，此后速度下降 ${((1 - retention) * 100).toFixed(0)}%。可把下一次训练重点放在 15–20 米的速度耐力段。`,
      action: "查看峰值位置",
      seekTo: peak.t,
      winter: retention >= 0.9 ? WINTER_PRINCIPLES.relax : WINTER_PRINCIPLES.speedEndurance,
    });

    const cadenceText = cadence
      ? `运动周期估算为 ${cadence.toFixed(2)} 步/秒（约 ${Math.round(cadence * 60)} 步/分钟）。它来自画面能量周期，而不是骨骼点识别。`
      : "画面周期信号不足，暂不输出步频。请确保人物在画面中足够大，并避免镜头跟随。";
    insightItems.push({
      type: "CADENCE",
      tone: "normal",
      title: cadence ? `步频约 ${cadence.toFixed(2)} 步/秒` : "本次步频估算不可用",
      text: cadenceText,
      action: "回到起跑位置",
      seekTo: drivePhase.start,
      winter: WINTER_PRINCIPLES.relax,
    });

    return {
      ...tracking,
      distance,
      calibration,
      curve,
      phases,
      prep: { start: 0, end: startTime },
      startTime,
      finishTime,
      completed,
      activeDuration,
      coveredDistance,
      averageSpeed,
      peak,
      retention,
      endSpeed,
      maxAccel,
      accelRate,
      cadence,
      confidence,
      confidenceLevel,
      warning: analysisWarning,
      speedLooksUnphysical,
      score,
      scoreHeadline,
      scoreDescription,
      scoreBreakdown: { accelScore, speedScore, holdScore },
      insights: insightItems.slice(0, 3),
      activeThreshold,
      phaseStats: { drivePhase, accelPhase, maxPhase, holdPhase, phaseAverage },
    };
  }

  function buildAndRenderAnalysis() {
    if (!state.tracking) return;
    const currentCalibration = state.analysis?.calibration || state.tracking.calibration;
    const distance = clamp(Number(els.distanceInput.value) || 40, 5, 200);
    state.analysis = computeAnalysis(state.tracking, {
      distance,
      start: currentCalibration.start,
      end: currentCalibration.end,
    });
    state.tracking.distance = distance;
    state.tracking.calibration = { ...state.analysis.calibration };
    state.currentTime = clamp(state.currentTime, 0, state.analysis.duration);
    renderWorkspace();
  }

  /* -----------------------------------------------------------------------
     移动跟拍模式：逐帧触地 / 离地事件与步态计时
  ----------------------------------------------------------------------- */

  let gaitEventId = 0;

  function createDemoGaitEvents(duration) {
    const events = [];
    let cursor = Math.min(2.1, duration * 0.36);
    const stepCount = 6;
    for (let step = 0; step < stepCount; step += 1) {
      const contactDuration = 0.106 + 0.004 * Math.sin(step * 1.7);
      const stepDuration = 0.226 + 0.005 * Math.cos(step * 1.3);
      events.push({ id: ++gaitEventId, type: "contact", t: cursor });
      events.push({ id: ++gaitEventId, type: "off", t: cursor + contactDuration });
      cursor += stepDuration;
    }
    events.push({ id: ++gaitEventId, type: "contact", t: cursor });
    return events;
  }

  function computeGaitMetrics(events = state.gaitEvents) {
    const sorted = [...events].sort((a, b) => a.t - b.t);
    const entries = [];
    for (let i = 0; i < sorted.length; i += 1) {
      if (sorted[i].type !== "contact") continue;
      const offEvent = sorted[i + 1]?.type === "off" ? sorted[i + 1] : null;
      const nextContact = offEvent && sorted[i + 2]?.type === "contact" ? sorted[i + 2] : null;
      const contactDuration = offEvent ? Math.max(0, offEvent.t - sorted[i].t) : null;
      const flightDuration = nextContact ? Math.max(0, nextContact.t - offEvent.t) : null;
      const stepTime = nextContact ? Math.max(0, nextContact.t - sorted[i].t) : null;
      entries.push({
        index: entries.length + 1,
        contactStart: sorted[i].t,
        offTime: offEvent?.t ?? null,
        nextContact: nextContact?.t ?? null,
        contactDuration,
        flightDuration,
        stepTime,
        duty: contactDuration && stepTime ? contactDuration / stepTime : null,
        ratio: contactDuration && flightDuration ? contactDuration / flightDuration : null,
      });
    }
    const contactEntries = entries.filter((entry) => entry.contactDuration !== null);
    const completeEntries = entries.filter((entry) => entry.flightDuration !== null && entry.contactDuration !== null);
    const mean = (values) => (values.length ? values.reduce((sum, value) => sum + value, 0) / values.length : null);
    const averageContact = mean(contactEntries.map((entry) => entry.contactDuration));
    const averageFlight = mean(completeEntries.map((entry) => entry.flightDuration));
    const averageStepTime = mean(completeEntries.map((entry) => entry.stepTime));
    const completeContactAverage = mean(completeEntries.map((entry) => entry.contactDuration));
    const duty = completeContactAverage !== null && averageStepTime ? completeContactAverage / averageStepTime : null;
    const flightRatio = duty !== null ? 1 - duty : null;
    const ratio = averageContact !== null && averageFlight ? averageContact / averageFlight : null;
    const cadence = averageStepTime ? 1 / averageStepTime : null;
    const contactValues = completeEntries.map((entry) => entry.contactDuration);
    const contactSd =
      contactValues.length > 1
        ? Math.sqrt(mean(contactValues.map((value) => (value - completeContactAverage) ** 2)))
        : null;
    return {
      events: sorted,
      entries,
      completeEntries,
      contactEntries,
      averageContact,
      averageFlight,
      averageStepTime,
      duty,
      flightRatio,
      ratio,
      cadence,
      contactSd,
      contactCv: contactSd !== null && completeContactAverage ? contactSd / completeContactAverage : null,
      completeCount: completeEntries.length,
    };
  }

  function currentGaitStateAt(time) {
    const events = state.gaitEvents;
    let stateName = "idle";
    if (events.length) {
      let latest = null;
      for (const event of events) {
        if (event.t <= time + 0.0001) latest = event;
        else break;
      }
      if (latest?.type === "contact") stateName = "contact";
      else if (latest?.type === "off") stateName = "flight";
    }
    if (stateName === "contact") {
      return { key: "contact", label: "触地阶段", color: "#ff643f" };
    }
    if (stateName === "flight") {
      return { key: "flight", label: "腾空阶段", color: "#5d8ff4" };
    }
    return { key: "gait-idle", label: events.length ? "事件区间外" : "等待逐帧标注", color: "#ffffff" };
  }

  function addGaitEvent(type) {
    const a = state.analysis;
    if (!a || state.analysisMode !== "gait") return;
    pausePlayback();
    const time = clamp(state.currentTime, 0, a.duration);
    const sameTypeThreshold = Math.max(0.012, 0.75 / Math.max(1, state.fps || 30));
    const events = [...state.gaitEvents].sort((aEvent, bEvent) => aEvent.t - bEvent.t);
    if (events.some((event) => event.type === type && Math.abs(event.t - time) < sameTypeThreshold)) {
      showToast(type === "contact" ? "当前帧附近已经标记过触地" : "当前帧附近已经标记过离地", "error");
      return;
    }
    const previous = [...events].reverse().find((event) => event.t < time - 0.001) || null;
    const next = events.find((event) => event.t > time + 0.001) || null;

    if (type === "contact") {
      if (previous?.type === "contact") {
        showToast("上一事件已经是触地，请先标记离地。", "error");
        return;
      }
      if (next?.type === "contact") {
        showToast("这里位于两次触地之间，不能再插入触地；请先检查相邻事件。", "error");
        return;
      }
    } else {
      if (previous?.type !== "contact") {
        showToast("标记离地前，需要先在对应触地帧按 C。", "error");
        return;
      }
      if (next?.type === "off") {
        showToast("下一事件已经是离地，请先检查离地事件位置。", "error");
        return;
      }
      if (time - previous.t < Math.max(0.018, 0.9 / Math.max(1, state.fps || 30))) {
        showToast("触地与离地至少应相隔约一帧，请向后步进后再标记。", "error");
        return;
      }
    }

    const event = { id: ++gaitEventId, type, t: time };
    const insertAt = events.findIndex((item) => item.t > time);
    if (insertAt < 0) events.push(event);
    else events.splice(insertAt, 0, event);
    state.gaitEvents = events;
    state.lastGaitAction = { id: event.id, type: event.type, t: event.t };
    renderWorkspace();
  }

  function undoGaitEvent() {
    if (!state.gaitEvents.length) {
      showToast("当前没有可以撤销的步态事件。", "error");
      return;
    }
    const targetId =
      state.lastGaitAction?.id ??
      state.gaitEvents.reduce((latest, event) => (event.id > latest.id ? event : latest), state.gaitEvents[0]).id;
    const removed = state.gaitEvents.find((event) => event.id === targetId);
    state.gaitEvents = state.gaitEvents.filter((event) => event.id !== targetId);
    state.lastGaitAction = null;
    renderWorkspace();
    if (removed) {
      showToast(`已撤销${removed.type === "contact" ? "触地" : "离地"}标记 · ${formatTimer(removed.t)} 秒`);
    }
  }

  function clearGaitEvents() {
    if (!state.gaitEvents.length) return;
    state.gaitEvents = [];
    state.lastGaitAction = null;
    renderWorkspace();
    showToast("已清空全部步态事件，可以重新逐帧标记");
  }

  /* -----------------------------------------------------------------------
     姿态角度分析：本地人体关键点、二维关节角与训练指导
  ----------------------------------------------------------------------- */

  const POSE_LINKS = [
    [11, 13],
    [13, 15],
    [12, 14],
    [14, 16],
    [11, 12],
    [11, 23],
    [12, 24],
    [23, 24],
    [23, 25],
    [25, 27],
    [27, 29],
    [29, 31],
    [27, 31],
    [24, 26],
    [26, 28],
    [28, 30],
    [30, 32],
    [28, 32],
  ];

  const POSE_ONLINE_ASSETS = {
    model: { path: "pose_landmarker_full.task", size: 9398198, weight: 0.39 },
    loader: { path: "wasm/vision_wasm_internal.js", size: 336883, weight: 0.01 },
    wasm: { path: "wasm/vision_wasm_internal.wasm", size: 14754812, weight: 0.6 },
  };

  function getPoseOnlineBases() {
    const localBase = new URL("vendor/pose/", window.location.href).href;
    const host = window.location.hostname || "";
    const parts = (window.location.pathname || "/").split("/").filter(Boolean);
    const isGithubPages = /\.github\.io$/i.test(host);
    const owner = isGithubPages ? host.split(".")[0] : "lyx433";
    const repo = isGithubPages && parts[0] ? decodeURIComponent(parts[0]) : "new-Science-and-Speed";
    const repoPath = `${encodeURIComponent(owner)}/${encodeURIComponent(repo)}@main/vendor/pose/`;
    const cdnBases = [
      `https://cdn.jsdmirror.com/gh/${repoPath}`,
      `https://gcore.jsdelivr.net/gh/${repoPath}`,
      `https://cdn.jsdelivr.net/gh/${repoPath}`,
    ];
    return isMobileClient() ? [...cdnBases, localBase] : [localBase, ...cdnBases];
  }

  function poseCacheKey(relativePath) {
    return new URL(`vendor/pose/${relativePath}`, window.location.href).href;
  }

  async function readPoseCachedBytes(relativePath) {
    if (!("caches" in window)) return null;
    try {
      const cache = await window.caches.open("stridelab-pose-assets-v2");
      const response = await cache.match(poseCacheKey(relativePath));
      if (!response) return null;
      const bytes = new Uint8Array(await response.arrayBuffer());
      return bytes.byteLength ? bytes : null;
    } catch {
      return null;
    }
  }

  async function writePoseCachedBytes(relativePath, bytes) {
    if (!("caches" in window) || !bytes?.byteLength) return;
    try {
      const cache = await window.caches.open("stridelab-pose-assets-v2");
      await cache.put(
        poseCacheKey(relativePath),
        new Response(bytes, { headers: { "Content-Type": "application/octet-stream" } }),
      );
    } catch {
      // 隐私模式或存储空间不足时忽略缓存，不影响本次识别。
    }
  }

  async function fetchPoseOnlineBytes(asset, runId, onProgress) {
    const cached = await readPoseCachedBytes(asset.path);
    if (cached) {
      onProgress?.(1);
      return cached;
    }

    let lastError = null;
    for (const base of getPoseOnlineBases()) {
      if (runId !== state.poseRunId) throw new Error("姿态识别已取消");
      const controller = new AbortController();
      let slowTimer = null;
      let expected = asset.size;
      let received = 0;
      try {
        const response = await fetch(`${base}${asset.path}`, {
          mode: "cors",
          cache: "force-cache",
          signal: controller.signal,
        });
        if (!response.ok) throw new Error(`姿态资源请求失败 (${response.status})`);
        expected = Number(response.headers.get("content-length")) || asset.size;
        let slowTimerCleared = false;
        slowTimer = window.setTimeout(() => {
          if (received / expected < 0.015) controller.abort();
        }, 10000);

        let bytes;
        if (response.body?.getReader) {
          const reader = response.body.getReader();
          const chunks = [];
          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            chunks.push(value);
            received += value.byteLength;
            const ratio = clamp(received / expected, 0, 1);
            if (!slowTimerCleared && ratio >= 0.015) {
              window.clearTimeout(slowTimer);
              slowTimerCleared = true;
            }
            onProgress?.(ratio);
          }
          bytes = new Uint8Array(received);
          let offset = 0;
          chunks.forEach((chunk) => {
            bytes.set(chunk, offset);
            offset += chunk.byteLength;
          });
        } else {
          bytes = new Uint8Array(await response.arrayBuffer());
          received = bytes.byteLength;
        }
        window.clearTimeout(slowTimer);
        if (bytes.byteLength < asset.size * 0.95) throw new Error("姿态资源下载不完整");
        onProgress?.(1);
        await writePoseCachedBytes(asset.path, bytes);
        return bytes;
      } catch (error) {
        lastError = error;
        window.clearTimeout(slowTimer);
        onProgress?.(0);
      }
    }
    const error = new Error("姿态模型下载失败。请检查网络连接后重试。");
    error.cause = lastError;
    throw error;
  }

  async function loadPoseOnlineModule(runId) {
    let lastError = null;
    for (const base of getPoseOnlineBases()) {
      if (runId !== state.poseRunId) throw new Error("姿态识别已取消");
      try {
        return await import(`${base}vision_bundle.mjs`);
      } catch (error) {
        lastError = error;
      }
    }
    const error = new Error("姿态识别模块加载失败。请检查网络连接后重试。");
    error.cause = lastError;
    throw error;
  }

  async function ensurePoseRuntime(runId, onProgress) {
    if (state.poseRuntime?.landmarker) return state.poseRuntime;
    const isHttp = /^https?:$/i.test(window.location.protocol);
    const blobUrls = [];
    let module;
    let fileset;
    let modelBuffer;

    try {
      if (isHttp) {
        onProgress(
          0.08,
          "正在加载姿态识别模块…",
          "首次使用会下载约 24 MB 的姿态模型与识别核心，完成后会保存在浏览器缓存中。",
        );
        module = await loadPoseOnlineModule(runId);
        if (runId !== state.poseRunId) throw new Error("姿态识别已取消");
        onProgress(0.12, "正在下载姿态识别资源…", "正在连接姿态模型并检查本地缓存。");
        const ratios = { model: 0, loader: 0, wasm: 0 };
        let lastProgressPaint = 0;
        const reportDownloadProgress = (force = false) => {
          const now = performance.now();
          if (!force && now - lastProgressPaint < 120) return;
          lastProgressPaint = now;
          const weighted =
            ratios.model * POSE_ONLINE_ASSETS.model.weight +
            ratios.loader * POSE_ONLINE_ASSETS.loader.weight +
            ratios.wasm * POSE_ONLINE_ASSETS.wasm.weight;
          onProgress(
            0.12 + weighted * 0.22,
            "正在下载姿态识别资源…",
            `姿态模型 ${Math.round(ratios.model * 100)}% · 识别核心 ${Math.round(ratios.wasm * 100)}%`,
          );
        };
        const [onlineModel, onlineLoader, onlineWasm] = await Promise.all([
          fetchPoseOnlineBytes(POSE_ONLINE_ASSETS.model, runId, (ratio) => {
            ratios.model = ratio;
            reportDownloadProgress();
          }),
          fetchPoseOnlineBytes(POSE_ONLINE_ASSETS.loader, runId, (ratio) => {
            ratios.loader = ratio;
            reportDownloadProgress();
          }),
          fetchPoseOnlineBytes(POSE_ONLINE_ASSETS.wasm, runId, (ratio) => {
            ratios.wasm = ratio;
            reportDownloadProgress();
          }),
        ]);
        if (runId !== state.poseRunId) throw new Error("姿态识别已取消");
        reportDownloadProgress(true);
        modelBuffer = onlineModel;
        const loaderUrl = URL.createObjectURL(new Blob([onlineLoader], { type: "text/javascript" }));
        blobUrls.push(loaderUrl);
        const wasmUrl = URL.createObjectURL(new Blob([onlineWasm], { type: "application/wasm" }));
        blobUrls.push(wasmUrl);
        fileset = {
          wasmLoaderPath: loaderUrl,
          wasmBinaryPath: wasmUrl,
        };
      } else {
        onProgress(0.08, "正在加载离线姿态识别引擎…", "正在解压项目内置模型与关键点识别核心。");
        const offlineFiles = [
          "pose-offline-core.js",
          "pose-offline-wasm.js",
          "pose-offline-model.js",
        ];
        if (
          !window.STRIDELAB_POSE_ASSETS ||
          !window.STRIDELAB_POSE_WASM_BASE64 ||
          !window.STRIDELAB_POSE_MODEL_BASE64
        ) {
          for (const fileName of offlineFiles) {
            await loadExternalScript(new URL(`vendor/pose/${fileName}`, window.location.href).href);
          }
        }
        const packed = window.STRIDELAB_POSE_ASSETS;
        const wasmBase64 = window.STRIDELAB_POSE_WASM_BASE64 || packed?.wasmBinaryBase64;
        const modelBase64 = window.STRIDELAB_POSE_MODEL_BASE64 || packed?.modelBase64;
        if (!packed?.bundleJs || !packed?.wasmLoaderJs || !modelBase64 || !wasmBase64) {
          throw new Error("离线姿态模型文件不完整");
        }
        const bundleUrl = URL.createObjectURL(new Blob([packed.bundleJs], { type: "text/javascript" }));
        blobUrls.push(bundleUrl);
        const loaderUrl = URL.createObjectURL(new Blob([packed.wasmLoaderJs], { type: "text/javascript" }));
        blobUrls.push(loaderUrl);
        const wasmBytes = base64ToBytes(wasmBase64);
        const wasmUrl = URL.createObjectURL(new Blob([wasmBytes], { type: "application/wasm" }));
        blobUrls.push(wasmUrl);
        modelBuffer = base64ToBytes(modelBase64);
        window.STRIDELAB_POSE_ASSETS = null;
        window.STRIDELAB_POSE_WASM_BASE64 = null;
        window.STRIDELAB_POSE_MODEL_BASE64 = null;
        if (runId !== state.poseRunId) throw new Error("姿态识别已取消");
        module = await import(bundleUrl);
        fileset = { wasmLoaderPath: loaderUrl, wasmBinaryPath: wasmUrl };
      }

      onProgress(0.35, "正在启动姿态识别模型…", "模型将识别人体肩、肘、髋、膝、踝等 33 个关键点。");
      const commonOptions = {
        runningMode: "IMAGE",
        numPoses: 1,
        minPoseDetectionConfidence: 0.35,
        minPosePresenceConfidence: 0.35,
        minTrackingConfidence: 0.35,
      };
      let landmarker;
      try {
        landmarker = await module.PoseLandmarker.createFromOptions(fileset, {
          baseOptions: { modelAssetBuffer: modelBuffer, delegate: "GPU" },
          ...commonOptions,
        });
      } catch {
        landmarker = await module.PoseLandmarker.createFromOptions(fileset, {
          baseOptions: { modelAssetBuffer: modelBuffer, delegate: "CPU" },
          ...commonOptions,
        });
      }
      if (runId !== state.poseRunId) {
        landmarker.close?.();
        throw new Error("姿态识别已取消");
      }
      const runtime = { landmarker, module, blobUrls, delegate: "CPU/GPU" };
      state.poseRuntime = runtime;
      return runtime;
    } catch (error) {
      blobUrls.forEach((url) => URL.revokeObjectURL(url));
      throw error;
    }
  }

  function angleAtLandmarks(a, b, c) {
    const v1x = a.x - b.x;
    const v1y = a.y - b.y;
    const v2x = c.x - b.x;
    const v2y = c.y - b.y;
    const denominator = Math.hypot(v1x, v1y) * Math.hypot(v2x, v2y);
    if (denominator < 0.00001) return 0;
    const cosine = clamp((v1x * v2x + v1y * v2y) / denominator, -1, 1);
    return (Math.acos(cosine) * 180) / Math.PI;
  }

  function angleBetweenVectors(v1, v2) {
    const denominator = Math.hypot(v1.x, v1.y) * Math.hypot(v2.x, v2.y);
    if (denominator < 0.00001) return 0;
    return (Math.acos(clamp((v1.x * v2.x + v1.y * v2.y) / denominator, -1, 1)) * 180) / Math.PI;
  }

  function computePoseAngles(landmarks, imageWidth, imageHeight, stage = "manual") {
    if (!landmarks || landmarks.length < 33) return null;
    const aspect = (imageWidth || 16) / (imageHeight || 9);
    const points = landmarks.map((landmark) => {
      const visibility = clamp(Number(landmark.visibility ?? 1), 0, 1);
      const presence = clamp(Number(landmark.presence ?? 1), 0, 1);
      return {
        x: landmark.x * aspect,
        y: landmark.y,
        v: Math.min(visibility, presence),
        visibility,
        presence,
        rawX: landmark.x,
        rawY: landmark.y,
      };
    });
    const sideIndices = {
      left: { shoulder: 11, elbow: 13, wrist: 15, hip: 23, knee: 25, ankle: 27, heel: 29, foot: 31 },
      right: { shoulder: 12, elbow: 14, wrist: 16, hip: 24, knee: 26, ankle: 28, heel: 30, foot: 32 },
    };
    const sideVisibility = (side) => {
      const indices = sideIndices[side];
      return (
        points[indices.hip].v * 0.22 +
        points[indices.knee].v * 0.28 +
        points[indices.ankle].v * 0.28 +
        points[indices.foot].v * 0.22
      );
    };
    const leftVis = sideVisibility("left");
    const rightVis = sideVisibility("right");
    let supportSide = leftVis >= rightVis ? "left" : "right";
    const isAirStage = stage === "flight" || stage === "swing";
    if (isAirStage) {
      const meanHipX = (points[23].x + points[24].x) * 0.5;
      const facing = points[0].x >= meanHipX ? 1 : -1;
      const leftAdvance = facing * ((points[25].x + points[27].x) * 0.5 - meanHipX);
      const rightAdvance = facing * ((points[26].x + points[28].x) * 0.5 - meanHipX);
      supportSide = leftAdvance <= rightAdvance ? "left" : "right";
    } else if (leftVis > 0.25 && rightVis > 0.25) {
      const leftAnkle = points[sideIndices.left.ankle];
      const rightAnkle = points[sideIndices.right.ankle];
      if (Math.abs(leftAnkle.rawY - rightAnkle.rawY) > 0.012) {
        supportSide = leftAnkle.rawY > rightAnkle.rawY ? "left" : "right";
      } else {
        const leftKneeY = points[sideIndices.left.knee].rawY;
        const rightKneeY = points[sideIndices.right.knee].rawY;
        supportSide = leftKneeY > rightKneeY ? "left" : "right";
      }
    }
    const otherSide = supportSide === "left" ? "right" : "left";
    const support = sideIndices[supportSide];
    const other = sideIndices[otherSide];
    const shoulder = points[support.shoulder];
    const hip = points[support.hip];
    const knee = points[support.knee];
    const ankle = points[support.ankle];
    const heel = points[support.heel];
    const foot = points[support.foot];
    const pelvis = {
      x: (points[23].x + points[24].x) * 0.5,
      y: (points[23].y + points[24].y) * 0.5,
    };
    const torsoDx = shoulder.x - hip.x;
    const torsoDy = hip.y - shoulder.y;
    const torsoLength = Math.max(0.04, Math.hypot(torsoDx, torsoDy));
    const torsoLean = (Math.atan2(Math.abs(torsoDx), Math.max(0.001, Math.abs(torsoDy))) * 180) / Math.PI;
    const supportHip = angleAtLandmarks(shoulder, hip, knee);
    const supportKnee = angleAtLandmarks(hip, knee, ankle);
    const supportAnkle = angleAtLandmarks(knee, ankle, foot);
    const otherHip = angleAtLandmarks(points[other.shoulder], points[other.hip], points[other.knee]);
    const otherKnee = angleAtLandmarks(points[other.hip], points[other.knee], points[other.ankle]);
    const thighSeparation = angleBetweenVectors(
      { x: points[25].x - pelvis.x, y: points[25].y - pelvis.y },
      { x: points[26].x - pelvis.x, y: points[26].y - pelvis.y },
    );

    const elbowBySide = { left: null, right: null };
    const shoulderBySide = { left: null, right: null };
    const elbowRelBySide = { left: 0, right: 0 };
    const shoulderRelBySide = { left: 0, right: 0 };
    const jointReliability = (a, b, c) => a.v * 0.3 + b.v * 0.4 + c.v * 0.3;
    ["left", "right"].forEach((side) => {
      const indices = sideIndices[side];
      if (points[indices.elbow].v > 0.25 && points[indices.wrist].v > 0.2) {
        elbowBySide[side] = angleAtLandmarks(points[indices.shoulder], points[indices.elbow], points[indices.wrist]);
        elbowRelBySide[side] = jointReliability(
          points[indices.shoulder],
          points[indices.elbow],
          points[indices.wrist],
        );
      }
      if (points[indices.shoulder].v > 0.25 && points[indices.elbow].v > 0.2) {
        shoulderBySide[side] = angleAtLandmarks(points[indices.hip], points[indices.shoulder], points[indices.elbow]);
        shoulderRelBySide[side] = jointReliability(
          points[indices.hip],
          points[indices.shoulder],
          points[indices.elbow],
        );
      }
    });
    const meanOfVisible = (values, reliabilities = {}) => {
      const entries = Object.entries(values).filter(
        ([, value]) => value !== null && Number.isFinite(value),
      );
      if (!entries.length) return null;
      let sum = 0;
      let weightSum = 0;
      entries.forEach(([side, value]) => {
        const reliability = clamp(reliabilities[side] ?? 0.5, 0.05, 1);
        const weight = reliability * reliability;
        sum += value * weight;
        weightSum += weight;
      });
      return weightSum > 0 ? sum / weightSum : null;
    };
    const elbow = meanOfVisible(elbowBySide, elbowRelBySide);
    const shoulderAngle = meanOfVisible(shoulderBySide, shoulderRelBySide);
    const armAsymmetry =
      elbowBySide.left !== null && elbowBySide.right !== null
        ? Math.abs(elbowBySide.left - elbowBySide.right)
        : null;
    const landingOffset = (ankle.x - knee.x + (foot.x - ankle.x) * 0.35) / torsoLength;
    const hipAheadOfAnkle = (hip.x - ankle.x) / torsoLength;
    const shinTilt =
      (Math.atan2(ankle.x - knee.x, Math.max(0.001, Math.abs(ankle.y - knee.y))) * 180) / Math.PI;
    const footAngle =
      (Math.atan2(-(foot.y - heel.y), Math.max(0.001, Math.abs(foot.x - heel.x))) * 180) / Math.PI;
    const kneeDriveHeight = (pelvis.y - points[other.knee].y) / torsoLength;
    const heelRecoveryHeight = (pelvis.y - ankle.y) / torsoLength;
    const pelvisReliability = (points[23].v + points[24].v) / 2;
    const reliability = {
      torso: shoulder.v * 0.35 + hip.v * 0.35 + pelvisReliability * 0.3,
      hip: jointReliability(shoulder, hip, knee),
      knee: jointReliability(hip, knee, ankle),
      ankle: jointReliability(knee, ankle, foot),
      shinTilt: jointReliability(knee, ankle, foot),
      footAngle: jointReliability(heel, foot, ankle),
      otherHip: jointReliability(points[other.shoulder], points[other.hip], points[other.knee]),
      otherKnee: jointReliability(points[other.hip], points[other.knee], points[other.ankle]),
      thighSeparation: (points[23].v + points[24].v + points[25].v + points[26].v) / 4,
      elbow:
        elbowBySide.left !== null && elbowBySide.right !== null
          ? (elbowRelBySide.left + elbowRelBySide.right) / 2
          : elbowRelBySide.left || elbowRelBySide.right || 0,
      shoulder:
        shoulderBySide.left !== null && shoulderBySide.right !== null
          ? (shoulderRelBySide.left + shoulderRelBySide.right) / 2
          : shoulderRelBySide.left || shoulderRelBySide.right || 0,
      elbowLeft: elbowRelBySide.left,
      elbowRight: elbowRelBySide.right,
      shoulderLeft: shoulderRelBySide.left,
      shoulderRight: shoulderRelBySide.right,
      landing: (points[support.knee].v + points[support.ankle].v + points[support.foot].v + points[support.hip].v + points[support.shoulder].v) / 5,
      hipAhead: jointReliability(shoulder, hip, ankle),
      kneeDrive: (pelvisReliability + points[other.knee].v + points[support.shoulder].v + points[support.hip].v) / 4,
      heelRecovery: (pelvisReliability + points[support.ankle].v + points[support.shoulder].v + points[support.hip].v) / 4,
    };
    const reliabilityValues = [
      reliability.torso,
      reliability.hip,
      reliability.knee,
      reliability.ankle,
      reliability.thighSeparation,
      reliability.elbow,
      reliability.landing,
      reliability.kneeDrive,
      reliability.heelRecovery,
    ].filter((value) => Number.isFinite(value));
    const visibility = reliabilityValues.length
      ? reliabilityValues.reduce((sum, value) => sum + value, 0) / reliabilityValues.length
      : 0;

    return {
      stage,
      supportSide,
      visibility,
      overallReliability: visibility,
      reliability,
      torsoLean,
      hip: supportHip,
      knee: supportKnee,
      ankle: supportAnkle,
      shinTilt,
      footAngle,
      otherHip,
      otherKnee,
      kneeDriveHeight,
      heelRecoveryHeight,
      elbow,
      shoulder: shoulderAngle,
      elbowLeft: elbowBySide.left,
      elbowRight: elbowBySide.right,
      shoulderLeft: shoulderBySide.left,
      shoulderRight: shoulderBySide.right,
      armAsymmetry,
      thighSeparation,
      landingOffset,
      hipAheadOfAnkle,
      keyPoints: {
        shoulder: support.shoulder,
        hip: support.hip,
        knee: support.knee,
        ankle: support.ankle,
        heel: support.heel,
        foot: support.foot,
        elbow: support.elbow,
        otherHip: other.hip,
        otherKnee: other.knee,
        otherAnkle: other.ankle,
      },
    };
  }

  function poseReferenceRanges(stage) {
    const configs = {
      contact: {
        key: "contact",
        label: "触地",
        mode: "ground",
        torso: [6, 22],
        knee: [150, 174],
        hip: [118, 160],
        elbow: [75, 105],
        landing: [-0.12, 0.16],
        split: [55, 170],
        weights: { torso: 0.18, knee: 0.25, hip: 0.14, elbow: 0.12, landing: 0.19, split: 0.12 },
      },
      support: {
        key: "support",
        label: "支撑中期",
        mode: "ground",
        torso: [7, 24],
        knee: [135, 160],
        hip: [105, 155],
        elbow: [75, 105],
        landing: [-0.16, 0.18],
        split: [58, 170],
        weights: { torso: 0.16, knee: 0.28, hip: 0.17, elbow: 0.11, landing: 0.16, split: 0.12 },
      },
      off: {
        key: "off",
        label: "蹬伸离地",
        mode: "ground",
        torso: [7, 24],
        knee: [145, 174],
        hip: [115, 165],
        elbow: [75, 105],
        landing: [-0.36, -0.02],
        split: [75, 180],
        weights: { torso: 0.15, knee: 0.24, hip: 0.2, elbow: 0.11, landing: 0.18, split: 0.12 },
      },
      flight: {
        key: "flight",
        label: "腾空",
        mode: "air",
        torso: [6, 22],
        frontKnee: [65, 120],
        rearKnee: [75, 138],
        elbow: [75, 105],
        split: [80, 180],
        kneeDrive: [0.05, 0.55],
        heelRecovery: [-0.25, 0.35],
        weights: { torso: 0.14, frontKnee: 0.2, rearKnee: 0.18, elbow: 0.1, split: 0.16, kneeDrive: 0.12, heelRecovery: 0.1 },
      },
      swing: {
        key: "swing",
        label: "摆动",
        mode: "air",
        torso: [6, 22],
        frontKnee: [70, 118],
        rearKnee: [85, 145],
        elbow: [75, 105],
        split: [80, 180],
        kneeDrive: [0.12, 0.62],
        heelRecovery: [-0.15, 0.45],
        weights: { torso: 0.12, frontKnee: 0.21, rearKnee: 0.16, elbow: 0.1, split: 0.17, kneeDrive: 0.14, heelRecovery: 0.1 },
      },
      manual: {
        key: "manual",
        label: "当前帧",
        mode: "manual",
        torso: [6, 24],
        knee: [135, 172],
        hip: [105, 165],
        elbow: [75, 105],
        landing: [-0.18, 0.2],
        split: [55, 175],
        weights: { torso: 0.18, knee: 0.24, hip: 0.15, elbow: 0.14, landing: 0.17, split: 0.12 },
      },
    };
    return configs[stage] || configs.manual;
  }

  function rangeScore(value, [low, high], tolerance) {
    if (value === null || value === undefined || !Number.isFinite(value)) return 60;
    if (value < low) return clamp(100 - ((low - value) / tolerance) * 100, 0, 100);
    if (value > high) return clamp(100 - ((value - high) / tolerance) * 100, 0, 100);
    return 100;
  }

  const POSE_MECHANICS_MODELS = {
    spring: {
      name: "弹簧–质量模型",
      refs: "Blickhan 1989；McMahon & Cheng 1990；Clark & Weyand 2014",
      short: "支撑腿像弹簧一样储能与回弹；膝、踝过度下沉会改变支撑刚度和质心位移。",
    },
    impulse: {
      name: "冲量–动量与力方向模型",
      refs: "Hunter et al. 2005；Morin et al. 2011, 2012",
      short: "水平速度变化取决于地面反力冲量；落地脚相对身体的位置会影响力的方向与制动需求。",
    },
    ground: {
      name: "地面反力约束模型",
      refs: "Weyand et al. 2000, 2010",
      short: "高速跑受支撑期产生的地面反力约束；更短触地与更高的有效支撑能力通常与高速表现相关。",
    },
    front: {
      name: "前侧技术与角动量模型",
      refs: "Mann & Sprague 1980；Hinrichs 1987；郑雪峰等 2022",
      short: "前摆膝领先、折叠回收与摆臂角动量有助于协调双腿节奏；摆动末期髋伸肌群积极伸展（臀鞭打）也是重要驱动来源。",
    },
    hipAnkle: {
      name: "伸髋—踝屈驱动与“臀鞭打”模型",
      refs: "郑雪峰等 2022；Bezodis et al. 2008；Clark et al. 2020",
      short: "短跑推进不只靠伸膝：摆动末期积极伸髋、前支撑髋伸肌群和支撑后期踝跖屈共同产生向前驱动；膝更多承担重心保持与力量传递。",
    },
  };

  const WINTER_PRINCIPLES = {
    relax: {
      title: "放松而高速：下颌松、双手松、肩下沉",
      cue: "保持比赛专注，但不要把脸、下颌、拳头和肩膀绷紧。用 30 m 行进间跑对比“全力硬跑”和约 9/10 用力的放松跑；温特认为真正更快的往往是后者。",
      check: "二维骨架不能直接判断下颌、握拳和主观用力，请结合原视频表情、手型和运动员感受复核。",
      drill: "热身末尾做 3 组 30 m 行进间跑：第 1 组自然跑，第 2 组全力但放松，第 3 组刻意放松下颌与双手；记录计时，不由“感觉有多累”决定强度。",
      source: "Relax and Win（Lesson One；Track and Field）；So You Want to Be a Sprinter（Relaxation；Run Fast—But Relaxed）",
    },
    posture: {
      title: "跑高、整体前倾、落脚有控制",
      cue: "想象耳—肩—髋保持稳定，身体从脚踝整体前倾，臀部不要后坐；前脚掌保持弹性，避免只弯腰或把上身坐进髋部。",
      check: "“跑高”不等于躯干完全直立。温特的 30° 前倾练习是夸张教学，途中跑角度会随加速、最高速和疲劳阶段变化。",
      drill: "2×20 s 墙面支撑跑 + 2×20 m 30° 前倾走/跑到自然跑姿，重点保持髋前送、背平直；再做 3×20 m 跑并把落地点控制在身体下方。",
      source: "So You Want to Be a Sprinter（Form Exercises：Lean、Run Tall；Do’s and Don’ts）",
    },
    arm: {
      title: "摆臂平行跑道，以肩为轴、前摆不抬高重心",
      cue: "前摆手不要高过肚脐附近，后摆手到髋部即可，手半握放松；向前“够”而不是向上抬，帮助步幅与步频而不把身体拉直。",
      check: "侧面二维骨架可看肘屈与前摆高度，但不能可靠判断手臂是否横穿胸前；需要正面或斜前方视频补查。",
      drill: "原地摆臂 2×15 次/侧：肘约 90°、手肘向后驱动、前摆低而平行；随后做 2×20 m Arm Reach，保持慢跑并把前摆手低伸出去。",
      source: "So You Want to Be a Sprinter（Arm Exercise、Arm Reach、Do’s and Don’ts）",
    },
    knee: {
      title: "高膝、前摆与折叠回收",
      cue: "先让前摆膝领先并向上、向前送出，再让脚跟向臀部回收；不要只把脚向前踢。温特的 High Knees 与 Reach 练习正是为建立这两个动作习惯。",
      check: "前摆膝不是越直越好。腾空/摆动阶段需要兼顾膝领先与大小腿折叠，减小前摆转动半径。",
      drill: "2×20 m High Knees（A-skip）+ 2×20 m Reach（B-skip）+ 3×20 m Wicket Runs；每一趟只保留一个提示词：“膝领先”或“脚跟收”。",
      source: "So You Want to Be a Sprinter（High Knees、Reach Exercise；Sustaining Your Top Speed）",
    },
    spring: {
      title: "前脚掌、短触地、向前弹而不是向上跳",
      cue: "保持前脚掌弹性与踝部快速回弹，膝盖不要过度下沉或锁死；想象沿着跑道向前弹，而不是原地向上跳。",
      check: "前脚掌着地在侧面二维画面中容易受鞋、地面线和遮挡影响，不能只凭脚尖坐标判定足底压力。",
      drill: "3×10 次 Bounce/Pogo，再做 2×20 m 轻快弹跑；每次触地尽量短促，随后用 3×20 m 跑复核支撑中期膝角与触地时间。",
      source: "So You Want to Be a Sprinter（Ball of Feet、Bounce Exercise；Common Mistakes）",
    },
    speedEndurance: {
      title: "疲劳时重新“提膝、快摆臂、跑高、保持放松”",
      cue: "温特把最后阶段称为“重新拿回冲刺姿势”：提膝、加快摆臂、回到前脚掌并保持下颌和双手放松，而不是用硬绷和蛮力硬顶。",
      check: "动作是否在疲劳后变形，需要结合速度保持率、触地时间和多步复测判断。",
      drill: "20 m Gather 练习：最后 20 m 心里只说“Faster—Looser”，提高步频同时保持放松；配合 2×30 m 放松保持跑。",
      source: "So You Want to Be a Sprinter（Sustaining Your Top Speed；Gather and Finish；Relaxation）",
    },
    rocket: {
      title: "Rocket Start：低、平、快，把髋送向前",
      cue: "起跑第一步低而快，前摆手长而快，后摆手只到髋；先送髋向前而不是向上，前 7 步保持低而快的腿部回收。",
      check: "视频若未包含起跑器和前几步，就不能评价 Rocket Start；只能把建议作为下一次训练实验。",
      drill: "选一个起跑提示词做 30 m 对比：A“前脚用力蹬”，B“前摆手快速前送”，C“后脚低而快”；每个提示做 2 次计时，保留个人最有效的一个。",
      source: "The Rocket Sprint Start（Gun、Drive Phase、Pickup）；So You Want to Be a Sprinter（Starting Technique）",
    },
    individual: {
      title: "个体差异：用计时实验筛选，不照搬统一姿势",
      cue: "温特明确强调运动员身高、力量、弹性反射和比赛项目不同。先保留基础动作，再通过小规模计时实验决定哪种 cue 适合当前运动员。",
      check: "同一视频里的单帧或单一指标不能决定长期技术风格。",
      drill: "每个实验只改变一个变量，做 2 次 30 m 计时；只有计时与动作都更稳定时才保留该改变。",
      source: "So You Want to Be a Sprinter（Individual Differences；Starting Technique）；The Rocket Sprint Start（Block Spacing）",
    },
  };

  function evaluatePoseFrame(frame, allFrames = []) {
    const angles = frame.angles;
    const ranges = poseReferenceRanges(frame.stage);
    const isAir = ranges.mode === "air";
    const torsoScore = rangeScore(angles.torsoLean, ranges.torso, 20);
    const elbowScore = rangeScore(angles.elbow, ranges.elbow, 38);
    const splitScore = rangeScore(angles.thighSeparation, ranges.split, 42);
    let score;
    if (isAir) {
      const frontKneeScore = rangeScore(angles.otherKnee, ranges.frontKnee, 30);
      const rearKneeScore = rangeScore(angles.knee, ranges.rearKnee, 32);
      const kneeDriveScore = rangeScore(angles.kneeDriveHeight, ranges.kneeDrive, 0.5);
      const heelRecoveryScore = rangeScore(angles.heelRecoveryHeight, ranges.heelRecovery, 0.55);
      score = Math.round(
        clamp(
          torsoScore * ranges.weights.torso +
            frontKneeScore * ranges.weights.frontKnee +
            rearKneeScore * ranges.weights.rearKnee +
            elbowScore * ranges.weights.elbow +
            splitScore * ranges.weights.split +
            kneeDriveScore * ranges.weights.kneeDrive +
            heelRecoveryScore * ranges.weights.heelRecovery,
          25,
          98,
        ),
      );
    } else {
      const kneeScore = rangeScore(angles.knee, ranges.knee, 32);
      const hipScore = rangeScore(angles.hip, ranges.hip, 48);
      const landingScore = rangeScore(angles.landingOffset, ranges.landing, 0.34);
      score = Math.round(
        clamp(
          torsoScore * ranges.weights.torso +
            kneeScore * ranges.weights.knee +
            hipScore * ranges.weights.hip +
            elbowScore * ranges.weights.elbow +
            landingScore * ranges.weights.landing +
            splitScore * ranges.weights.split,
          25,
          98,
        ),
      );
    }

    const gait = computeGaitMetrics();
    const stepEntry =
      frame.stepIndex > 0 ? gait.entries.find((entry) => entry.index === frame.stepIndex) : null;
    const contactContext =
      stepEntry?.contactDuration !== null && stepEntry?.contactDuration !== undefined
        ? `该步触地约 ${formatPreciseSeconds(stepEntry.contactDuration)} s`
        : "";
    const issues = [];
    const addIssue = (severity, title, text, drill, modelKey, winterKey = null) => {
      const model = POSE_MECHANICS_MODELS[modelKey];
      issues.push({
        severity,
        title,
        text,
        drill,
        model: model.name,
        evidence: model.refs,
        rationale: model.short,
        winter: winterKey ? WINTER_PRINCIPLES[winterKey] : null,
        seekTo: frame.time,
        type: "ACTION NOTE",
        icon: "↑",
      });
    };

    if (!isAir) {
      const landingTooFarForward = angles.landingOffset > ranges.landing[1];
      const landingTitle =
        frame.stage === "off"
          ? landingTooFarForward
            ? "离地时支撑脚仍偏前，蹬伸结束不充分"
            : "离地时支撑脚过度拖后，蹬伸方向偏低"
          : landingTooFarForward
            ? `${ranges.label}脚相对膝偏前，优先减少制动需求`
            : `${ranges.label}脚相对膝偏后，前摆送髋不足`;
      if (landingTooFarForward) {
        addIssue(
          (angles.landingOffset - ranges.landing[1]) / 0.3,
          landingTitle,
          `本阶段落地偏移 +${Math.round(angles.landingOffset * 100)}% 躯干长度，训练参考上限为 +${Math.round(ranges.landing[1] * 100)}%。按冲量–动量思路，支撑脚相对膝越靠前，触地初期制动力臂通常越长；本视频没有测力数据，不能直接换算成制动力或冲量。`,
          "下一练：3×20 m A-skip（膝领先、脚在髋下回扒），随后 4×15 m 行进间跑，并逐帧复核当前阶段脚相对膝的位置；组间休息 90 s。",
          "hipAnkle",
          "posture",
        );
      } else if (angles.landingOffset < ranges.landing[0]) {
        addIssue(
          (ranges.landing[0] - angles.landingOffset) / 0.3,
          landingTitle,
          `本阶段落地偏移 ${Math.round(angles.landingOffset * 100)}% 躯干长度，低于训练参考下限 ${Math.round(ranges.landing[0] * 100)}%；髋相对支撑踝前移仅 ${Math.round(angles.hipAheadOfAnkle * 100)}% 躯干长度。按前侧技术和力方向模型，支撑腿可能没有在合适位置建立支撑或完成蹬伸。`,
          "下一练：2×6 次行进间高抬腿 + 3×20 m 跨步跳，要求前摆膝领先、脚掌落向髋部下方；离地帧重点观察髋是否充分伸展到身体后侧。",
          "front",
          "posture",
        );
      }
      if (angles.knee < ranges.knee[0]) {
        addIssue(
          (ranges.knee[0] - angles.knee) / 34,
          `${ranges.label}膝屈曲偏深，支撑刚度与快速回弹不足`,
          `${ranges.label}膝角 ${Math.round(angles.knee)}°，低于该阶段训练参考下限 ${ranges.knee[0]}°${
            contactContext ? `；${contactContext}` : ""
          }。按弹簧–质量模型，支撑期膝部大幅屈曲会增加下肢压缩和质心起伏，可能降低有效支撑刚度。`,
          `下一练：3×10 次双脚 Pogo Hops（前脚掌、短触地、膝不过度下沉），再做 3×8 次/侧单脚弹跳；最后用 3×20 m 跑复核${ranges.label}膝角，并保持触地短促。`,
          "spring",
          "spring",
        );
      } else if (angles.knee > ranges.knee[1]) {
        addIssue(
          (angles.knee - ranges.knee[1]) / 34,
          `${ranges.label}膝偏直，需保留缓冲—回弹空间`,
          `${ranges.label}膝角 ${Math.round(angles.knee)}°，高于该阶段训练参考上限 ${ranges.knee[1]}°${
            contactContext ? `；${contactContext}` : ""
          }。支撑腿过直可能减少弹簧式缓冲空间；仅凭二维视频不能判断关节负荷或损伤风险。`,
          `下一练：2×8 次小幅度落地—快速起跳 + 3×20 m 放松跑，保持膝微屈、脚掌快速离地，不刻意追求越直越好，并复测${ranges.label}膝角。`,
          "spring",
          "spring",
        );
      }
      if (angles.hip < ranges.hip[0]) {
        addIssue(
          (ranges.hip[0] - angles.hip) / 48,
          `${ranges.label}髋折叠偏多，支撑腿伸展不足`,
          `${ranges.label}髋角 ${Math.round(angles.hip)}°，低于训练参考下限 ${ranges.hip[0]}°。支撑髋角偏小意味着大腿相对躯干抬得较高，可能让支撑腿在身体下方的有效蹬伸行程不足。`,
          "下一练：2×20 s 墙面支撑蹬伸 + 3×20 m 后蹬跑，保持躯干稳定，让支撑腿向身体后侧充分伸展；复测同一阶段支撑髋角。",
          "hipAnkle",
          "posture",
        );
      }
    } else {
      const frontKnee = angles.otherKnee;
      const rearKnee = angles.knee;
      if (frontKnee < ranges.frontKnee[0]) {
        addIssue(
          (ranges.frontKnee[0] - frontKnee) / 32,
          `${ranges.label}前摆膝过度折叠，膝关节没有向前打开`,
          `${ranges.label}阶段前摆膝角 ${Math.round(frontKnee)}°，低于训练参考下限 ${ranges.frontKnee[0]}°。前摆腿折叠过紧、膝领先不足，可能让后续落地准备距离变短。`,
          "下一练：2×20 m A-skip + 3×20 m 高抬腿跑，要求脚跟向臀部回收后迅速把膝向前上方送出，复测前摆膝角与前摆膝高度。",
          "front",
          "knee",
        );
      } else if (frontKnee > ranges.frontKnee[1]) {
        addIssue(
          (frontKnee - ranges.frontKnee[1]) / 32,
          `${ranges.label}前摆腿偏直，折叠回收不足`,
          `${ranges.label}阶段前摆膝角 ${Math.round(frontKnee)}°，高于训练参考上限 ${ranges.frontKnee[1]}°。前摆腿没有充分折叠会让转动半径变长，增加把腿摆到前方的难度。`,
          "下一练：3×20 m Wicket Runs（低栏间距） + 2×8 次/侧脚跟回收，强调脚跟向臀部折叠、膝再前送，复测前摆膝角和脚跟回收高度。",
          "front",
          "knee",
        );
      }
      if (rearKnee > ranges.rearKnee[1]) {
        addIssue(
          (rearKnee - ranges.rearKnee[1]) / 34,
          `${ranges.label}后方腿偏直，脚跟回收不充分`,
          `${ranges.label}阶段较低/后方腿膝角 ${Math.round(rearKnee)}°，高于训练参考上限 ${ranges.rearKnee[1]}°；脚跟回收高度为 ${angles.heelRecoveryHeight.toFixed(2)} 倍躯干长度。后腿拖得较直会增加转动半径，并影响下一次前摆节奏。`,
          "下一练：3×15 m 脚跟回收跑（flick runs） + 3×20 m Wicket Runs，重点把脚跟快速收向臀部，再衔接前摆。",
          "front",
          "knee",
        );
      }
      if (angles.kneeDriveHeight < ranges.kneeDrive[0]) {
        addIssue(
          (ranges.kneeDrive[0] - angles.kneeDriveHeight) / 0.5,
          `${ranges.label}前摆膝高度不足`,
          `${ranges.label}阶段前摆膝高度 ${angles.kneeDriveHeight.toFixed(2)} 倍躯干长度，低于训练参考下限 ${ranges.kneeDrive[0].toFixed(2)}。前侧技术强调膝领先；膝高度不足可能伴随髋屈曲或折叠时机问题。`,
          "下一练：2×8 次/侧高抬腿 + 3×20 m A-skip，想象膝盖向髋前上方送出，而不是只把脚往前踢；复测前摆膝高度。",
          "front",
          "knee",
        );
      }
      if (angles.heelRecoveryHeight < ranges.heelRecovery[0]) {
        addIssue(
          (ranges.heelRecovery[0] - angles.heelRecoveryHeight) / 0.55,
          `${ranges.label}脚跟回收偏低`,
          `${ranges.label}阶段脚跟回收高度 ${angles.heelRecoveryHeight.toFixed(2)} 倍躯干长度，低于训练参考下限 ${ranges.heelRecovery[0].toFixed(2)}。脚跟未充分靠近臀部时，前摆转动半径较大。`,
          "下一练：3×15 m 直腿/脚跟回收跑 + 2×10 次俯卧屈膝收腿，先完成折叠回收，再把膝前送。",
          "front",
          "knee",
        );
      }
    }
    if (angles.torsoLean > ranges.torso[1]) {
      addIssue(
        (angles.torsoLean - ranges.torso[1]) / 22,
        "躯干前倾偏大，检查是否由屈髋代偿",
        `躯干相对竖直方向 ${Math.round(angles.torsoLean)}°，超过训练参考上限 ${ranges.torso[1]}°。在冲量–动量与力方向框架下，躯干姿态会影响蹬地力方向和髋伸展空间；若前倾来自弯腰而非整体从踝前倾，可能妨碍后蹬链。`,
        "下一练：3×20 s 墙面支撑跑（耳—肩—髋—踝保持整体前倾线），配合 2×10 死虫；随后 4×15 m 加速跑，把前倾建立在踝与核心控制上，而不是塌腰。",
        "impulse",
        "posture",
      );
    } else if (angles.torsoLean < ranges.torso[0]) {
      addIssue(
        (ranges.torso[0] - angles.torsoLean) / 22,
        "躯干过于直立，加速方向不够统一",
        `躯干前倾仅 ${Math.round(angles.torsoLean)}°，低于当前训练参考区间 ${ranges.torso[0]}–${ranges.torso[1]}°。在冲量–动量框架下，更直立的躯干可能使蹬地力更偏垂直；本视频只能提示方向，不能量化水平/垂直冲量比例。`,
        "下一练：2×20 s 墙面支撑前倾 + 4×15 m 从静止开始的加速跑，想象身体从脚踝整体倒向前方，同时保持髋部伸展。",
        "impulse",
        "posture",
      );
    }
    if (angles.elbow !== null && (angles.elbow < ranges.elbow[0] || angles.elbow > ranges.elbow[1])) {
      const tooBent = angles.elbow < ranges.elbow[0];
      addIssue(
        tooBent ? (ranges.elbow[0] - angles.elbow) / 40 : (angles.elbow - ranges.elbow[1]) / 40,
        tooBent ? "摆臂折叠过紧，摆幅半径偏小" : "摆臂打开过大，摆臂半径偏长",
        `肘屈角约 ${Math.round(angles.elbow)}°，偏离本工具采用的 75–105° 训练参考区间。摆臂的主要作用是平衡双腿角动量并协助垂直支撑节奏（Hinrichs 1987）；75–105° 属于短跑训练经验区间，并非所有运动员必须满足的硬性标准。`,
        tooBent
          ? "下一练：2×15 次/侧弓步画圆式摆臂——肩放松、肘向后使力、手掌向后切，再顺势摆到前上方画椭圆，顶点不要停顿；随后 3×20 m 跑让摆臂带动步频。"
          : "下一练：2×15 次/侧靠墙或弓步画圆式摆臂——手贴近身体两侧画窄椭圆，肘约保持一个直角，向前上方回摆时不要让前臂向外飞；随后 3×20 m 跑。",
        "front",
        "arm",
      );
    }
    if (angles.thighSeparation < ranges.split[0]) {
      addIssue(
        (ranges.split[0] - angles.thighSeparation) / 42,
        "前后腿分离不足，前侧摆动结构不够清楚",
        `两侧大腿夹角 ${Math.round(angles.thighSeparation)}°，低于训练参考下限 ${ranges.split[0]}°；摆动膝高度为 ${angles.kneeDriveHeight.toFixed(2)} 倍躯干长度，脚跟回收高度为 ${angles.heelRecoveryHeight.toFixed(2)} 倍躯干长度。前侧技术模型强调前摆膝领先与折叠回收，分离不足可能限制有效步幅。`,
        "下一练：2×20 m A-skip + 3×20 m 直腿跑/跨步跳，重点不是把脚向前硬伸，而是让前摆膝达到髋前、脚跟向臀部折叠回收；最后做 3×20 m 跑对比前后腿分离角。",
        "front",
        "knee",
      );
    }

    issues.sort((a, b) => b.severity - a.severity);
    const keyMetricText = isAir
      ? `前摆膝 ${Math.round(angles.otherKnee)}°、后折膝 ${Math.round(angles.knee)}°、大腿分离 ${Math.round(angles.thighSeparation)}°、前摆膝高度 ${angles.kneeDriveHeight.toFixed(2)}×、脚跟回收高度 ${angles.heelRecoveryHeight.toFixed(2)}×`
      : `落地偏移 ${(angles.landingOffset * 100).toFixed(0)}%、${ranges.label}膝 ${Math.round(angles.knee)}°、${ranges.label}髋 ${Math.round(angles.hip)}°、大腿分离 ${Math.round(angles.thighSeparation)}°`;
    const stageModelText = isAir
      ? "前侧技术模型 + 角动量模型 + 摆动腿折叠回收检查"
      : frame.stage === "off"
        ? "冲量–动量模型 + 弹簧–质量模型"
        : "弹簧–质量模型 + 冲量–动量与力方向模型";
    if (!issues.length) {
      issues.push({
        severity: 0,
        title: `${ranges.label}阶段动作结构较均衡`,
        text: `${keyMetricText}，主要指标均落在“${ranges.label}”专属训练参考区间。`,
        drill: "下一练保持相同技术节奏；用同一机位、同一帧率再拍一组，对比同一步态阶段的关节角是否稳定复现。",
        model: "综合运动生物力学检查",
        evidence: stageModelText,
        rationale: `本阶段使用“${ranges.label}”专属指标和权重，不再与其他阶段共用同一套阈值。`,
        winter: WINTER_PRINCIPLES.posture,
        seekTo: frame.time,
        type: "STRENGTH",
        icon: "↗",
      });
    }

    const strengths = [];
    if (!isAir && angles.knee >= ranges.knee[0] && angles.knee <= ranges.knee[1]) {
      strengths.push({
        severity: -1,
        title: `${ranges.label}支撑腿角度处于专属参考区间`,
        text: `${ranges.label}膝 ${Math.round(angles.knee)}°、${ranges.label}髋 ${Math.round(angles.hip)}°、落地偏移 ${(angles.landingOffset * 100).toFixed(0)}%${contactContext ? `；${contactContext}` : ""}。按弹簧–质量与力方向模型，该阶段支撑腿保留了合理压缩—回弹与伸展空间。`,
        drill: "保留这一帧作为同组其他步的对照；继续用触地时间验证技术是否在后续步中保持。",
        model: `${ranges.label}关键帧 · 支撑腿模型`,
        evidence: `${POSE_MECHANICS_MODELS.spring.refs}；${POSE_MECHANICS_MODELS.impulse.refs}`,
        rationale: `不同支撑阶段的任务不同：${ranges.label}采用独立参考区间，不能把触地、支撑中期和离地混用同一阈值。`,
        winter: WINTER_PRINCIPLES.spring,
        seekTo: frame.time,
        type: "STRENGTH",
        icon: "↗",
      });
    }
    if (
      isAir &&
      angles.otherKnee >= ranges.frontKnee[0] &&
      angles.otherKnee <= ranges.frontKnee[1] &&
      angles.knee >= ranges.rearKnee[0] &&
      angles.knee <= ranges.rearKnee[1]
    ) {
      strengths.push({
        severity: -1,
        title: `${ranges.label}阶段前后腿折叠组合较合理`,
        text: `前摆膝 ${Math.round(angles.otherKnee)}°、后方腿膝 ${Math.round(angles.knee)}°、前摆膝高度 ${angles.kneeDriveHeight.toFixed(2)}× 躯干、脚跟回收高度 ${angles.heelRecoveryHeight.toFixed(2)}× 躯干，均落在腾空/摆动阶段专属训练参考区间。`,
        drill: "保留当前折叠—前摆节奏，并对比下一步同一阶段的两腿角度是否稳定复现。",
        model: POSE_MECHANICS_MODELS.front.name,
        evidence: POSE_MECHANICS_MODELS.front.refs,
        rationale: POSE_MECHANICS_MODELS.front.short,
        winter: WINTER_PRINCIPLES.knee,
        seekTo: frame.time,
        type: "STRENGTH",
        icon: "↗",
      });
    }
    if (angles.elbow !== null && angles.elbow >= ranges.elbow[0] && angles.elbow <= ranges.elbow[1]) {
      strengths.push({
        severity: -1,
        title: "摆臂角度处于训练参考区间",
        text: `肘屈角约 ${Math.round(angles.elbow)}°，接近约 90° 的短跑摆臂训练姿势；两侧肘角差异${
          angles.armAsymmetry !== null ? `约 ${Math.round(angles.armAsymmetry)}°` : "因局部遮挡未完整计算"
        }。`,
        drill: "继续保持肩部放松；把摆臂想成身体两侧画小椭圆：肘向后使力、手向前回摆，前后顶点都不要停顿，并与对侧腿同步。",
        model: POSE_MECHANICS_MODELS.front.name,
        evidence: POSE_MECHANICS_MODELS.front.refs,
        rationale: "摆臂可平衡下肢角动量并帮助维持步频节奏；75–105° 为本工具训练参考范围。",
        winter: WINTER_PRINCIPLES.arm,
        seekTo: frame.time,
        type: "STRENGTH",
        icon: "≈",
      });
    }
    const nextSameStage = allFrames.find(
      (candidate) =>
        candidate.id !== frame.id &&
        candidate.stage === frame.stage &&
        candidate.time > frame.time &&
        candidate.stepIndex !== frame.stepIndex,
    );
    if (nextSameStage && issues.length < 3) {
      strengths.push({
        severity: -2,
        title: "对比下一步相同阶段，检查动作复现性",
        text: `第 ${frame.stepIndex} 步与第 ${nextSameStage.stepIndex} 步都包含“${frame.shortLabel}”关键帧。单帧只能描述这一瞬间，下一步同阶段角度才能判断动作是否稳定出现。`,
        drill: "优先比较同一侧支撑腿、相同阶段和相近跑速的两帧；若角度差异大，再回看落地位置或标注帧是否一致。",
        model: "重复测量与动作复现检查",
        evidence: POSE_MECHANICS_MODELS.ground.refs,
        rationale: "比赛或训练表现受支撑期地面反力约束，单帧姿态需要结合多步重复性和触地时间一起解释。",
        winter: WINTER_PRINCIPLES.individual,
        seekTo: nextSameStage.time,
        type: "COMPARE",
        icon: "≈",
      });
    }
    if (issues.length < 3) {
      strengths.push({
        severity: -3,
        title: "下一次训练如何复测",
        text: `本次“${ranges.label}”帧：${keyMetricText}；躯干前倾 ${Math.round(angles.torsoLean)}°、肘屈 ${
          angles.elbow !== null ? `${Math.round(angles.elbow)}°` : "--"
        }。`,
        drill: issues[0]?.drill || "下一次训练保持相同动作；用同一机位、帧率和焦段复拍，并对比同一步态阶段。",
        model: issues[0]?.model || "训练迁移",
        evidence: issues[0]?.evidence || "同一口径复测",
        rationale: issues[0]?.rationale || "用相同拍摄和标注口径复测，减少视角差异带来的误差。",
        winter: issues[0]?.winter || WINTER_PRINCIPLES.relax,
        seekTo: frame.time,
        type: "NEXT SET",
        icon: "→",
      });
    }

    const guidance = [...issues, ...strengths].slice(0, 3);
    const headline = isAir
      ? `躯干 ${Math.round(angles.torsoLean)}° · 前摆膝 ${Math.round(angles.otherKnee)}°`
      : `躯干 ${Math.round(angles.torsoLean)}° · ${ranges.label}膝 ${Math.round(angles.knee)}°`;
    const description = isAir
      ? `${frame.label}：前摆膝 ${Math.round(angles.otherKnee)}°、后方腿膝 ${Math.round(angles.knee)}°、前摆膝高度 ${angles.kneeDriveHeight.toFixed(2)}× 躯干、脚跟回收高度 ${angles.heelRecoveryHeight.toFixed(2)}× 躯干${
          angles.elbow !== null ? `；肘屈 ${Math.round(angles.elbow)}°` : ""
        }。`
      : `${frame.label}：${ranges.label}髋 ${Math.round(angles.hip)}°，${
          angles.elbow !== null ? `肘屈 ${Math.round(angles.elbow)}°，` : ""
        }落地脚相对膝 ${angles.landingOffset >= 0 ? "偏前" : "偏后"} ${Math.abs(Math.round(angles.landingOffset * 100))}% 躯干长度${
          contactContext ? `；${contactContext}` : ""
        }。`;
    return {
      score,
      headline,
      description,
      guidance,
    };
  }

  let poseFrameSeq = 0;

  function buildPoseFrame({
    time,
    label,
    shortLabel,
    stage,
    stepIndex,
    landmarks,
    imageWidth,
    imageHeight,
    source,
    cropLabel = "full",
  }) {
    const angles = computePoseAngles(landmarks, imageWidth, imageHeight, stage);
    if (!angles) return null;
    return {
      id: `pose-${++poseFrameSeq}`,
      time,
      label,
      shortLabel,
      stage,
      stepIndex,
      landmarks,
      imageWidth,
      imageHeight,
      source,
      cropLabel,
      angles,
      createdAt: Date.now(),
    };
  }

  function createDemoPoseLandmarks(stage, time) {
    const a = state.analysis;
    const landmarks = Array.from({ length: 33 }, () => ({ x: 0.5, y: 0.5, z: 0, visibility: 0 }));
    const progress = clamp(interpolateSample(a.curve, time, "pos") / a.distance, 0, 1);
    const aspect = 16 / 9;
    const runnerX = lerp(0.12, 0.88, progress);
    const groundY = 0.795 - runnerX * 0.02;
    const hipX = runnerX - 4 * (groundY / 330);
    const hipY = groundY - 67 * (groundY / 330);
    const lean = stage === "contact" ? 0.17 : stage === "support" ? 0.12 : 0.15;
    const setPoint = (index, dx, dy, visibility = 0.96) => {
      landmarks[index] = {
        x: clamp(hipX + dx / aspect, 0, 1),
        y: clamp(hipY + dy, 0, 1),
        z: 0,
        visibility,
      };
    };
    const torsoLengthY = 0.135;
    const shoulderDx = Math.sin(lean) * torsoLengthY;
    const shoulderDy = -Math.cos(lean) * torsoLengthY;

    // 躯干与头部
    setPoint(23, 0, 0);
    setPoint(24, 0.012, 0);
    setPoint(11, shoulderDx, shoulderDy);
    setPoint(12, shoulderDx + 0.012, shoulderDy + 0.003);
    setPoint(0, shoulderDx + 0.034, shoulderDy - 0.056);
    setPoint(2, shoulderDx + 0.027, shoulderDy - 0.058);
    setPoint(5, shoulderDx + 0.041, shoulderDy - 0.056);
    setPoint(7, shoulderDx + 0.02, shoulderDy - 0.054);
    setPoint(8, shoulderDx + 0.043, shoulderDy - 0.052);

    let left, right;
    if (stage === "contact") {
      left = { knee: [0.047, 0.07], ankle: [0.075, 0.157], heel: [0.057, 0.169], foot: [0.107, 0.168] };
      right = { knee: [-0.034, 0.062], ankle: [-0.073, 0.108], heel: [-0.089, 0.118], foot: [-0.045, 0.125] };
    } else if (stage === "support") {
      left = { knee: [0.025, 0.073], ankle: [0.012, 0.156], heel: [-0.008, 0.169], foot: [0.041, 0.168] };
      right = { knee: [0.075, 0.018], ankle: [0.047, 0.088], heel: [0.029, 0.097], foot: [0.076, 0.1] };
    } else if (stage === "off") {
      left = { knee: [-0.045, 0.074], ankle: [-0.089, 0.151], heel: [-0.106, 0.163], foot: [-0.056, 0.16] };
      right = { knee: [0.075, 0.022], ankle: [0.064, 0.091], heel: [0.047, 0.1], foot: [0.094, 0.097] };
    } else if (stage === "flight") {
      left = { knee: [-0.02, 0.02], ankle: [-0.055, 0.005], heel: [-0.073, 0.01], foot: [-0.03, 0.015] };
      right = { knee: [0.06, -0.035], ankle: [0.08, 0.02], heel: [0.06, 0.022], foot: [0.105, 0.025] };
    } else {
      left = { knee: [-0.022, 0.012], ankle: [-0.057, -0.002], heel: [-0.075, 0.003], foot: [-0.032, 0.008] };
      right = { knee: [0.062, -0.046], ankle: [0.079, 0.011], heel: [0.061, 0.015], foot: [0.104, 0.019] };
    }
    const setLeg = (side, pose) => {
      const base = side === "left" ? 23 : 24;
      const indices = side === "left" ? { knee: 25, ankle: 27, heel: 29, foot: 31 } : { knee: 26, ankle: 28, heel: 30, foot: 32 };
      setPoint(indices.knee, pose.knee[0], pose.knee[1], 0.95);
      setPoint(indices.ankle, pose.ankle[0], pose.ankle[1], 0.96);
      setPoint(indices.heel, pose.heel[0], pose.heel[1], 0.88);
      setPoint(indices.foot, pose.foot[0], pose.foot[1], 0.93);
      void base;
    };
    setLeg("left", left);
    setLeg("right", right);

    // 前后摆臂，保持约 85–95° 肘屈
    setPoint(13, shoulderDx + 0.028, shoulderDy + 0.062, 0.9);
    setPoint(15, shoulderDx + 0.086, shoulderDy + 0.046, 0.86);
    setPoint(14, shoulderDx - 0.026, shoulderDy + 0.056, 0.9);
    setPoint(16, shoulderDx + 0.015, shoulderDy + 0.034, 0.86);
    return landmarks;
  }

  function createDemoPoseFrames() {
    const a = state.analysis;
    if (!state.gaitEvents.length) state.gaitEvents = createDemoGaitEvents(a.duration);
    const gait = computeGaitMetrics();
    const frames = [];
    gait.completeEntries.slice(0, 3).forEach((entry) => {
      const supportTime = entry.contactStart + entry.contactDuration * 0.45;
      const specs = [
        { stage: "contact", time: entry.contactStart, shortLabel: "触地" },
        { stage: "support", time: supportTime, shortLabel: "支撑中期" },
        { stage: "off", time: entry.offTime, shortLabel: "离地" },
        { stage: "flight", time: entry.offTime + entry.flightDuration * 0.38, shortLabel: "腾空" },
        { stage: "swing", time: entry.offTime + entry.flightDuration * 0.8, shortLabel: "摆动" },
      ];
      specs.forEach((spec) => {
        const frame = buildPoseFrame({
          time: spec.time,
          label: `第 ${entry.index} 步：${spec.shortLabel}`,
          shortLabel: spec.shortLabel,
          stage: spec.stage,
          stepIndex: entry.index,
          landmarks: createDemoPoseLandmarks(spec.stage, spec.time),
          imageWidth: 1920,
          imageHeight: 1080,
          source: "demo",
        });
        if (frame) frames.push(frame);
      });
    });
    return frames;
  }

  function poseKeyframeSpecs() {
    const gait = computeGaitMetrics();
    const specs = [];
    gait.completeEntries.slice(0, 4).forEach((entry) => {
      specs.push({
        time: entry.contactStart,
        label: `第 ${entry.index} 步：触地`,
        shortLabel: "触地",
        stage: "contact",
        stepIndex: entry.index,
      });
      specs.push({
        time: entry.contactStart + entry.contactDuration * 0.45,
        label: `第 ${entry.index} 步：支撑中期`,
        shortLabel: "支撑",
        stage: "support",
        stepIndex: entry.index,
      });
      specs.push({
        time: entry.offTime,
        label: `第 ${entry.index} 步：离地`,
        shortLabel: "离地",
        stage: "off",
        stepIndex: entry.index,
      });
      specs.push({
        time: entry.offTime + entry.flightDuration * 0.38,
        label: `第 ${entry.index} 步：腾空`,
        shortLabel: "腾空",
        stage: "flight",
        stepIndex: entry.index,
      });
      specs.push({
        time: entry.offTime + entry.flightDuration * 0.8,
        label: `第 ${entry.index} 步：摆动`,
        shortLabel: "摆动",
        stage: "swing",
        stepIndex: entry.index,
      });
    });
    return specs;
  }

  function getVisiblePoseCrop() {
    if (state.videoZoom <= 1.02 || !state.analysis) return null;
    const canvasRect = els.overlayCanvas.getBoundingClientRect();
    if (!canvasRect.width || !canvasRect.height) return null;
    const videoRatio = (state.analysis.width || 16) / Math.max(1, state.analysis.height || 9);
    const boxRatio = canvasRect.width / canvasRect.height;
    let base;
    if (videoRatio > boxRatio) {
      const height = canvasRect.width / videoRatio;
      base = { x: 0, y: (canvasRect.height - height) * 0.5, width: canvasRect.width, height };
    } else {
      const width = canvasRect.height * videoRatio;
      base = { x: (canvasRect.width - width) * 0.5, y: 0, width, height: canvasRect.height };
    }
    const zoom = state.videoZoom;
    const worldLeft = -state.videoPanX / zoom;
    const worldRight = (canvasRect.width - state.videoPanX) / zoom;
    const worldTop = -state.videoPanY / zoom;
    const worldBottom = (canvasRect.height - state.videoPanY) / zoom;
    const x0 = clamp((worldLeft - base.x) / base.width, 0, 1);
    const x1 = clamp((worldRight - base.x) / base.width, 0, 1);
    const y0 = clamp((worldTop - base.y) / base.height, 0, 1);
    const y1 = clamp((worldBottom - base.y) / base.height, 0, 1);
    if (x1 - x0 < 0.12 || y1 - y0 < 0.12 || (x1 - x0 > 0.96 && y1 - y0 > 0.96)) return null;
    return { x: x0, y: y0, width: x1 - x0, height: y1 - y0 };
  }

  function estimatePoseSubjectX(time) {
    const analysis = state.analysis;
    if (!analysis?.samples?.length) return 0.5;
    const canonical = interpolateSample(analysis.samples, time, "fx");
    const actual = analysis.calibration
      ? canonicalToActualX(clamp(canonical, 0, 1), analysis.calibration)
      : canonical;
    return clamp(actual, 0.08, 0.92);
  }

  function estimatePoseSubjectY(time) {
    const analysis = state.analysis;
    if (!analysis?.samples?.length) return 0.55;
    return clamp(interpolateSample(analysis.samples, time, "y"), 0.18, 0.82);
  }

  function getPoseDetectionCrops(width, height, time) {
    const crops = [];
    const pushCrop = (crop, label) => {
      if (!crop || crop.width < 0.12 || crop.height < 0.12) return;
      const normalized = {
        x: clamp(crop.x, 0, 1),
        y: clamp(crop.y, 0, 1),
        width: clamp(crop.width, 0.12, 1),
        height: clamp(crop.height, 0.12, 1),
        label,
      };
      normalized.width = Math.min(normalized.width, 1 - normalized.x);
      normalized.height = Math.min(normalized.height, 1 - normalized.y);
      if (normalized.width < 0.12 || normalized.height < 0.12) return;
      const duplicate = crops.some(
        (item) =>
          Math.abs(item.x - normalized.x) < 0.025 &&
          Math.abs(item.y - normalized.y) < 0.025 &&
          Math.abs(item.width - normalized.width) < 0.025 &&
          Math.abs(item.height - normalized.height) < 0.025,
      );
      if (!duplicate) crops.push(normalized);
    };

    pushCrop(getVisiblePoseCrop(), "viewport");
    if (width >= height) {
      // 横向视频里人物通常只占很小宽度：围绕运动员裁成近方形。
      const subjectX = estimatePoseSubjectX(time);
      const subjectY = estimatePoseSubjectY(time);
      const placeSquare = (centerX, centerY, side, label) => {
        const pixelX = clamp(centerX * width - side * 0.5, 0, width - side);
        const pixelY = clamp(centerY * height - side * 0.5, 0, height - side);
        pushCrop({ x: pixelX / width, y: pixelY / height, width: side / width, height: side / height }, label);
      };
      const tightSide = Math.min(width, height * 0.68);
      const wideSide = Math.min(width, height * 0.92);
      placeSquare(subjectX, subjectY, tightSide, "subject-tight");
      placeSquare(subjectX, 0.5, wideSide, "subject-wide");
      if (Math.abs(subjectX - 0.5) > 0.08) placeSquare(0.5, 0.5, wideSide, "center");
    } else {
      // 竖向视频中人物通常已经较大，轻量裁掉边缘即可。
      pushCrop({ x: 0.08, y: 0.04, width: 0.84, height: 0.92 }, "center");
    }
    return crops;
  }

  function detectPoseInVideoFrame(runtime, video, time, { maxCrops = 4 } = {}) {
    const width = video.videoWidth || 1280;
    const height = video.videoHeight || 720;
    const attempts = [
      { x: 0, y: 0, width: 1, height: 1, label: "full" },
      ...getPoseDetectionCrops(width, height, time).slice(0, Math.max(0, maxCrops)),
    ];
    const keyIndices = [11, 12, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32];
    const criticalIndices = [23, 24, 25, 26, 27, 28];
    const scoreCandidate = (raw) => {
      const confidenceAt = (index) =>
        clamp(Math.min(Number(raw[index]?.visibility ?? 1), Number(raw[index]?.presence ?? 1)), 0, 1);
      const keyMean =
        keyIndices.reduce((sum, index) => sum + confidenceAt(index), 0) / keyIndices.length;
      const criticalMean =
        criticalIndices.reduce((sum, index) => sum + confidenceAt(index), 0) / criticalIndices.length;
      const borderCount = keyIndices.filter((index) => {
        const x = Number(raw[index]?.x);
        const y = Number(raw[index]?.y);
        return !Number.isFinite(x) || !Number.isFinite(y) || x < 0.004 || x > 0.996 || y < 0.004 || y > 0.996;
      }).length;
      return clamp(keyMean * 0.55 + criticalMean * 0.45 - (borderCount / keyIndices.length) * 0.35, 0, 1);
    };
    let best = null;
    for (const crop of attempts) {
      const sx = Math.round(clamp(crop.x, 0, 1) * width);
      const sy = Math.round(clamp(crop.y, 0, 1) * height);
      const sw = Math.max(2, Math.min(width - sx, Math.round(crop.width * width)));
      const sh = Math.max(2, Math.min(height - sy, Math.round(crop.height * height)));
      const scale = Math.min(1, 960 / Math.max(sw, sh));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(2, Math.round(sw * scale));
      canvas.height = Math.max(2, Math.round(sh * scale));
      try {
        canvas.getContext("2d").drawImage(video, sx, sy, sw, sh, 0, 0, canvas.width, canvas.height);
        const result = runtime.landmarker.detect(canvas);
        const raw = result.landmarks?.[0];
        if (!raw || raw.length < 33) continue;
        const quality = scoreCandidate(raw);
        const candidate = {
          landmarks: raw.map((landmark) => ({
            x: clamp((sx + landmark.x * sw) / width, 0, 1),
            y: clamp((sy + landmark.y * sh) / height, 0, 1),
            z: (landmark.z || 0) * (sw / width),
            visibility: clamp(Number(landmark.visibility ?? 1), 0, 1),
            presence: clamp(Number(landmark.presence ?? 1), 0, 1),
            confidence: clamp(
              Math.min(Number(landmark.visibility ?? 1), Number(landmark.presence ?? 1)),
              0,
              1,
            ),
          })),
          imageWidth: width,
          imageHeight: height,
          cropLabel: crop.label,
          detectionQuality: quality,
        };
        if (!best || quality > best.detectionQuality) best = candidate;
        if (quality >= 0.76) return candidate;
      } catch {
        // 当前取景失败时继续尝试下一种裁剪区域。
      }
    }
    return best;
  }

  function extractPoseFromVideoFrame(time, runtime, runId, progress, statusText) {
    return new Promise((resolve, reject) => {
      if (runId !== state.poseRunId) {
        reject(new Error("姿态识别已取消"));
        return;
      }
      pausePlayback();
      const video = els.video;
      const finish = () => {
        video.removeEventListener("seeked", onSeeked);
        window.clearTimeout(timeout);
      };
      const run = async () => {
        finish();
        try {
          await new Promise((done) => window.setTimeout(done, 28));
          if (runId !== state.poseRunId) throw new Error("姿态识别已取消");
          progress(statusText);
          const detection = detectPoseInVideoFrame(runtime, video, time);
          if (!detection) {
            throw new Error("这一帧没有识别到完整人体。系统已自动尝试人物聚焦，请保持侧面全身入镜后再试。");
          }
          resolve(detection);
        } catch (error) {
          reject(error);
        }
      };
      const onSeeked = () => run();
      const timeout = window.setTimeout(run, 1200);
      video.addEventListener("seeked", onSeeked, { once: true });
      try {
        video.currentTime = clamp(time, 0, Math.max(0, state.analysis.duration - 0.001));
      } catch {
        run();
      }
    });
  }

  async function runPoseOperation(kind) {
    const a = state.analysis;
    if (!a || state.analysisMode !== "pose" || state.poseBusy) return;
    pausePlayback();
    if (state.poseFrameTracking) resetLivePoseTracking();
    if (a.isDemo) {
      state.poseFrames = createDemoPoseFrames();
      state.poseSelectedId = state.poseFrames[0]?.id || null;
      if (state.poseFrames[0]) seekTo(state.poseFrames[0].time);
      renderWorkspace();
      showToast("示例模式已生成模拟骨架与关节角度，可切换关键帧查看指导");
      return;
    }

    state.poseRunId += 1;
    const runId = state.poseRunId;
    state.poseBusy = true;
    els.processingOverlay.hidden = false;
    updateProcessing(0.04, "正在准备姿态识别…", "视频帧只在本机识别，不会上传。");
    try {
      const specs =
        kind === "steps"
          ? poseKeyframeSpecs()
          : [
              {
                time: state.currentTime,
                label: `当前帧 ${formatPreciseSeconds(state.currentTime)} s`,
                shortLabel: "当前帧",
                stage: "manual",
                stepIndex: 0,
              },
            ];
      if (!specs.length) {
        throw new Error("还没有完整的触地→离地→下一次触地事件。请先到“移动跟拍步态”标记，再回来提取关键帧。");
      }
      const runtime = await ensurePoseRuntime(runId, (progress, title, text) =>
        updateProcessing(progress, title, text),
      );
      if (runId !== state.poseRunId) return;
      const frames = [];
      for (let index = 0; index < specs.length; index += 1) {
        if (runId !== state.poseRunId) return;
        const spec = specs[index];
        const progressValue = 0.46 + (index / specs.length) * 0.46;
        updateProcessing(
          progressValue,
          "AI 正在识别人体关键点…",
          `${spec.label} · 已完成 ${index}/${specs.length} 帧`,
        );
        const detection = await extractPoseFromVideoFrame(spec.time, runtime, runId, () => {});
        if (runId !== state.poseRunId) return;
        const frame = buildPoseFrame({ ...spec, ...detection, source: "ai" });
        if (frame) frames.push(frame);
      }
      if (!frames.length) throw new Error("没有生成可用的姿态关键帧，请换一个更清晰的侧面全身帧重试。");
      state.poseFrames = frames;
      state.poseSelectedId = frames[0].id;
      seekTo(frames[0].time);
      renderWorkspace();
      showToast(
        kind === "steps"
          ? `已提取 ${frames.length} 个步态姿态关键帧并生成训练建议`
          : "当前帧姿态识别完成，已生成角度与训练建议",
      );
    } catch (error) {
      if (runId === state.poseRunId) {
        showToast(error?.message || "姿态识别失败，请换一个更清晰的关键帧重试。", "error");
      }
    } finally {
      if (runId === state.poseRunId) {
        state.poseBusy = false;
        els.processingOverlay.hidden = true;
        renderWorkspace();
        if (state.poseFrameTracking && state.analysisMode === "pose") {
          scheduleLivePose(state.currentTime, 0);
        }
      }
    }
  }

  function selectedPoseFrame() {
    if (state.analysisMode === "pose" && state.poseFrameTracking) {
      return state.livePoseFrame;
    }
    return state.poseFrames.find((frame) => frame.id === state.poseSelectedId) || state.poseFrames[0] || null;
  }

  function currentPoseStateAt() {
    const frame = selectedPoseFrame();
    if (!frame) return { key: "pose-empty", label: "等待姿态识别", color: "#ffffff" };
    return {
      key: `pose-${frame.id}`,
      label: frame.label,
      color:
        frame.stage === "contact"
          ? "#ff643f"
          : frame.stage === "off"
            ? "#5d8ff4"
            : frame.stage === "flight"
              ? "#6f9cff"
              : frame.stage === "swing"
                ? "#b28cff"
                : "#c9ff4a",
    };
  }

  function inferPoseStageAtTime(time) {
    const gait = computeGaitMetrics();
    const entry = gait.entries.find((item) => {
      const end = item.nextContact ?? item.offTime ?? state.analysis.duration;
      return time >= item.contactStart - 0.005 && time <= end + 0.005;
    });
    if (!entry) return { stage: "manual", label: "当前帧", shortLabel: "当前帧", stepIndex: 0 };
    if (entry.offTime === null) {
      return { stage: "contact", label: `第 ${entry.index} 步 · 触地`, shortLabel: "触地", stepIndex: entry.index };
    }
    if (time <= entry.offTime + 0.0001) {
      const ratio = clamp((time - entry.contactStart) / Math.max(0.001, entry.contactDuration), 0, 1);
      if (ratio <= 0.2) {
        return { stage: "contact", label: `第 ${entry.index} 步 · 触地`, shortLabel: "触地", stepIndex: entry.index };
      }
      if (ratio >= 0.78) {
        return { stage: "off", label: `第 ${entry.index} 步 · 蹬伸离地`, shortLabel: "离地", stepIndex: entry.index };
      }
      return { stage: "support", label: `第 ${entry.index} 步 · 支撑中期`, shortLabel: "支撑", stepIndex: entry.index };
    }
    const flightRatio = clamp(
      (time - entry.offTime) / Math.max(0.001, entry.nextContact - entry.offTime),
      0,
      1,
    );
    return flightRatio < 0.46
      ? { stage: "flight", label: `第 ${entry.index} 步 · 腾空`, shortLabel: "腾空", stepIndex: entry.index }
      : { stage: "swing", label: `第 ${entry.index} 步 · 摆动`, shortLabel: "摆动", stepIndex: entry.index };
  }

  function resetLivePoseTracking() {
    window.clearTimeout(state.livePoseTimer);
    state.livePoseTimer = null;
    state.livePoseRequestId += 1;
    state.poseFrameTracking = false;
    state.livePoseFrame = null;
    state.livePoseRawAngles = null;
    state.livePoseLastTime = null;
    state.livePoseRenderAt = 0;
    state.livePoseWarningShownAt = 0;
    els.poseTrackButton?.classList.remove("is-active");
    els.poseTrackButton?.setAttribute("aria-pressed", "false");
    if (els.poseTrackButtonLabel) els.poseTrackButtonLabel.textContent = "逐帧跟踪：关";
  }

  function smoothLivePoseAngles(angles, previous, time, previousTime) {
    if (
      !previous ||
      previous.stage !== angles.stage ||
      previousTime === null ||
      Math.abs(time - previousTime) > Math.max(0.12, 3 / Math.max(1, state.fps || 30))
    ) {
      return angles;
    }
    const blended = { ...angles };
    [
      "torsoLean",
      "hip",
      "knee",
      "ankle",
      "otherHip",
      "otherKnee",
      "thighSeparation",
      "landingOffset",
      "hipAheadOfAnkle",
      "shinTilt",
      "footAngle",
      "kneeDriveHeight",
      "heelRecoveryHeight",
      "shoulder",
    ].forEach((key) => {
      if (Number.isFinite(angles[key]) && Number.isFinite(previous[key])) {
        const delta = Math.abs(angles[key] - previous[key]);
        const alpha = delta > 16 ? 1 : delta > 6 ? 0.78 : 0.56;
        blended[key] = previous[key] + alpha * (angles[key] - previous[key]);
      }
    });
    if (angles.elbow !== null && previous.elbow !== null) {
      const delta = Math.abs(angles.elbow - previous.elbow);
      const alpha = delta > 16 ? 1 : delta > 6 ? 0.78 : 0.56;
      blended.elbow = previous.elbow + alpha * (angles.elbow - previous.elbow);
    }
    return blended;
  }

  async function runLivePoseAt(requestId, requestedTime) {
    if (
      requestId !== state.livePoseRequestId ||
      !state.poseFrameTracking ||
      state.analysisMode !== "pose" ||
      !state.analysis ||
      state.poseBusy
    ) {
      return;
    }
    let liveOwnsOverlay = false;
    try {
      const stageInfo = inferPoseStageAtTime(state.currentTime);
      if (state.analysis.isDemo) {
        const demoStage = stageInfo.stage === "manual" ? "support" : stageInfo.stage;
        const rawFrame = buildPoseFrame({
          time: state.currentTime,
          label: `实时帧 · ${stageInfo.label}`,
          shortLabel: stageInfo.shortLabel,
          stage: demoStage,
          stepIndex: stageInfo.stepIndex,
          landmarks: createDemoPoseLandmarks(demoStage, state.currentTime),
          imageWidth: 1920,
          imageHeight: 1080,
          source: "live",
        });
        if (!rawFrame) return;
        rawFrame.angles = smoothLivePoseAngles(
          rawFrame.angles,
          state.livePoseRawAngles,
          state.currentTime,
          state.livePoseLastTime,
        );
        state.livePoseFrame = {
          ...rawFrame,
          angles: { ...rawFrame.angles, stage: stageInfo.stage },
        };
        state.livePoseRawAngles = rawFrame.angles;
        state.livePoseLastTime = state.currentTime;
        if (requestId === state.livePoseRequestId && state.poseFrameTracking) renderWorkspace();
        return;
      }

      const existingRuntime = state.poseRuntime?.landmarker ? state.poseRuntime : null;
      if (!existingRuntime) {
        liveOwnsOverlay = true;
        els.processingOverlay.hidden = false;
        updateProcessing(
          0.04,
          "正在准备逐帧姿态跟踪…",
          "首次开启需要加载姿态模型与识别核心，完成后之后切换帧会直接识别。",
        );
      }
      const runtime = existingRuntime
        ? existingRuntime
        : await ensurePoseRuntime(state.poseRunId, (progress, title, text) => updateProcessing(progress, title, text));
      if (liveOwnsOverlay && !state.poseBusy) els.processingOverlay.hidden = true;
      if (requestId !== state.livePoseRequestId || !state.poseFrameTracking) return;
      const video = els.video;
      if (video.readyState < 2 || video.seeking) {
        window.clearTimeout(state.livePoseTimer);
        state.livePoseTimer = window.setTimeout(() => runLivePoseAt(requestId, requestedTime), 45);
        return;
      }
      const detection = detectPoseInVideoFrame(runtime, video, state.currentTime, { maxCrops: 3 });
      const landmarks = detection?.landmarks;
      if (!landmarks || landmarks.length < 33 || requestId !== state.livePoseRequestId) {
        if (requestId === state.livePoseRequestId && state.poseFrameTracking) {
          const staleThreshold = state.playing
            ? Math.max(0.22, 4 / Math.max(1, state.fps || 30))
            : Math.max(0.04, 0.75 / Math.max(1, state.fps || 30));
          if (state.livePoseFrame && Math.abs((state.livePoseFrame.time || 0) - state.currentTime) > staleThreshold) {
            state.livePoseFrame = null;
            state.livePoseRawAngles = null;
            state.livePoseLastTime = null;
            renderWorkspace();
          }
          const now = performance.now();
          if (now - state.livePoseWarningShownAt > 3500) {
            state.livePoseWarningShownAt = now;
            showToast("当前帧没有识别到完整人体；逐帧跟踪保持开启，移动时间轴或让人物全身入镜后会继续识别。", "error");
          }
        }
        return;
      }
      const liveStage = inferPoseStageAtTime(state.currentTime);
      const rawFrame = buildPoseFrame({
        time: state.currentTime,
        label: `实时帧 · ${liveStage.label}`,
        shortLabel: liveStage.shortLabel,
        stage: liveStage.stage,
        stepIndex: liveStage.stepIndex,
        landmarks,
        imageWidth: detection.imageWidth,
        imageHeight: detection.imageHeight,
        source: "live",
        cropLabel: detection.cropLabel,
      });
      if (!rawFrame) return;
      rawFrame.angles = smoothLivePoseAngles(
        rawFrame.angles,
        state.livePoseRawAngles,
        state.currentTime,
        state.livePoseLastTime,
      );
      state.livePoseFrame = rawFrame;
      state.livePoseRawAngles = rawFrame.angles;
      state.livePoseLastTime = state.currentTime;
      if (requestId === state.livePoseRequestId && state.poseFrameTracking && state.analysisMode === "pose") {
        renderWorkspace();
      }
      void requestedTime;
    } catch (error) {
      if (liveOwnsOverlay && !state.poseBusy) els.processingOverlay.hidden = true;
      if (requestId === state.livePoseRequestId && state.poseFrameTracking) {
        resetLivePoseTracking();
        renderWorkspace();
        showToast(error?.message || "逐帧跟踪启动失败，请重试。", "error");
      }
    }
  }

  function scheduleLivePose(time, delay = 55) {
    if (!state.poseFrameTracking || state.analysisMode !== "pose" || !state.analysis || state.poseBusy) return;
    window.clearTimeout(state.livePoseTimer);
    const requestId = ++state.livePoseRequestId;
    state.livePoseTimer = window.setTimeout(() => runLivePoseAt(requestId, time), delay);
  }

  function setPoseFrameTracking(enabled) {
    if (!state.analysis || state.analysisMode !== "pose") return;
    state.poseFrameTracking = enabled;
    window.clearTimeout(state.livePoseTimer);
    state.livePoseRequestId += 1;
    state.livePoseFrame = null;
    state.livePoseRawAngles = null;
    state.livePoseLastTime = null;
    state.livePoseWarningShownAt = 0;
    els.poseTrackButton.classList.toggle("is-active", enabled);
    els.poseTrackButton.setAttribute("aria-pressed", String(enabled));
    els.poseTrackButtonLabel.textContent = enabled ? "逐帧跟踪：开" : "逐帧跟踪：关";
    if (enabled) {
      pausePlayback();
      renderWorkspace();
      scheduleLivePose(state.currentTime, 0);
      showToast("逐帧跟踪已开启：每次步进或跳转都会重新识别当前帧，并轻度平滑角度抖动");
    } else {
      renderWorkspace();
      showToast("逐帧跟踪已关闭，继续显示已提取的关键帧");
    }
  }

  function setAnalysisMode(mode) {
    if (!["speed", "gait", "pose"].includes(mode) || !state.analysis) return;
    if (state.analysisMode === mode) return;
    pausePlayback();
    if (mode !== "pose" && state.poseBusy) {
      state.poseRunId += 1;
      state.poseBusy = false;
      els.processingOverlay.hidden = true;
    }
    if (mode !== "pose" && state.poseFrameTracking) resetLivePoseTracking();
    state.analysisMode = mode;
    state.calibrating = false;
    state.overlayVisible = true;
    if (mode === "gait" && state.analysis.isDemo && !state.gaitEvents.length) {
      state.gaitEvents = createDemoGaitEvents(state.analysis.duration);
    }
    if (mode === "pose") {
      if (state.analysis.isDemo) {
        state.poseFrames = createDemoPoseFrames();
        state.poseSelectedId = state.poseFrames[0]?.id || null;
      } else if (!state.poseFrames.length && !state.poseBusy) {
        window.setTimeout(() => {
          if (
            state.analysisMode === "pose" &&
            state.analysis &&
            !state.poseFrames.length &&
            !state.poseFrameTracking
          ) {
            runPoseOperation(poseKeyframeSpecs().length ? "steps" : "frame");
          }
        }, 60);
      }
    }
    renderWorkspace();
    if ((mode === "pose" || mode === "gait") && (selectedPoseFrame() || state.gaitEvents.length)) {
      const target = selectedPoseFrame() || state.poseFrames[0];
      if (target && mode === "pose") seekTo(target.time);
    }
    showToast(
      mode === "gait"
        ? "已切换到移动跟拍步态模式：利用 C / F 逐帧标记触地与离地"
        : mode === "pose"
          ? "已切换到姿态角度分析：小人物会自动聚焦识别，并显示骨架、关节角与训练建议"
          : "已切换到固定机位测速模式：请用真实距离对齐起终点线",
    );
  }

  /* -----------------------------------------------------------------------
     运动员模型库、历史基准与波动对比
  ----------------------------------------------------------------------- */

  const MODEL_LIBRARY_STORAGE_KEY = "stridelab_athlete_models_v1";

  function createModelId(prefix) {
    return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 8)}`;
  }

  function loadModelLibrary() {
    if (state.modelLibraryLoaded) return;
    state.modelLibraryLoaded = true;
    try {
      const raw = window.localStorage.getItem(MODEL_LIBRARY_STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      if (parsed && Array.isArray(parsed.athletes) && Array.isArray(parsed.records)) {
        state.modelLibrary = {
          athletes: parsed.athletes.filter((item) => item && item.id && item.name),
          records: parsed.records.filter((item) => item && item.id && item.athleteId && item.snapshot),
        };
        state.modelStorageAvailable = true;
      }
    } catch {
      state.modelStorageAvailable = false;
    }
  }

  function persistModelLibrary() {
    try {
      window.localStorage.setItem(MODEL_LIBRARY_STORAGE_KEY, JSON.stringify(state.modelLibrary));
      state.modelStorageAvailable = true;
      return true;
    } catch {
      state.modelStorageAvailable = false;
      return false;
    }
  }

  function getSelectedModelAthlete() {
    return state.modelLibrary.athletes.find((athlete) => athlete.id === state.selectedModelAthleteId) || null;
  }

  function getAthleteModelRecords(athleteId, ascending = true) {
    const records = state.modelLibrary.records
      .filter((record) => record.athleteId === athleteId)
      .sort((a, b) => new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime());
    return ascending ? records : records.reverse();
  }

  function averageDefined(values) {
    const valid = values.filter((value) => value !== null && value !== undefined && Number.isFinite(value));
    return valid.length ? valid.reduce((sum, value) => sum + value, 0) / valid.length : null;
  }

  function buildCurrentModelSnapshot() {
    const a = state.analysis;
    if (!a) return null;
    const snapshot = {
      version: 1,
      capturedAt: new Date().toISOString(),
      modeAtCapture: state.analysisMode,
      fileName: a.isDemo ? "示例" : a.fileName || "本地视频",
      duration: a.duration,
      fps: state.fps,
      width: a.width || 1920,
      height: a.height || 1080,
      distance: a.distance,
    };

    if (!a.isDemo) {
      const speedReliable = a.completed && !a.speedLooksUnphysical && a.confidenceLevel !== "low";
      snapshot.speed = {
        reliable: speedReliable,
        score: a.score,
        averageSpeed: a.averageSpeed,
        peakSpeed: a.peak.speed,
        peakTime: a.peak.t,
        maxAccel: a.maxAccel.value,
        cadence: a.cadence,
        retention: a.retention * 100,
        activeDuration: a.activeDuration,
        distance: a.distance,
      };
    }

    const gait = computeGaitMetrics();
    if (gait.events.length) {
      snapshot.gait = {
        eventCount: gait.events.length,
        completeCount: gait.completeCount,
        averageContact: gait.averageContact,
        averageFlight: gait.averageFlight,
        duty: gait.duty !== null ? gait.duty * 100 : null,
        flightRatio: gait.flightRatio !== null ? gait.flightRatio * 100 : null,
        ratio: gait.ratio,
        cadence: gait.cadence,
        events: gait.events.map((event) => ({ type: event.type, t: Number(event.t.toFixed(4)) })),
      };
    }

    if (state.poseFrames.length) {
      const frames = state.poseFrames;
      const evaluations = frames.map((frame) => evaluatePoseFrame(frame, frames));
      const groundFrames = frames.filter((frame) => poseReferenceRanges(frame.stage).mode !== "air");
      const stageMap = {};
      frames.forEach((frame) => {
        if (!stageMap[frame.stage]) stageMap[frame.stage] = [];
        stageMap[frame.stage].push(frame);
      });
      const stageScores = {};
      Object.entries(stageMap).forEach(([stage, stageFrames]) => {
        stageScores[stage] = averageDefined(
          stageFrames.map((frame) => evaluatePoseFrame(frame, frames).score),
        );
      });
      snapshot.pose = {
        frameCount: frames.length,
        stepCount: new Set(frames.map((frame) => frame.stepIndex).filter((step) => step > 0)).size,
        poseScore: averageDefined(evaluations.map((item) => item.score)),
        torsoLean: averageDefined(frames.map((frame) => frame.angles.torsoLean)),
        knee: averageDefined(groundFrames.map((frame) => frame.angles.knee)),
        hip: averageDefined(groundFrames.map((frame) => frame.angles.hip)),
        elbow: averageDefined(frames.map((frame) => frame.angles.elbow)),
        thighSeparation: averageDefined(frames.map((frame) => frame.angles.thighSeparation)),
        landingOffset: (() => {
          const value = averageDefined(groundFrames.map((frame) => frame.angles.landingOffset));
          return value !== null ? value * 100 : null;
        })(),
        kneeDriveHeight: averageDefined(frames.map((frame) => frame.angles.kneeDriveHeight)),
        heelRecoveryHeight: averageDefined(frames.map((frame) => frame.angles.heelRecoveryHeight)),
        stageScores,
      };
      const stepLengths = computePoseStepLengths();
      const meters = stepLengths.steps.map((step) => step.meters).filter((value) => value !== null);
      if (meters.length) {
        snapshot.stepLength = averageDefined(meters);
        snapshot.stepLengthSource = stepLengths.scale.source;
      }
    }
    return snapshot;
  }

  function getModelMetricDefinitions(domain) {
    if (domain === "speed") {
      return [
        { key: "score", label: "速度模式结构分", unit: "", digits: 0, better: "higher" },
        { key: "averageSpeed", label: "平均速度", unit: "m/s", digits: 2, better: "higher" },
        { key: "peakSpeed", label: "峰值速度", unit: "m/s", digits: 2, better: "higher" },
        { key: "maxAccel", label: "最大加速度", unit: "m/s²", digits: 2, better: "higher" },
        { key: "retention", label: "末段速度保持率", unit: "%", digits: 1, better: "higher" },
        { key: "cadence", label: "步频估算", unit: "步/秒", digits: 2, better: "neutral" },
      ];
    }
    if (domain === "gait") {
      return [
        { key: "averageContact", label: "平均触地时间", unit: "s", digits: 3, better: "neutral" },
        { key: "averageFlight", label: "平均腾空时间", unit: "s", digits: 3, better: "neutral" },
        { key: "duty", label: "触地占比", unit: "%", digits: 0, better: "neutral" },
        { key: "ratio", label: "触空比", unit: ": 1", digits: 2, better: "neutral" },
        { key: "cadence", label: "步频核验", unit: "步/秒", digits: 2, better: "neutral" },
        { key: "completeCount", label: "完整步数", unit: "步", digits: 0, better: "higher" },
      ];
    }
    return [
      { key: "poseScore", label: "姿态结构分", unit: "", digits: 0, better: "higher" },
      { key: "torsoLean", label: "平均躯干前倾", unit: "°", digits: 1, better: "neutral" },
      { key: "knee", label: "地面阶段膝角", unit: "°", digits: 1, better: "neutral" },
      { key: "hip", label: "地面阶段髋角", unit: "°", digits: 1, better: "neutral" },
      { key: "elbow", label: "平均肘屈角", unit: "°", digits: 1, better: "neutral" },
      { key: "thighSeparation", label: "平均大腿分离", unit: "°", digits: 1, better: "higher" },
      { key: "landingOffset", label: "平均落地偏移", unit: "%", digits: 0, better: "neutral" },
      { key: "kneeDriveHeight", label: "前摆膝高度", unit: "×躯干", digits: 2, better: "higher" },
      { key: "stepLength", label: "平均自动步长", unit: "m", digits: 3, better: "neutral" },
    ];
  }

  function getModelMetricValue(snapshot, domain, key) {
    if (!snapshot) return null;
    if (domain === "pose" && key === "stepLength") return snapshot.stepLength ?? null;
    const value = snapshot[domain]?.[key];
    return value !== null && value !== undefined && Number.isFinite(value) ? value : null;
  }

  function modelDomainAvailable(snapshot, domain) {
    if (!snapshot) return false;
    if (domain === "speed") return Boolean(snapshot.speed?.reliable);
    if (domain === "gait") return Boolean(snapshot.gait && snapshot.gait.eventCount > 0);
    return Boolean(snapshot.pose && snapshot.pose.frameCount > 0);
  }

  function chooseComparisonDomain(currentSnapshot, historyRecords) {
    const order = [state.analysisMode, "speed", "gait", "pose"].filter(
      (domain, index, list) => ["speed", "gait", "pose"].includes(domain) && list.indexOf(domain) === index,
    );
    for (const domain of order) {
      if (!modelDomainAvailable(currentSnapshot, domain)) continue;
      if (historyRecords.some((record) => modelDomainAvailable(record.snapshot, domain))) return domain;
    }
    return order.find((domain) => modelDomainAvailable(currentSnapshot, domain)) || null;
  }

  function formatModelMetric(value, definition) {
    if (value === null || value === undefined || !Number.isFinite(value)) return "--";
    const number = Number(value).toFixed(definition.digits);
    if (!definition.unit) return number;
    if (definition.unit === "%") return `${number}%`;
    if (definition.unit === "°") return `${number}°`;
    if (definition.unit === ": 1") return `${number} : 1`;
    return `${number} ${definition.unit}`;
  }

  function calculateSeriesStats(values) {
    const valid = values.filter((value) => value !== null && value !== undefined && Number.isFinite(value));
    if (!valid.length) return null;
    const mean = valid.reduce((sum, value) => sum + value, 0) / valid.length;
    const variance = valid.reduce((sum, value) => sum + (value - mean) ** 2, 0) / valid.length;
    return {
      count: valid.length,
      mean,
      sd: Math.sqrt(Math.max(0, variance)),
      min: Math.min(...valid),
      max: Math.max(...valid),
    };
  }

  function saveCurrentToModelLibrary() {
    loadModelLibrary();
    const athlete = getSelectedModelAthlete();
    if (state.analysis?.isDemo) {
      showToast("示例数据仅用于演示，不会保存为真实运动员模型。", "error");
      return;
    }
    if (!athlete) {
      state.showNewAthleteForm = true;
      renderModelHub();
      showToast("请先新建一个运动员或组别，再保存当前跑动模型。", "error");
      return;
    }
    const snapshot = buildCurrentModelSnapshot();
    if (!snapshot) return;
    const existing = getAthleteModelRecords(athlete.id);
    const previousLatest = existing[existing.length - 1] || null;
    const note = state.modelRecordNoteDraft.trim();
    const record = {
      id: createModelId("record"),
      athleteId: athlete.id,
      createdAt: new Date().toISOString(),
      note: note || `${snapshot.fileName} · ${state.analysisMode}模式`,
      snapshot,
    };
    state.modelLibrary.records.push(record);
    state.currentModelRecordId = record.id;
    state.compareBaselineId = previousLatest?.id || null;
    state.compareHistory = Boolean(previousLatest);
    state.modelRecordNoteDraft = "";
    const saved = persistModelLibrary();
    renderModelHub();
    showToast(
      previousLatest
        ? `已保存到“${athlete.name}”模型库，并自动与上一次记录对比${saved ? "" : "（本地持久化不可用，请导出备份）"}`
        : `已保存到“${athlete.name}”模型库；再保存下一次跑动后即可生成对比和波动`,
    );
  }

  function deleteModelRecord(recordId) {
    const record = state.modelLibrary.records.find((item) => item.id === recordId);
    if (!record) return;
    state.modelLibrary.records = state.modelLibrary.records.filter((item) => item.id !== recordId);
    if (state.compareBaselineId === recordId) state.compareBaselineId = null;
    if (state.currentModelRecordId === recordId) state.currentModelRecordId = null;
    persistModelLibrary();
    renderModelHub();
    showToast("已删除一条历史模型记录");
  }

  function renderModelTrendChart(historyRecords, currentSnapshot, definition, domain, baselineId) {
    const points = [
      ...historyRecords.map((record) => ({
        label: new Date(record.createdAt).toLocaleDateString("zh-CN", { month: "2-digit", day: "2-digit" }),
        value: getModelMetricValue(record.snapshot, domain, definition.key),
        kind: record.id === baselineId ? "baseline" : "history",
        title: record.note,
      })),
      {
        label: "当前",
        value: getModelMetricValue(currentSnapshot, domain, definition.key),
        kind: "current",
        title: "当前视频",
      },
    ].filter((point) => point.value !== null);
    if (points.length < 2) {
      return `<div class="history-empty">至少需要两条有效数据，才能绘制“${definition.label}”趋势。</div>`;
    }
    const width = 840;
    const height = 160;
    const margin = { left: 52, right: 28, top: 24, bottom: 28 };
    const innerW = width - margin.left - margin.right;
    const innerH = height - margin.top - margin.bottom;
    const values = points.map((point) => point.value);
    let min = Math.min(...values);
    let max = Math.max(...values);
    if (Math.abs(max - min) < 0.0001) {
      min -= Math.abs(min) * 0.05 || 1;
      max += Math.abs(max) * 0.05 || 1;
    } else {
      const pad = (max - min) * 0.16;
      min -= pad;
      max += pad;
    }
    const xOf = (index) => margin.left + (points.length === 1 ? innerW / 2 : (index / (points.length - 1)) * innerW);
    const yOf = (value) => margin.top + (1 - (value - min) / (max - min)) * innerH;
    const path = points.map((point, index) => `${index ? "L" : "M"}${xOf(index).toFixed(1)} ${yOf(point.value).toFixed(1)}`).join(" ");
    const grid = [0, 0.5, 1]
      .map((ratio) => {
        const y = margin.top + ratio * innerH;
        const value = max - ratio * (max - min);
        return `<line x1="${margin.left}" x2="${width - margin.right}" y1="${y}" y2="${y}" stroke="rgba(19,24,17,.09)" stroke-dasharray="3 5"/><text x="${margin.left - 8}" y="${y + 3}" text-anchor="end" fill="#8b9088" font-size="9">${value.toFixed(definition.digits)}</text>`;
      })
      .join("");
    const dots = points
      .map((point, index) => {
        const x = xOf(index);
        const y = yOf(point.value);
        const fill = point.kind === "current" ? "#c9ff4a" : point.kind === "baseline" ? "#5d8ff4" : "#131811";
        const radius = point.kind === "current" ? 6 : point.kind === "baseline" ? 5.5 : 4;
        return `<circle cx="${x}" cy="${y}" r="${radius}" fill="${fill}" stroke="#fff" stroke-width="2.5"><title>${point.title}: ${formatModelMetric(point.value, definition)}</title></circle>
          <text x="${x}" y="${y - 11}" text-anchor="middle" fill="${point.kind === "current" ? "#537b1d" : "#4f574e"}" font-size="9" font-weight="700">${formatModelMetric(point.value, definition)}</text>
          <text x="${x}" y="${height - 8}" text-anchor="middle" fill="${point.kind === "current" ? "#315eb8" : "#858b82"}" font-size="9" font-weight="${point.kind === "current" ? "800" : "600"}">${point.label}</text>`;
      })
      .join("");
    return `<svg viewBox="0 0 ${width} ${height}" role="img" aria-label="${definition.label}历史趋势">${grid}<path d="${path}" fill="none" stroke="#131811" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/>${dots}</svg>`;
  }

  function buildComparisonInsights(domain, rows, statsByKey, currentSnapshot) {
    const definitions = getModelMetricDefinitions(domain);
    const insights = [];
    const primary = rows[0];
    if (primary) {
      const delta = primary.delta;
      const isFlat = Math.abs(delta.value) < 0.0001;
      const direction = delta.value > 0 ? "上升" : "下降";
      insights.push({
        tag: "VS 基准",
        title: isFlat
          ? `${primary.definition.label}与基准持平`
          : `${primary.definition.label}${direction} ${
              delta.percent !== null
                ? `${Math.abs(delta.percent).toFixed(1)}%`
                : formatModelMetric(Math.abs(delta.value), { ...primary.definition, unit: primary.definition.unit })
            }`,
        text: `当前 ${primary.currentText}，基准 ${primary.baselineText}；相对变化 ${delta.text}。${domain === "pose" ? "姿态分与角度是训练参考，不等于竞技水平直接排名。" : "该变化仅代表本次视频与所选历史记录之间的差异。"}`,
        tone: "primary",
      });
    }
    let mostVariable = null;
    rows.forEach((row) => {
      const stats = statsByKey[row.definition.key];
      if (!stats || stats.count < 2 || Math.abs(stats.mean) < 0.0001) return;
      const cv = stats.sd / Math.abs(stats.mean);
      if (!mostVariable || cv > mostVariable.cv) mostVariable = { row, stats, cv };
    });
    if (mostVariable) {
      insights.push({
        tag: "历史波动",
        title: `${mostVariable.row.definition.label}波动最明显`,
        text: `${mostVariable.stats.count} 次历史记录均值 ${formatModelMetric(mostVariable.stats.mean, mostVariable.row.definition)}，标准差 ${formatModelMetric(mostVariable.stats.sd, mostVariable.row.definition)}，范围 ${formatModelMetric(mostVariable.stats.min, mostVariable.row.definition)}–${formatModelMetric(mostVariable.stats.max, mostVariable.row.definition)}。`,
      });
    } else {
      insights.push({
        tag: "历史波动",
        title: "还需要至少两次历史记录",
        text: "当前只有一条可用于该指标的历史记录；再保存下一次跑动后，页面会计算均值、标准差和波动范围。",
      });
    }
    const scoreRow =
      rows.find((row) => ["score", "poseScore", "completeCount"].includes(row.definition.key)) || rows[0];
    if (scoreRow) {
      const stats = statsByKey[scoreRow.definition.key];
      const currentValue = scoreRow.currentValue;
      if (stats && currentValue !== null) {
        const difference = currentValue - stats.mean;
        insights.push({
          tag: "相对历史均值",
          title:
            Math.abs(difference) < 0.0001
              ? `${scoreRow.definition.label}与历史均值持平`
              : `${scoreRow.definition.label}${difference >= 0 ? "高于" : "低于"}均值 ${formatModelMetric(Math.abs(difference), {
                  ...scoreRow.definition,
                  unit: scoreRow.definition.unit,
                })}`,
          text: `历史均值 ${formatModelMetric(stats.mean, scoreRow.definition)}；当前 ${scoreRow.currentText}。记录越多，均值和波动区间越有参考价值。`,
        });
      }
    }
    return insights.slice(0, 3);
  }

  function renderModelHub() {
    loadModelLibrary();
    const a = state.analysis;
    if (!a) return;
    const isDemo = Boolean(a.isDemo);
    const athletes = [...state.modelLibrary.athletes].sort((a1, a2) => a1.name.localeCompare(a2.name, "zh-CN"));
    if (!athletes.some((athlete) => athlete.id === state.selectedModelAthleteId)) {
      state.selectedModelAthleteId = athletes[0]?.id || null;
      state.compareBaselineId = null;
    }
    const athlete = getSelectedModelAthlete();
    const recordsAsc = athlete ? getAthleteModelRecords(athlete.id, true) : [];
    const recordsDesc = [...recordsAsc].reverse();
    const historyRecords = recordsAsc.filter((record) => record.id !== state.currentModelRecordId);

    els.saveModelButton.disabled = isDemo;
    els.saveModelButton.textContent = isDemo ? "示例不保存" : "保存当前到模型库";
    els.exportModelsButton.disabled = !state.modelLibrary.records.length;
    els.modelAthleteSelect.innerHTML = athletes.length
      ? athletes
          .map(
            (item) =>
              `<option value="${item.id}"${item.id === state.selectedModelAthleteId ? " selected" : ""}>${escapeHtml(item.name)}${
                item.group ? ` · ${escapeHtml(item.group)}` : ""
              } (${getAthleteModelRecords(item.id).length})</option>`,
          )
          .join("")
      : '<option value="">尚未创建运动员</option>';
    els.newAthleteButton.hidden = state.showNewAthleteForm;
    els.newAthleteForm.hidden = !state.showNewAthleteForm;
    els.compareHistoryToggle.checked = state.compareHistory;
    els.compareHistoryToggle.disabled = isDemo || !athlete || historyRecords.length === 0;
    els.modelRecordNote.disabled = isDemo;
    if (document.activeElement !== els.modelRecordNote) els.modelRecordNote.value = state.modelRecordNoteDraft;

    if (state.compareBaselineId && !historyRecords.some((record) => record.id === state.compareBaselineId)) {
      state.compareBaselineId = null;
    }
    if (!state.compareBaselineId && historyRecords.length) {
      state.compareBaselineId = historyRecords[historyRecords.length - 1].id;
    }
    els.modelBaselineSelect.innerHTML = historyRecords.length
      ? [...historyRecords]
          .reverse()
          .map((record) => {
            const date = new Date(record.createdAt).toLocaleString("zh-CN", {
              month: "2-digit",
              day: "2-digit",
              hour: "2-digit",
              minute: "2-digit",
              hour12: false,
            });
            return `<option value="${record.id}"${record.id === state.compareBaselineId ? " selected" : ""}>${escapeHtml(
              `${date} · ${record.note}`,
            )}</option>`;
          })
          .join("")
      : '<option value="">暂无历史记录</option>';
    els.modelBaselineSelect.disabled = !historyRecords.length || isDemo;

    let notice = "";
    let noticeWarning = false;
    if (!state.modelStorageAvailable) {
      notice = "当前浏览器未允许本地模型库持久化，记录只在本次页面会话中保留。请使用“导出模型库”备份 JSON，或通过本地 HTTP / 系统浏览器打开。";
      noticeWarning = true;
    } else if (isDemo) {
      notice = "当前是内置示例数据，示例不会保存到运动员模型库。上传真实视频并完成分析后，即可按运动员归档和对比。";
    } else if (!athlete) {
      notice = "先新建运动员或组别，再把当前真实视频的速度、步态、姿态关键帧和步长保存为一个跑动模型。";
    } else {
      notice = `当前运动员：${athlete.name}${athlete.group ? `（${athlete.group}）` : ""}，已有 ${recordsAsc.length} 条模型记录。${
        recordsAsc.length
          ? `本次可与最近/指定历史记录对比；历史波动基于 ${historyRecords.length} 条非当前记录计算。`
          : "保存第一条后，再保存下一次跑动即可自动生成对比与波动。"
      }`;
    }
    els.modelHubNotice.textContent = notice;
    els.modelHubNotice.classList.toggle("is-warning", noticeWarning);

    const currentSnapshot = buildCurrentModelSnapshot();
    const baselineRecord = historyRecords.find((record) => record.id === state.compareBaselineId) || null;
    const shouldCompare = state.compareHistory && !isDemo && currentSnapshot && baselineRecord;
    els.modelComparisonBody.hidden = !shouldCompare;
    if (shouldCompare) {
      const compareRecords = baselineRecord ? [baselineRecord, ...historyRecords.filter((r) => r.id !== baselineRecord.id)] : historyRecords;
      const chosenDomain = chooseComparisonDomain(currentSnapshot, compareRecords);
      const domain = chosenDomain || "speed";
      const hasCommonDomain = Boolean(chosenDomain);
      const definitions = getModelMetricDefinitions(domain);
      const rows = [];
      definitions.forEach((definition) => {
        if (!hasCommonDomain) return;
        const currentValue = getModelMetricValue(currentSnapshot, domain, definition.key);
        const baselineValue = getModelMetricValue(baselineRecord.snapshot, domain, definition.key);
        if (currentValue === null || baselineValue === null) return;
        const deltaValue = currentValue - baselineValue;
        const percent = Math.abs(baselineValue) > 0.0001 ? (deltaValue / Math.abs(baselineValue)) * 100 : null;
        const sign = deltaValue > 0 ? "+" : "";
        const deltaText =
          Math.abs(deltaValue) < 0.0001
            ? "持平"
            : `${sign}${formatModelMetric(deltaValue, { ...definition, unit: "" })}${percent !== null ? ` (${sign}${percent.toFixed(1)}%)` : ""}`;
        const directionClass =
          Math.abs(deltaValue) < 0.0001
            ? "is-neutral"
            : definition.better === "higher"
              ? deltaValue > 0
                ? "is-up"
                : "is-down"
              : "is-neutral";
        rows.push({
          definition,
          currentValue,
          baselineValue,
          currentText: formatModelMetric(currentValue, definition),
          baselineText: formatModelMetric(baselineValue, definition),
          delta: { value: deltaValue, percent, text: deltaText, className: directionClass },
        });
      });
      const statsByKey = {};
      rows.forEach((row) => {
        statsByKey[row.definition.key] = calculateSeriesStats(
          historyRecords.map((record) => getModelMetricValue(record.snapshot, domain, row.definition.key)),
        );
      });
      const domainLabel = domain === "speed" ? "速度模型对比" : domain === "gait" ? "步态计时对比" : "姿态模型对比";
      const rowsHtml = rows
        .map(
          (row) => `
            <div class="comparison-metric-row">
              <span>${row.definition.label}</span>
              <strong>${row.currentText}</strong>
              <span>${row.baselineText}</span>
              <span class="delta-pill ${row.delta.className}">${row.delta.text}</span>
            </div>`,
        )
        .join("");
      const fluctuationRows = rows.filter((row) => statsByKey[row.definition.key]).slice(0, 6);
      const fluctuationHtml = fluctuationRows
        .map((row) => {
          const stats = statsByKey[row.definition.key];
          const currentDelta = row.currentValue - stats.mean;
          return `
            <div class="fluctuation-card">
              <span>${row.definition.label} · 历史均值</span>
              <strong>${formatModelMetric(stats.mean, row.definition)}</strong>
              <small>标准差 ${formatModelMetric(stats.sd, row.definition)} · 范围 ${formatModelMetric(stats.min, row.definition)}–${formatModelMetric(stats.max, row.definition)}</small>
              <small>当前相对均值 ${currentDelta >= 0 ? "+" : ""}${formatModelMetric(currentDelta, row.definition)}</small>
            </div>`;
        })
        .join("");
      const insights = buildComparisonInsights(domain, rows, statsByKey, currentSnapshot);
      const insightsHtml = insights
        .map(
          (insight, index) => `
            <article class="comparison-insight${index === 0 ? " is-primary" : ""}">
              <span>${escapeHtml(insight.tag)}</span>
              <strong>${escapeHtml(insight.title)}</strong>
              <p>${escapeHtml(insight.text)}</p>
            </article>`,
        )
        .join("");
      const trendDefinition = rows[0]?.definition || definitions[0];
      const trendChart =
        hasCommonDomain && rows.length
          ? renderModelTrendChart(
              historyRecords,
              currentSnapshot,
              trendDefinition,
              domain,
              baselineRecord.id,
            )
          : '<div class="history-empty">当前与所选历史记录没有共同且可信的对比指标。请先完成速度标定、步态事件或姿态关键帧提取。</div>';
      const baselineDate = new Date(baselineRecord.createdAt).toLocaleString("zh-CN", { hour12: false });
      els.modelComparisonBody.innerHTML = `
        <div class="comparison-header">
          <div>
            <span class="panel-kicker">CURRENT VS BASELINE</span>
            <h3>${athlete.name}${athlete.group ? ` · ${athlete.group}` : ""} · ${domainLabel}</h3>
          </div>
          <div>
            <span class="comparison-domain-badge">基准：${escapeHtml(baselineRecord.note)}</span>
            <p>基准时间 ${escapeHtml(baselineDate)}；历史统计使用 ${historyRecords.length} 条非当前记录。波动值只表示视频模型指标变化，不等同于生理或训练负荷变化。</p>
          </div>
        </div>
        <div class="comparison-grid">
          <div class="comparison-card">
            <h4>当前与基准 <small>${rows.length} 项共同有效指标</small></h4>
            <div class="comparison-metric-row is-head"><span>指标</span><span>当前</span><span>基准</span><span>变化</span></div>
            ${rowsHtml}
          </div>
          <div class="comparison-card">
            <h4>历史波动 <small>均值 · 标准差 · 范围</small></h4>
            <div class="fluctuation-list">${fluctuationHtml || '<div class="history-empty">当前与历史记录没有共同有效指标。</div>'}</div>
          </div>
        </div>
        <div class="comparison-insights">${insightsHtml}</div>
        <div class="model-trend-wrap">
          <div class="model-trend-head">
            <strong>${trendDefinition.label} 历史趋势</strong>
            <span>蓝点 = 所选基准 · 绿点 = 当前视频</span>
          </div>
          <div id="modelTrendChart">${trendChart}</div>
        </div>
      `;
    } else {
      els.modelComparisonBody.innerHTML = "";
    }

    if (!athlete) {
      els.modelHistoryArea.innerHTML = "";
      return;
    }
    const historyHtml = recordsDesc.length
      ? recordsDesc
          .map((record) => {
            const date = new Date(record.createdAt).toLocaleString("zh-CN", {
              month: "2-digit",
              day: "2-digit",
              hour: "2-digit",
              minute: "2-digit",
              hour12: false,
            });
            const snapshot = record.snapshot;
            const badges = [];
            if (snapshot.speed?.reliable) {
              badges.push(`速度 ${snapshot.speed.averageSpeed.toFixed(2)} m/s`);
              badges.push(`峰值 ${snapshot.speed.peakSpeed.toFixed(2)}`);
            }
            if (snapshot.gait?.averageContact !== null && snapshot.gait?.averageContact !== undefined) {
              badges.push(`触地 ${snapshot.gait.averageContact.toFixed(3)} s`);
            }
            if (snapshot.pose?.poseScore !== null && snapshot.pose?.poseScore !== undefined) {
              badges.push(`姿态 ${Math.round(snapshot.pose.poseScore)} 分`);
            }
            if (snapshot.stepLength) badges.push(`步长 ${snapshot.stepLength.toFixed(3)} m`);
            return `
              <article class="history-record${record.id === state.compareBaselineId ? " is-baseline" : ""}">
                <div class="history-record-top">
                  <strong>${escapeHtml(record.note)}</strong>
                  <time>${escapeHtml(date)}</time>
                </div>
                <p>${escapeHtml(snapshot.fileName)} · ${snapshot.duration.toFixed(2)} s · ${Math.round(snapshot.fps)} fps</p>
                <div class="history-record-badges">${badges.map((badge) => `<span>${escapeHtml(badge)}</span>`).join("")}</div>
                <div class="history-record-actions">
                  <button type="button" data-model-action="baseline" data-record-id="${record.id}">${record.id === state.compareBaselineId ? "当前基准" : "设为对比基准"}</button>
                  <button type="button" data-model-action="delete" data-record-id="${record.id}">删除</button>
                </div>
              </article>`;
          })
          .join("")
      : `<div class="history-empty">“${escapeHtml(athlete.name)}”还没有历史跑动模型。完成一次真实视频分析后点击“保存当前到模型库”，至少两条记录后即可查看基准差异和历史波动。</div>`;
    els.modelHistoryArea.innerHTML = `
      <div class="model-history-head">
        <strong>${escapeHtml(athlete.name)} 的历史跑动模型</strong>
        <span>按时间倒序 · 共 ${recordsAsc.length} 条</span>
      </div>
      <div class="model-history-list">${historyHtml}</div>
    `;
  }

  function exportModelLibrary() {
    loadModelLibrary();
    const payload = {
      app: "StrideLab",
      version: 1,
      exportedAt: new Date().toISOString(),
      ...state.modelLibrary,
    };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `疾线运动员模型库-${new Date().toISOString().slice(0, 10)}.json`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("运动员模型库已导出为 JSON 备份");
  }

  async function importModelLibraryFile(file) {
    if (!file) return;
    try {
      const parsed = JSON.parse(await file.text());
      if (!parsed || !Array.isArray(parsed.athletes) || !Array.isArray(parsed.records)) {
        throw new Error("JSON 中缺少 athletes 或 records");
      }
      const athleteMap = new Map(state.modelLibrary.athletes.map((athlete) => [athlete.id, athlete]));
      parsed.athletes.forEach((athlete) => {
        if (athlete?.id && athlete?.name && !athleteMap.has(athlete.id)) {
          athleteMap.set(athlete.id, { id: athlete.id, name: athlete.name, group: athlete.group || "", createdAt: athlete.createdAt || new Date().toISOString() });
        }
      });
      const recordMap = new Map(state.modelLibrary.records.map((record) => [record.id, record]));
      parsed.records.forEach((record) => {
        if (record?.id && record?.athleteId && record?.snapshot && !recordMap.has(record.id)) {
          recordMap.set(record.id, record);
        }
      });
      state.modelLibrary = { athletes: [...athleteMap.values()], records: [...recordMap.values()] };
      if (!state.selectedModelAthleteId) state.selectedModelAthleteId = state.modelLibrary.athletes[0]?.id || null;
      persistModelLibrary();
      renderModelHub();
      showToast(`已导入模型库：${state.modelLibrary.athletes.length} 名运动员，${state.modelLibrary.records.length} 条记录`);
    } catch (error) {
      showToast(`导入失败：${error?.message || "不是有效的模型库 JSON"}`, "error");
    }
  }

  function firstSentence(text) {
    const source = String(text || "").trim();
    const match = source.match(/^.*?[。！？]/);
    return (match?.[0] || source).trim();
  }

  function splitPracticeSteps(drill) {
    const cleaned = String(drill || "")
      .replace(/^下一练[:：]\s*/, "")
      .replace(/^训练建议[:：]\s*/, "")
      .trim();
    if (!cleaned) return [];
    const parts = cleaned
      .split(/[；。]\s*/)
      .map((part) => part.trim())
      .filter((part) => part.length > 4);
    return (parts.length ? parts : [cleaned]).slice(0, 3).map((part) => (/[。！？]$/.test(part) ? part : `${part}。`));
  }

  function poseCorrectionCriterion(issue, ranges) {
    const title = issue?.title || "";
    if (/躯干/.test(title)) {
      return `同一“${ranges.label}”关键帧的躯干前倾回到 ${ranges.torso[0]}–${ranges.torso[1]}°，连续两步不靠塌腰或仰身代偿。`;
    }
    if (/肘|摆臂/.test(title)) {
      return `肘屈回到 ${ranges.elbow[0]}–${ranges.elbow[1]}°，摆臂时肩部保持放松，连续两步角度接近。`;
    }
    if (ranges.mode === "air") {
      if (/前摆膝高度|膝高度/.test(title)) {
        return `前摆膝高度达到 ${ranges.kneeDrive[0].toFixed(2)} 倍躯干以上，并保持前摆膝领先，而不是只向前踢小腿。`;
      }
      if (/脚跟回收/.test(title)) {
        return `脚跟回收高度达到 ${ranges.heelRecovery[0].toFixed(2)} 倍躯干以上，先完成折叠，再把膝向前送。`;
      }
      if (/后方腿|后折|后方/.test(title)) {
        return `后方腿膝角回到 ${ranges.rearKnee[0]}–${ranges.rearKnee[1]}°，脚跟回收后不明显拖腿。`;
      }
      if (/前摆|膝/.test(title)) {
        return `前摆膝角回到 ${ranges.frontKnee[0]}–${ranges.frontKnee[1]}°，折叠后膝关节能及时向前打开。`;
      }
    } else {
      if (/落地|脚相对膝|支撑脚/.test(title)) {
        return `“${ranges.label}”阶段的落地偏移回到 ${Math.round(ranges.landing[0] * 100)}%–${Math.round(ranges.landing[1] * 100)}% 躯干长度，并连续两步方向一致。`;
      }
      if (/支撑髋|髋折叠|髋角/.test(title)) {
        return `“${ranges.label}”支撑髋角回到 ${ranges.hip[0]}–${ranges.hip[1]}°，离地时支撑腿能向身体后侧充分伸展。`;
      }
      if (/膝/.test(title)) {
        return `“${ranges.label}”支撑膝角回到 ${ranges.knee[0]}–${ranges.knee[1]}°，触地短促，膝不过度下沉也不锁死。`;
      }
    }
    if (/大腿分离|前后腿分离/.test(title)) {
      return `大腿分离角回到 ${ranges.split[0]}–${ranges.split[1]}°，前摆膝领先和后方折叠回收能同时出现。`;
    }
    return `同一“${ranges.label}”阶段连续两步的关键指标回到参考区间，结构分高于本次且没有出现新的代偿。`;
  }

  function buildPoseSpokenCoaching(issue, evaluation, cue, ranges) {
    const title = issue?.title || "";
    if (!issue) {
      return {
        focusTitle: "这次先别乱改，把“顺”和“稳”保留下来",
        why: `本次没有明显跑偏的项目，说明现在的动作已经比较顺。下一练的目标不是改更多，而是让身体把这个节奏记住，连续两步都能跑成一样。`,
        cueTitle: cue.title,
        cueText: `${cue.cue} 用力只到“顺、快、放松”，不要一上来就咬紧牙关。`,
        drillSteps: [
          "保留这次跑法作为 A 版本，下次只换一个提示词作为 B 版本。",
          "每个版本各跑 2 次 30 米，记录时间，也记录哪一次更轻松、更顺。",
          "只有既更快、动作又更稳的版本才保留，不要一次改好几个地方。",
        ],
        integration: "充分热身后做 4×20 米放松加速跑：每次只想一个词“顺”，不要刻意用力。",
        successCriteria: "下一次同一阶段连续两步都保持稳定，结构分波动控制在约 5 分以内，而且跑完感觉更轻松。",
        retest: `本组课末或下一次训练，用同一机位复拍 2–4 步，重点比较“${ranges.label}”关键帧。`,
        sequence: "热身 → 保持原跑法 2×30 m → 只试一个提示 2×30 m → 同机位复拍 → 保留更顺的版本",
      };
    }

    if (/落地|脚相对膝|支撑脚/.test(title)) {
      const tooForward = /偏前|制动/.test(title);
      if (tooForward) {
        return {
          focusTitle: "落脚别伸到前面“踩刹车”，让脚回到身体下面",
          why: "脚先跑到膝盖前面，身体会先被顶一下，像刚加速又被人轻轻拽住。把落点收回身下，地面力量才更容易把你向前送。",
          cueTitle: "脚在身下“扒地”，不是前面“够步”",
          cueText: "把跑道想成一块烫脚的地面：脚一碰就快速向后扒走。膝盖先领，脚掌跟回髋部下面，不要为了迈大步把脚伸出去。",
          drillSteps: [
            "放脚 2×8 次/侧：扶稳、保持髋高，摆动腿从后向前下画椭圆，脚踝快速归位；不要为了抬膝往后坐。",
            "A-skip 2×20 m：膝盖向前领，脚像从髋部下面“抽”出来，不要向前踢。",
            "4×15 m 轻快跑：只说“脚落身下、一碰就走”，每次停帧检查脚是不是跑到膝盖前面。",
          ],
          integration: "把提示带进 4×15 m 跑：前几步别急着迈大，先让脚落回身下，再用脚掌向后扒地。",
          successCriteria: `复测同一“${ranges.label}”帧时，落脚点回到身体下方附近（训练参考 ${Math.round(ranges.landing[0] * 100)}%–${Math.round(ranges.landing[1] * 100)}% 躯干长度），连续两步都这样。`,
          retest: `本组课末或下一次训练，用同一机位复拍 2–4 步，比较“${ranges.label}”关键帧的脚和膝盖位置；连续两步做到，比单帧好看更可信。`,
          sequence: "热身 → A-skip 3×20 m → 轻快跑 4×15 m → 停帧看落脚 → 同机位复拍",
        };
      }
      return {
        focusTitle: "脚别一直拖在身后，把身体“送出去”",
        why: "脚落得太靠后，身体像被留在后面，只能等下一步再用力拉回来。把脚带到身体下方，再让髋部向前送，跑动会更连贯。",
        cueTitle: "脚掌落在身下，髋部向前“送”",
        cueText: "想象有人在髋部前面轻轻拉你：脚掌落到身体下方后，马上把膝盖向前上方领，不要只在后面蹬。",
        drillSteps: [
          "前倒出步 2×4–6 次：身体像一块板从脚踝前倒，快失衡时自然出步，不要先弯腰。",
          "行进间高抬腿 2×6 次：膝盖领到身体前面，再快速落回身下。",
          "跑 3×20 m，只检查脚掌是否落在身下、髋部有没有一起向前送。",
        ],
        integration: "把提示带进 3×20 m 加速跑：先让身体来到前脚上方，再用脚掌向后扒地，不要坐着等腿往前够。",
        successCriteria: `复测同一“${ranges.label}”帧时，脚不再拖得太靠后，落脚点回到训练参考 ${Math.round(ranges.landing[0] * 100)}%–${Math.round(ranges.landing[1] * 100)}% 躯干长度，髋部也能向前送开。`,
        retest: `下一次训练用同一机位复拍 2–4 步，比较“${ranges.label}”时脚和髋部是否一起向前。`,
        sequence: "热身 → 行进间高抬腿 → 跨步跳 3×20 m → 加速跑 3×20 m → 同机位复拍",
      };
    }

    if (/支撑髋|髋折叠/.test(title)) {
      return {
        focusTitle: "蹬地后把髋“打开”，别让支撑腿一直蜷着",
        why: "支撑腿一直缩在身体下面，就像蹬地蹬到一半就收工。把髋部展开，后腿才能把身体完整地送出去。",
        cueTitle: "后脚蹬完，像把裤腿甩到身后",
        cueText: "想象蹬地结束时，髋部向前、后腿向后，把身体拉成一条长线；不是蹲在支撑腿上等下一步。",
        drillSteps: [
          "前倒出步 2×4–6 次：从脚踝整体前倒，快要失位时自然出步，让髋部在“被迫出步”中打开。",
          "放脚 2×8 次/侧：保持髋高，腿做椭圆下摆，脚踝快速归位，不要往后坐。",
          "后蹬跑 3×20 m：每步都像把后腿“甩”到身后，再检查髋部有没有真正打开。",
        ],
        integration: "把感觉带进 3×20 m 后蹬跑：脚蹬完不要马上收腿，让髋部先向前送开，再开始下一次前摆。",
        successCriteria: `复测同一“${ranges.label}”帧时，支撑髋角回到 ${ranges.hip[0]}–${ranges.hip[1]}°，动作看起来像身体被拉长，而不是缩在支撑腿上。`,
        retest: `下一次训练用同一机位复拍“${ranges.label}”关键帧，连续两步检查髋部是否都能充分打开。`,
        sequence: "热身 → 前倒出步 2×4–6 次 → 放脚 2×8/侧 → 后蹬跑 3×20 m → 停帧看髋",
      };
    }

    if (/膝屈曲偏深/.test(title)) {
      return {
        focusTitle: "膝盖别像被压扁的弹簧，脚一沾地就弹开",
        why: "落地后膝盖往下沉太多，就像弹簧被压到底，回弹会慢半拍。让脚掌轻点地面、快速弹走，步子会更轻快。",
        cueTitle: "轻点地面，快速弹走",
        cueText: "地面像烫脚板，脚掌一点就离开；膝盖保持有弹性，不要往下坐。发力意识是脚踝和脚掌往上弹，不是用膝盖往下扛。",
        drillSteps: [
          "放脚 2×8 次/侧：高重心、椭圆下摆，脚踝快速归位；先解决“下摆慢、落点拖”的问题。",
          "双脚 Pogo Hops 3×10 次：前脚掌落地，膝盖只轻轻让一点，马上弹起来。",
          "跑 3×20 m：要求脚步轻、落地快、声音均匀，不再往下坐。",
        ],
        integration: "把“轻点就弹”带进 3×20 m 轻快跑：不追求大步，先把触地变短、动作变轻。",
        successCriteria: `复测“${ranges.label}”时，支撑膝角回到 ${ranges.knee[0]}–${ranges.knee[1]}°，看起来不再往下坐，触地也更短促。`,
        retest: `本组课末或下一次训练，用同一机位复拍“${ranges.label}”关键帧，连续两步都比较膝盖下沉幅度。`,
        sequence: "热身 → 放脚 2×8/侧 → Pogo 3×10 → 轻快跑 3×20 m → 同机位复拍",
      };
    }

    if (/膝偏直|过直/.test(title)) {
      return {
        focusTitle: "腿别绷成一根硬棍，给弹簧留一点行程",
        why: "支撑腿完全锁直，看起来很有力，其实像没有弹性的硬棍。膝盖轻轻松一点，脚一落地就能借地面的力弹走。",
        cueTitle: "膝微松，像弹簧先压一下再弹走",
        cueText: "不要故意把膝盖锁死。脚落地时让膝盖轻轻让一点，再马上把身体弹起来；像弹簧先短促压缩，再迅速回弹。",
        drillSteps: [
          "小幅落地—快速起跳 2×8 次：落地要有弹性，不要蹲深，也不要锁死膝盖。",
          "放松加速跑 3×20 m：只提醒“膝微松、脚快弹”。",
          "每次跑完检查：膝盖是不是从硬直变成了有弹性。",
        ],
        integration: "把“膝微松”带进 3×20 m 放松跑：别刻意追求腿越直越好，重点是落地后能马上弹走。",
        successCriteria: `复测“${ranges.label}”时，支撑膝角回到 ${ranges.knee[0]}–${ranges.knee[1]}°，看起来有弹性而不是一根锁死的硬棍。`,
        retest: `下一次训练用同一机位复拍“${ranges.label}”关键帧，确认连续两步都不再锁膝。`,
        sequence: "热身 → 小幅弹跳 2×8 → 放松加速跑 3×20 m → 停帧看膝 → 同机位复拍",
      };
    }

    if (/大腿分离|前后腿分离/.test(title)) {
      return {
        focusTitle: "两条腿像剪刀一样打开",
        why: "两条腿总是靠得太近，动作会像“缩着跑”。前膝领出去、后脚跟回来，身体才会像剪刀一样打开。",
        cueTitle: "前膝领先，后脚跟回折",
        cueText: "想象两腿是一把剪刀：前腿膝盖先向前打开，后腿脚跟向屁股折回。不是把前脚硬伸出去，而是让两腿一前一后分开。",
        drillSteps: [
          "A-skip 2×20 m：膝盖向前上方领，脚落在身体下方。",
          "直腿跑或跨步跳 3×20 m：感受前腿打开、后腿回收的剪刀动作。",
          "跑 3×20 m，只检查两条腿有没有“打开”。",
        ],
        integration: "把“剪刀打开”带进 3×20 m 跑：前膝先走，脚跟再折回，不要靠踢小腿凑步幅。",
        successCriteria: `复测“${ranges.label}”时，大腿分离角回到 ${ranges.split[0]}–${ranges.split[1]}°，前摆膝和后方折叠能同时出现。`,
        retest: `用同一机位复拍“${ranges.label}”关键帧，连续两步都比较两条腿打开的角度。`,
        sequence: "热身 → A-skip 2×20 m → 直腿跑/跨步跳 3×20 m → 跑 3×20 m → 停帧看剪刀打开",
      };
    }

    if (ranges.mode === "air") {
      if (/前摆膝高度|膝高度/.test(title)) {
        return {
          focusTitle: "膝盖再往前上方“顶”出去",
          why: "前摆膝不够高，下一步就容易来不及准备。别用脚去够，先把膝盖像顶横杆一样送出去。",
          cueTitle: "用膝盖顶前面的横杆，不是用脚去够",
          cueText: "想象髋前上方有一条横杆，用膝盖去顶它。脚只是跟着膝盖走，别靠踢小腿凑高度。",
          drillSteps: [
            "高抬腿 2×8 次/侧：膝盖向髋前上方顶，不弯腰、不后仰。",
            "A-skip 3×20 m：每一步先用膝盖领，再把脚落回身下。",
            "跑 3×20 m，只盯膝盖有没有“顶出去”。",
          ],
          integration: "把“顶膝盖”带进 3×20 m 跑：先让膝盖领到前面，再让脚自然落下，不要为了步幅把脚往前踢。",
          successCriteria: `复测“${ranges.label}”时，前摆膝高度达到 ${ranges.kneeDrive[0].toFixed(2)} 倍躯干以上，而且膝盖领先，不是只把小腿踢高。`,
          retest: `同机位复拍“${ranges.label}”关键帧，连续两步比较膝盖高度和领先程度。`,
          sequence: "热身 → 高抬腿 2×8/侧 → A-skip 3×20 m → 跑 3×20 m → 同机位复拍",
        };
      }
      if (/脚跟回收/.test(title)) {
        return {
          focusTitle: "先把脚跟“折回来”，腿才会像折叠尺变短",
          why: "整条腿直直往前甩会很重，像拿一根长杆去摆。先把小腿折回来，腿变短了，前摆自然更快。",
          cueTitle: "脚跟找屁股，再把膝盖送出去",
          cueText: "想象腿是一把折叠尺：先迅速折短，再向前打开。不要整条腿直直往前甩，也不要刻意把脚往前踢。",
          drillSteps: [
            "放脚 2×8 次/侧：高重心、椭圆下摆、脚踝快速归位，训练下摆腿与折叠回收的连续轨迹。",
            "脚跟回收跑 3×15 m：只练小腿快速折向臀部，不在最高点停住。",
            "跑格练习 2–3×30 m：格距先按身高和步长调到自然，再体会“折回—膝盖向前—放脚”。",
          ],
          integration: "把“先折再开”带进 3×20 m 跑：每次前摆前先感觉脚跟向臀部靠一下，再把膝盖送出去。",
          successCriteria: `复测“${ranges.label}”时，脚跟回收高度达到 ${ranges.heelRecovery[0].toFixed(2)} 倍躯干以上，后腿不再拖成长杆。`,
          retest: `同机位复拍“${ranges.label}”关键帧，连续两步比较脚跟回收高度。`,
          sequence: "热身 → 放脚 2×8/侧 → 脚跟回收跑 3×15 m → 跑格 2–3×30 m → 同机位复拍",
        };
      }
      if (/后方腿|后折|后方/.test(title)) {
        return {
          focusTitle: "后腿别拖在后面像一根直棍",
          why: "后腿一直伸直，就会像拖着一条长尾巴，既重又慢。脚跟先折回来，后腿马上会轻很多。",
          cueTitle: "脚跟先“抽”向臀部，后腿就轻了",
          cueText: "想象有一根橡皮筋把脚跟拉向屁股。后腿一折回来，前摆就会更快、更省力。",
          drillSteps: [
            "脚跟回收跑 3×15 m：只追求脚跟靠近臀部，不追求把脚往前踢。",
            "Wicket Runs 3×20 m：每一步都先折腿，再把膝盖送出去。",
            "跑 3×20 m，检查后腿是不是不再拖直。",
          ],
          integration: "把“脚跟抽回来”带进 3×20 m 跑：后腿离地后第一件事就是折小腿，不要让它留在身后拖时间。",
          successCriteria: `复测“${ranges.label}”时，后方腿膝角回到 ${ranges.rearKnee[0]}–${ranges.rearKnee[1]}°，看起来像折回来，而不是一根拖着的直棍。`,
          retest: `同机位复拍“${ranges.label}”关键帧，连续两步比较后方腿折叠幅度。`,
          sequence: "热身 → 脚跟回收跑 3×15 m → Wicket Runs 3×20 m → 跑 3×20 m → 同机位复拍",
        };
      }
      if (/前摆|膝/.test(title)) {
        return {
          focusTitle: "前摆先折再开，别把腿直直甩出去",
          why: "腿没折起来就急着往前送，会像甩一根长杆，慢又费劲。先把脚跟收近，再把膝盖向前打开。",
          cueTitle: "先收脚跟，再把膝盖像抽屉一样推出去",
          cueText: "前摆不是把脚往前踢，而是先把腿折短，再让膝盖向前打开。想象小腿是一个抽屉，先收回，再向前推。",
          drillSteps: [
            "A-skip 2×20 m：脚跟回收后，膝盖马上向前打开。",
            "高抬腿跑 3×20 m：膝盖领，脚不抢着往前伸。",
            "跑 3×20 m，感受“收—开”的节奏，而不是全程直腿甩。",
          ],
          integration: "把“收—开”带进 3×20 m 跑：先折小腿，再开膝盖；动作顺序清楚后再加快节奏。",
          successCriteria: `复测“${ranges.label}”时，前摆膝角回到 ${ranges.frontKnee[0]}–${ranges.frontKnee[1]}°，能看到清楚的“先折再开”。`,
          retest: `同机位复拍“${ranges.label}”关键帧，连续两步比较前摆膝角和折叠时机。`,
          sequence: "热身 → A-skip 2×20 m → 高抬腿跑 3×20 m → 加速跑 3×20 m → 同机位复拍",
        };
      }
    }

    if (/躯干前倾偏大/.test(title)) {
      return {
        focusTitle: "别弯腰“鞠躬”跑，身体像一块板整体前倾",
        why: "如果是腰弯下去、屁股往后坐，身体会像折叠起来，腿就不好向后蹬。让耳朵、肩膀、髋部连成一条斜线，整体从脚踝前倾。",
        cueTitle: "耳、肩、髋连成一条斜线",
        cueText: "想象从脚踝开始，身体像一块直板轻轻向前倒；臀部不要往后坐，腰也别塌。力量从脚掌斜着向前送，不是低头往前扑。",
        drillSteps: [
          "墙面支撑跑 3×20 秒：身体保持一条斜线，膝盖交替抬起，腰不塌。",
          "死虫 2×10 次：保持腰背稳定，先学会控制身体这条“板”。",
          "加速跑 4×15 m：把整体前倾带进去，而不是弯腰代偿。",
        ],
        integration: "把“整块板前倾”带进 4×15 m 加速跑：起跑别急着抬头，先让脚踝前倾、髋部跟着向前。",
        successCriteria: `复测“${ranges.label}”时，躯干前倾回到 ${ranges.torso[0]}–${ranges.torso[1]}°，而且从脚踝到髋部是一条线，不是腰折叠。`,
        retest: `同机位复拍“${ranges.label}”关键帧，连续两步检查耳—肩—髋是否保持整体斜线。`,
        sequence: "热身 → 墙面支撑跑 3×20 秒 → 死虫 2×10 → 加速跑 4×15 m → 同机位复拍",
      };
    }

    if (/躯干过于直立|躯干.*低于/.test(title)) {
      return {
        focusTitle: "身体别像旗杆一样直，从脚踝轻轻向前“倒”",
        why: "躯干站得太直，蹬地的力容易更多往上走，而不是把人往前送。别低头弯腰，让整个人从脚踝一起向前倾。",
        cueTitle: "不是低头，是从脚踝把整个人送向前",
        cueText: "保持身体像一块直板，从脚踝整体向前倾；想象地面在把你斜着推出去，而不是自己弯腰往前扑。",
        drillSteps: [
          "前倒出步 2×4–6 次：双脚与肩同宽，身体像一块板从脚踝前倒，快失衡时自然出步；不要先弯腰。",
          "墙面支撑前倾 2×20 秒：脚踝向前，身体保持一条直板。",
          "静止启动加速跑 4×15 m：第一步就把身体向前送，跑完检查是整体斜线还是只低头。",
        ],
        integration: "把“整体前倾”带进 4×15 m 加速跑：从第一步起就让地面把你斜着送出去，前几步不要急着站直。",
        successCriteria: `复测“${ranges.label}”时，躯干前倾回到 ${ranges.torso[0]}–${ranges.torso[1]}°，而且是从脚踝开始，不是低头弯腰。`,
        retest: `同机位复拍“${ranges.label}”关键帧，连续两步比较耳—肩—髋是否形成同一条斜线。`,
        sequence: "热身 → 前倒出步 2×4–6 次 → 墙面支撑前倾 2×20 秒 → 静止启动 4×15 m → 同机位复拍",
      };
    }

    if (/肘|摆臂/.test(title)) {
      const tooBent = /折叠过紧/.test(title);
      return tooBent
        ? {
            focusTitle: "手别抱在肚子前面，摆臂像两把小锤子前后敲",
            why: "手臂缩得太紧，摆臂会变成小碎动作，带不起腿的节奏。把肘留住大约一个直角，让手在身体两侧前后摆。",
            cueTitle: "手在身体两侧画小椭圆，不要抱在肚子前",
            cueText: "肩膀放松，想象手肘向后画圆：肘向后使力，手掌像向后切一下，再顺势摆到前上方；不要到顶点停住，也不要抱住肚子。",
            drillSteps: [
              "弓步画圆式摆臂 2×15 次/侧：躯干稳定略前倾，肘向后使力、手掌向后切，再顺势摆到前上方；不要抱住肚子或在顶点停住。",
              "原地分腿摆臂 2×15 次/侧：保持刚才画圆的轨迹，肩部下沉、不耸。",
              "跑 3×20 m：只提醒“手前后画圆走、不要抱肚子”。",
            ],
            integration: "把“小锤子前后敲”带进 3×20 m 跑：前摆时手到下巴旁，后摆时手到髋旁，别把拳头抱在身前。",
            successCriteria: `复测“${ranges.label}”时，肘屈回到 ${ranges.elbow[0]}–${ranges.elbow[1]}°，手能在身体两侧充分前后摆。`,
            retest: `同机位复拍“${ranges.label}”关键帧，连续两步检查肘角和摆臂幅度。`,
            sequence: "热身 → 弓步画圆式摆臂 2×15/侧 → 原地摆臂 2×15/侧 → 跑 3×20 m → 同机位复拍",
          }
        : {
            focusTitle: "手臂别甩得太开，改成在身体两侧画小椭圆",
            why: "前臂向外飞，摆臂会变成左右甩，反而帮不上腿。把手收回到身体两侧，让手肘带着手画窄椭圆，而不是横着甩。",
            cueTitle: "手靠近身体，像在两侧画小椭圆",
            cueText: "肩膀放松，手不要向外飞。肘向后使力，手掌向后切，再顺势到前上方；想象两臂各在身体侧面画一个窄椭圆。",
            drillSteps: [
              "弓步画圆式摆臂 2×15 次/侧：两臂贴近身体两侧画椭圆，肘向后使力，手向前上方回摆；前臂不要向两侧飞。",
              "靠墙/原地摆臂 2×15 次/侧：保持肘约一个直角，肩不耸，前后顶点都不停顿。",
              "跑 3×20 m：只提醒“手收回来、前后画圆”。",
            ],
            integration: "把“钟摆摆臂”带进 3×20 m 跑：手收在身体两侧，前后摆，不要横着甩。",
            successCriteria: `复测“${ranges.label}”时，肘屈回到 ${ranges.elbow[0]}–${ranges.elbow[1]}°，前臂不再向两侧飞。`,
            retest: `同机位复拍“${ranges.label}”关键帧，连续两步检查肘角和肩部是否放松。`,
            sequence: "热身 → 弓步画圆式摆臂 2×15/侧 → 靠墙强化 2×15/侧 → 跑 3×20 m → 同机位复拍",
          };
    }

    const fallbackSteps = splitPracticeSteps(issue.drill);
    return {
      focusTitle: `先把“${title}”改成一个清楚的小动作`,
      why: `${firstSentence(issue.text)} 先抓住一个发力画面，不要同时改很多地方。`,
      cueTitle: cue.title,
      cueText: `${cue.cue} 把注意力放在“向前送、向后退、轻落地”这类身体感觉上，而不是背角度数字。`,
      drillSteps: fallbackSteps.length
        ? fallbackSteps
        : ["先做 2×15–20 m 技术跑，只关注一个提示；动作质量下降就停止。"],
      integration: "先做 2×15–20 m 放松加速，再把同一个提示带进 3×15 m 跑；组间走回恢复。",
      successCriteria: poseCorrectionCriterion(issue, ranges),
      retest: `本组课末或下一次训练，用同一机位复拍“${ranges.label}”关键帧，连续两步比较是否改好。`,
      sequence: "热身 → 分解练习 2–3 组 → 技术跑 3–4 次 → 同机位复拍",
    };
  }

  function buildPoseCorrectionPlan() {
    const frame = selectedPoseFrame();
    if (!frame) {
      return {
        badge: "先把画面拍对",
        focusTitle: "先拍到一张能看清全身的侧面画面",
        why: "现在还没有可用的人体姿态，硬给动作建议容易说错。先把人物拍完整、认出来，再决定先改哪里。",
        cueLabel: "识别时只检查这一句",
        cueTitle: "镜头站正侧面，头、手、脚都别出框",
        cueText: "手机拿稳、放在运动员正侧面。人小也没关系，先直接点“识别当前帧”，系统会自动把人“拉近”识别。",
        drillSteps: [
          "暂停在人物最清楚的一帧，点“识别当前帧”。",
          "如果没认出来，先看是不是切掉了头、手或脚，或者画面里只剩一只鞋、半个身体。",
          "认出第一帧后，再开“逐帧跟踪”，前后走 2–4 帧看动作是否连续。",
        ],
        integration: "认出来以后先看最上面的“优先问题”。下一练只改一个画面或一个发力意识，不要同时修很多地方。",
        successCriteria: "至少能看到一帧完整的人体骨架和角度；打开逐帧跟踪后，前后换帧时骨架和数字会跟着变。",
        retest: "用同一个角度、同样的拍摄方式再拍一次，照片里的动作才有可比性。",
        sequence: "手机站正侧面 → 头手脚全入镜 → 识别当前帧 → 前后走 2–4 帧",
        seekTo: state.currentTime,
        caveat: "手机视频只能看平面动作，不能代替专业三维设备或医学检查；先保证画面能识别，再聊怎么改。",
      };
    }

    const evaluation = evaluatePoseFrame(frame, state.poseFrames);
    const ranges = poseReferenceRanges(frame.stage);
    const issue = evaluation.guidance.find((item) => item.type === "ACTION NOTE" && item.severity > 0);
    const primary = issue || evaluation.guidance[0] || null;
    const cue = primary?.winter || WINTER_PRINCIPLES.relax;
    const method = issue?.model || primary?.model || "二维姿态与训练迁移";
    const spoken = buildPoseSpokenCoaching(issue, evaluation, cue, ranges);
    return {
      badge: issue ? "本次优先改这一个" : "本次保持与巩固",
      focusTitle: spoken.focusTitle,
      why: spoken.why,
      cueLabel: "跑前 / 跑时只说这一句",
      cueTitle: spoken.cueTitle,
      cueText: spoken.cueText,
      drillSteps: spoken.drillSteps,
      integration: spoken.integration,
      successCriteria: spoken.successCriteria,
      retest: spoken.retest,
      sequence: spoken.sequence,
      seekTo: frame.time,
      caveat: `背后的依据：${method}；${cue.source}。上面说的是训练时脑子里的画面和发力感觉，不代表要硬背角度数字。若出现疼痛、明显不适或动作失控，应停止并请教练或专业人员评估。`,
    };
  }

  function buildSpeedCorrectionPlan(a) {
    const { drivePhase, accelPhase, holdPhase } = a.phaseStats;
    if (a.warning || a.confidenceLevel === "low" || a.speedLooksUnphysical) {
      return {
        badge: "先保证数据可信",
        focusTitle: "先别急着改动作，先把镜头和起点终点摆对",
        why: a.warning || "画面晃、人物丢了或起终点没对齐，就像拿一把歪尺子量身高：数字先不可靠，再谈怎么改就容易改错方向。",
        cueLabel: "重拍时只检查这一句",
        cueTitle: "手机架稳，起终点像两根门柱对齐跑道",
        cueText: "镜头跟着人跑，画面里看起来“没动”的其实是镜头在动；先用三脚架或把手机放稳，让起点、终点和人都完整留在画面里。",
        drillSteps: [
          "先把起点线、终点线拖到真正跑步距离的两端。",
          "回到速度最高的位置逐帧看，确认不是人突然丢了、镜头动了或视频卡了一帧。",
          "重拍或重新标定后再分析；别拿一个突然飙高的数字决定怎么改动作。",
        ],
        integration: "先把同一段视频重新分析一次；速度曲线像正常加速、到顶、保持后再决定训练，不要看见尖峰就急着改跑姿。",
        successCriteria: "速度曲线像正常加速—到顶—保持，起终点覆盖完整跑段，没有突然蹦出的离谱峰值。",
        retest: "使用固定机位和完整起终点重新拍摄，再对比相同距离下的速度曲线。",
        sequence: "手机架稳 → 起点终点全入镜 → 对齐两根线 → 重新分析 → 再改动作",
        seekTo: a.peak?.t ?? 0,
        caveat: "视频测速像用画面“猜”速度，不是测力台或激光枪；尺子没摆正时，先别让数字指挥训练。",
      };
    }

    if (a.retention < 0.9) {
      const cue = WINTER_PRINCIPLES.speedEndurance;
      return {
        badge: "本次优先改这一个",
        focusTitle: "后程别“越跑越僵”，把速度像水一样带过去",
        why: `前面已经把速度拉到约 ${a.peak.speed.toFixed(2)} m/s，最后却只留住 ${(a.retention * 100).toFixed(0)}%。这像汽车已经提到高速，最后却开始松油门还轻踩刹车。先把“快而松”练住，比咬牙硬顶更有用。`,
        cueLabel: "进入最后 10–20 m 时只说这一句",
        cueTitle: "最后 10 米：提膝、快摆臂、肩放松，像从地面“滑”过去",
        cueText: "想象速度是一股水，越到后面越要放松，让它自己往前流。下巴松、拳头松、肩膀沉下去，只用更快的摆臂把节奏带住。",
        drillSteps: [
          "20 米 Gather：步子变小、摆臂变快，像脚底在地上快速“哒哒”过，但肩膀别耸。",
          "六六八跑 2 组：高重心、主动前倾、摆臂像向后切，按快 6—慢 6—快 8 步跑；慢段是收节奏，不是垮下来。",
          "2×30 米放松保持跑：前 20 米把速度拉起来，最后 10 米只想“快而松”，不要咬紧牙关。",
        ],
        integration: "充分热身后做 2×30 米：前 20 米建立速度，最后 10 米只想着“肩膀沉、手快、脚轻”，组间走回 2–3 分钟。",
        successCriteria: `下次最后一段还能留住峰值速度的 90% 左右（本次 ${(a.retention * 100).toFixed(0)}%），而且最后 10 米不是靠耸肩、仰头、咬牙硬撑。`,
        retest: "至少隔 48 小时、在完全热身后复测；用固定机位比较峰值速度和最后 10 m 的保持率。",
        sequence: "热身 → 20 m Gather → 六六八跑 2 组 → 2×30 m 快而松 → 走回恢复 → 同机位复测",
        seekTo: holdPhase?.start ?? a.peak.t,
        caveat: `发力感觉参考：${cue.source}。后程掉速也可能只是跑得太短、太累或镜头误差，别用一次视频给自己贴标签。`,
      };
    }

    if (a.accelRate < 2.55 || (accelPhase && accelPhase.end - accelPhase.start > a.activeDuration * 0.36)) {
      const cue = WINTER_PRINCIPLES.rocket;
      return {
        badge: "本次优先改这一个",
        focusTitle: "起跑别“原地蹦”，把身体像箭一样斜着射出去",
        why: `从启动到跑到接近最高速用了约 ${Math.max(0, accelPhase.end - a.startTime).toFixed(2)} 秒。可以理解成起步时离合还没完全接上，发动机已经在响，车却没有马上窜出去。前几步要把“低、平、快”做出来。`,
        cueLabel: "起跑前几步只说这一句",
        cueTitle: "低、平、快：髋往前送，不向上跳",
        cueText: "想象地面在斜着推你：第一步像把身体从起跑线上“抽”出去，前摆手快、后手只到髋，前几步脚收得低，不要先站起来。",
        drillSteps: [
          "前倒出步 2×4–6 次：双脚与肩同宽，身体像一块板从脚踝前倒，快失衡时自然出步；不要先弯腰，感受“被迫出步”把髋打开。",
          "3×10 米起跑：只盯前 3 步——前摆快、脚收得低，别急着抬头挺胸。",
          "3×20 米加速跑：前面像贴着地面往前穿，后面让身体自然“长高”，不要一下子站直。",
        ],
        integration: "充分热身后做 3×20 米：起跑前只想“低、平、快”，每次只检验是不是更快进入高速，不要一边加速一边改摆臂、抬头和落脚。",
        successCriteria: `下次同样距离里，会更早进入接近最高速的状态（本次用了约 ${Math.max(0, accelPhase.end - a.startTime).toFixed(2)} 秒），而且前几步不是先往上蹦。`,
        retest: "同样机位、同样距离再拍一次，重点看前 10 米是不是更“窜”，不要只比较最后跑得多快。",
        sequence: "热身 → 前倒出步 2×4–6 次 → 起跑 3×10 米 → 加速跑 3×20 米 → 走回恢复 → 同机位复测",
        seekTo: drivePhase?.start ?? a.startTime,
        caveat: `发力感觉参考：${cue.source}。只有视频真的拍到了起动和前几步才适合用这句提示；没拍到起跑时，把它当作下一次训练的小实验。`,
      };
    }

    const cue = WINTER_PRINCIPLES.individual;
    return {
      badge: "本次保持与巩固",
      focusTitle: "这次先别大改，把“既快又松”的感觉复制下来",
      why: `这次加速、最高速约 ${a.peak.speed.toFixed(2)} m/s、后程也能带住，整体像一条顺滑的加速曲线。现在最值钱的是把这种感觉记住，而不是为了“更标准”把动作全拆了重装。`,
      cueLabel: "下一次实验只说这一句",
      cueTitle: "一次只试一个词，像调收音机一样找最顺的频道",
      cueText: "保留现在最顺的跑法当 A 版本，下次只换一句提示当 B 版本。哪个版本又快、又松、又容易重复，就留下哪个。",
      drillSteps: [
        "先用这次跑法跑 2 次 30 米，把它当作 A 版本。",
        "再只换一个提示，比如“手快一点”或“肩膀松一点”，跑 2 次当 B 版本。",
        "谁更快、更顺、更容易重复就留谁；别因为一次感觉好就把整段动作全换掉。",
      ],
      integration: "先按原跑法完成 2×30 米，再用同一句提示完成 2×30 米；组间走回 2–3 分钟，别用疲劳状态比较动作。",
      successCriteria: "下次同距离跑得一样快或更快，后程还能带住，而且跑完感觉更松、更容易重复；如果只是更用力、更僵硬，就不算改好。",
      retest: "一周内用同一机位复测，比较平均速度、峰值速度、保持率和主观放松程度。",
      sequence: "热身 → 原跑法 2×30 米 → 只换一句提示再跑 2×30 米 → 比较“快、松、稳” → 留下更顺版本",
      seekTo: a.peak.t,
      caveat: `思路参考：${cue.source}。速度数字来自画面估算，只有在同一机位、同一距离下比较才可靠。`,
    };
  }

  function buildGaitCorrectionPlan(gait) {
    if (!gait.completeCount) {
      return {
        badge: "先得到完整步态",
        focusTitle: "先卡准三个点：脚碰地 → 脚离地 → 再碰地",
        why: "现在还没有一整步的“起—落—再起”，就像只听半句话，没法判断节奏。先标出 C → F → C，系统才能算出一次完整触地和腾空。",
        cueLabel: "逐帧标记时只说这一句",
        cueTitle: "脚刚碰地按 C，脚趾刚离开地面按 F",
        cueText: "把脚想成碰到滚烫地面：刚碰上的那一刻算触地，脚尖完全离开的那一刻算离地。每次都用同一把“尺子”判断。",
        drillSteps: [
          "先找到脚刚碰地的那一帧，点“标记触地（C）”。",
          "一格一格往前走，到脚趾完全离地那一帧，点“标记离地（F）”。",
          "再走到下一次脚刚碰地，点“标记触地（C）”，就凑齐一整步。",
        ],
        integration: "至少凑齐两步再看节奏；只有一步就像只听一声鼓点，还不能判断是不是跑得稳。",
        successCriteria: "画面里至少出现一组 C → F → C，右边能看到这一整步的触地时间、腾空时间和触空比。",
        retest: "下次用同样帧率、同样“刚碰地/刚离地”的标准再标一次，两个结果才有可比性。",
        sequence: "暂停视频 → 找脚刚碰地 C → 找脚离开地 F → 再找下一次 C → 看时间",
        seekTo: gait.events[0]?.t ?? 0,
        caveat: "镜头跟着人跑时，画面里人看着没怎么移动，所以这里只测“脚在地面和空中的时间”，不拿画面位移算速度。",
      };
    }

    if (gait.contactCv === null) {
      return {
        badge: "再标一步确认稳定性",
        focusTitle: "再听一声“鼓点”，看看两步是不是一样",
        why: "目前只有一步，只能知道“这一次多久”，还不知道每一步是不是都差不多。再补一步，才能看节奏稳不稳。",
        cueLabel: "补充标记时只说这一句",
        cueTitle: "继续按“刚碰地、刚离地”来标",
        cueText: "别第一步很严格，第二步突然变松；用同一双眼睛、同一个标准去听下一次“鼓点”。",
        drillSteps: ["补上下一次脚刚碰地 C。", "再补一次脚离地 F 和下一次 C。", "比较两步在地面上待的时间是不是差不多。"],
        integration: "凑齐两步甚至三步后再判断要不要改动作；只有一步时，先别急着给自己下结论。",
        successCriteria: "至少有两整步，而且两步的“在地时间”差不多；如果两步差距在 8% 左右或更小，就说明鼓点比较齐。",
        retest: "再拍一段有 2–4 步的画面，用同样帧率和同样标准补标。",
        sequence: "补齐 C → F → C → 再补一整步 → 比较两声音是不是一样长",
        seekTo: gait.events[gait.events.length - 1]?.t ?? 0,
        caveat: "时间只能告诉你“在地上多久、在空中多久”，不能只凭这一项判断动作好不好。",
      };
    }

    if (gait.contactCv > 0.08) {
      const cue = WINTER_PRINCIPLES.spring;
      return {
        badge: "本次优先改这一个",
        focusTitle: "让每一步像敲同一个鼓点，不要深一脚、浅一脚",
        why: `几步在地面上的时间相差约 ${(gait.contactCv * 100).toFixed(1)}%，就像鼓点时快时慢。先确认不是标记标准变了，再练“轻落地、快弹走”。`,
        cueLabel: "练节奏时只说这一句",
        cueTitle: "脚像碰到热锅，一碰就弹开；每一步声音一样",
        cueText: "别把脚在地面上“按”太久。前脚掌轻轻碰地，膝盖保持弹性，马上弹起；脑子里只听脚底“哒、哒、哒”是不是一个节奏。",
        drillSteps: [
          "先回看相差最大的两步，是不是一次按“刚碰地”、一次按“已经踩实了”。",
          "3×10 次 Pogo/Bounce：像踩小弹簧板，前脚掌一碰就弹，别蹲深。",
          "六六八跑 2 组：高重心、主动前倾，按快 6—慢 6—快 8 步跑；动作稳定后再加跑格 2×30 米。",
        ],
        integration: "充分热身后做 3×20 米轻快节奏跑，走回去再跑；每组只追求“步步一个鼓点”，不要跑到动作散掉才停。",
        successCriteria: `下次同样方法标记，几步之间的差距降到 8% 左右或更小（本次 ${(gait.contactCv * 100).toFixed(1)}%）；要像鼓点变齐，不能靠改标记标准“做出来”。`,
        retest: "同样角度、同样帧率再拍 2–4 步，用完全一样的标准重新标。",
        sequence: "先核对标记 → Pogo/Bounce 3×10 → 六六八跑 2 组 → 同标准复测",
        seekTo: gait.completeEntries[0].contactStart,
        caveat: `发力感觉参考：${cue.source}。如果镜头抖动或标记标准一变再变，先修数据再练动作。`,
      };
    }

    if (gait.averageFlight < 0.08 || gait.averageContact > 0.16) {
      const cue = WINTER_PRINCIPLES.spring;
      return {
        badge: "本次做一次训练实验",
        focusTitle: "试着让脚“轻点就走”，别在地面上赖太久",
        why: `这次脚在地面上平均停 ${formatPreciseSeconds(gait.averageContact)} s，在空中约 ${formatPreciseSeconds(gait.averageFlight)} s。时间长短没有唯一标准，但可以做个小实验：脚弹得更快时，动作会不会更轻、节奏会不会更顺？`,
        cueLabel: "实验时只说这一句",
        cueTitle: "脚掌像踩在弹簧板上，一碰就弹起来",
        cueText: "别把脚掌在地面上“压扁”。想象地面很烫，脚一碰上就马上离开；不是用力蹦高，而是把地面当成蹦床，轻轻一碰就弹走。",
        drillSteps: [
          "3×10 次双脚 Pogo：像踩小弹簧，前脚掌一碰就弹，膝盖别往下坐。",
          "放脚 2×8 次/侧：扶稳、保持髋高，摆动腿做椭圆下摆，脚踝快速归位；不要为了抬膝往后坐。",
          "3×20 米轻快跑：只听“哒哒哒”是否轻快；动作变重就停，不把疲劳带进去。",
        ],
        integration: "这次小实验放在训练前段、身体还轻的时候做；热身后跑 3×20 米，走回恢复，不跟大训练量一起上。",
        successCriteria: "下次再标时，脚在地面上的时间比这次短，或者弹在空中的时间更长，同时几步仍然像一个鼓点、动作不僵硬。",
        retest: "3–7 天后用同样角度和帧率再拍一次相近速度的跑动，按同样标准标记。",
        sequence: "热身 → 弹簧 Pogo 3×10 → 放脚 2×8/侧 → 轻快跑 3×20 米 → 走回恢复 → 同标准复测",
        seekTo: gait.completeEntries[0].contactStart,
        caveat: `发力感觉参考：${cue.source}。脚在地上多久会受速度、鞋和地面影响，这只是训练实验，不是“越短越正确”的死标准。`,
      };
    }

    const cue = WINTER_PRINCIPLES.relax;
    return {
      badge: "本次保持与巩固",
      focusTitle: "这个鼓点已经很稳，先别乱改，把“轻”和“松”带进去",
      why: `这次脚在地面上约 ${formatPreciseSeconds(gait.averageContact)} s，在空中约 ${formatPreciseSeconds(gait.averageFlight)} s，几步之间的节奏也比较齐。现在重点不是“改得更标准”，而是保持这个鼓点，同时跑得更松。`,
      cueLabel: "下一次跑动只说这一句",
      cueTitle: "保持同一个鼓点，下巴松、拳头松、肩膀沉",
      cueText: "把速度想成一条顺流的水，别用耸肩和咬牙去“顶”。保持现在的节奏，只让动作更轻、更松。",
      drillSteps: [
        "先把这次节奏当成“原版”，不要为了看起来更标准，刻意把脚拖长或缩得特别短。",
        "下一次只加一句提示：下巴松、拳头松、肩膀沉，摆臂仍然要快。",
        "跑完比较：时间是不是差不多，但动作听起来更轻、人感觉更松。",
      ],
      integration: "充分热身后做 3×20–30 米放松加速跑，保持现在的“哒哒哒”节奏，每组跑完记下“轻不轻、顺不顺”。",
      successCriteria: "下一次几步之间的节奏仍保持齐（差距约 8% 或更小），同时跑起来更轻、更松、更容易重复。",
      retest: "一周内用同样帧率和角度拍 2–4 步，用同样标准标记，看看鼓点是否还稳。",
      sequence: "热身 → 保持原来鼓点 → 只加“松下巴、松拳头、沉肩” → 再跑 3×20–30 米 → 同标准复测",
      seekTo: gait.completeEntries[0].contactStart,
      caveat: `发力感觉参考：${cue.source}。这只是时间复盘，不能替代专业测力、高速摄像或医学检查。`,
    };
  }

  const SPRINT_PRACTICE_LIBRARY = {
    forwardFall: {
      name: "前倒出步",
      cue: "身体像一块板从脚踝整体前倒，快要失去平衡的瞬间自然出步；不要先弯腰、不要往后坐。",
      dose: "准备活动后 2×4–6 次，先慢后快；重点看出步是否自然、髋部是否打开。",
      fault: "不要弯腰低头或先向前够一大步；站不稳时先缩小前倾幅度。",
      source: "李睿（2020）· 姚俊组“三大法宝”",
    },
    circleArm: {
      name: "弓步画圆式摆臂",
      cue: "弓步站稳、躯干稳定略前倾，两臂贴身体两侧画椭圆：肘向后使力，手掌向后切，再顺势摆到前上方；不要在最高点停住。",
      dose: "2×15 次/侧，先慢后快；没有教练指导不额外加负重。",
      fault: "不要耸肩、只甩前臂，或把手臂摆到前后顶点后停一下再回来。",
      source: "李睿（2020）· 姚俊组“三大法宝”",
    },
    footDrop: {
      name: "放脚",
      cue: "扶稳、髋高且居中，支撑腿站稳；摆动腿从后向前下做椭圆下摆，脚踝快速归位。整个动作尽量保持踝、膝、髋约 90° 的预备关系。",
      dose: "2×8 次/侧，先慢后快，再接 3×15–20 m 轻快跑。",
      fault: "不要为了抬膝往后坐、塌腰或让重心掉下去。",
      source: "李睿（2020）· 姚俊组“三大法宝”",
    },
    sixSixEight: {
      name: "六六八跑",
      cue: "高重心、主动前倾，摆臂像向后切；按快 6 步—慢 6 步—快 8 步跑，“慢”是收节奏，不是垮下来。",
      dose: "先做 2 组，组间充分走回；动作散或节奏乱就停止。",
      fault: "不要只让膝盖以下乱忙；抬膝和落踝要配合，不能出现明显停顿或脱节。",
      source: "李睿（2020）· 姚俊组节奏训练",
    },
    wickets: {
      name: "跑格练习",
      cue: "格子距离按身高和步长调整（案例常用约 1.8–2.5 m）；高重心、向前推，每步都像踩在下一格上方。",
      dose: "2–3×30 m；不要照搬别人的格距，先保证步点自然。",
      fault: "格距太大或太小都不好；不要为了踩格硬跨大步。",
      source: "李睿（2020）· 姚俊组节奏训练",
    },
  };

  const CORRECTION_RECOVERY_NOTE =
    "高强度速度/加速课后先放松走或慢跑，再做动态与静态拉伸；同类型高速课尽量间隔约 48 小时，睡够 8–9 小时。案例组每月安排约 6–8 天休息；恢复不足时不要用“更累”硬顶（李睿 2020；郑雪峰等 2022）。";

  function decorateCorrectionPlan(plan, mode) {
    if (!plan) return plan;
    const signature = `${plan.focusTitle} ${plan.why} ${plan.cueTitle}`;
    const keys = [];
    const add = (key) => {
      if (SPRINT_PRACTICE_LIBRARY[key] && !keys.includes(key) && keys.length < 2) keys.push(key);
    };
    let evidenceNote = "";

    if (mode === "speed") {
      if (/起跑|加速|箭|建立/.test(signature)) {
        add("forwardFall");
        add("wickets");
        evidenceNote =
          "负荷参考（郑雪峰等 2022 引 Haugen 等 2019）：加速课常用 10–50 m、强度 >98%、次间 2–7 分钟、单课约 100–300 m；这是精英训练范围，业余和青少年应减量，不能把力竭当作质量。";
      } else if (/后程|末段|速度|水|保持|僵/.test(signature)) {
        add("sixSixEight");
        add("wickets");
        evidenceNote =
          "负荷参考（郑雪峰等 2022 引 Haugen 等 2019）：最大速度课常用 10–30 m 途中跑、强度 >98%、恢复 4–15 分钟；短跑专项耐力常用 80–150 m、>95%、恢复 8–30 分钟；速度耐力 60–80 m、90–95%、次间 2–4 分钟。上述为精英文献范围，先保证动作质量与恢复。";
      } else {
        add("sixSixEight");
        add("forwardFall");
        evidenceNote =
          "郑雪峰等（2022）强调：ATP-PCr 决定前程加速，糖酵解动员速率影响后半程，训练应以短距离、高强度和适宜间歇为主，不把长期疲劳积累当成训练质量。";
      }
    } else if (mode === "gait") {
      if (/鼓点|节奏|稳定/.test(signature)) {
        add("sixSixEight");
        add("wickets");
        evidenceNote =
          "李睿（2020）记录姚俊组把节奏训练放在一定强度下完成，常用六六八跑、跑格、加速跑，目标是让上肢与下肢更协调并延长保持最高速度的距离；这属于案例训练经验，不是统一处方。";
      } else {
        add("footDrop");
        add("sixSixEight");
        evidenceNote =
          "放脚练习来自姚俊组技术训练案例（李睿 2020）：强调高重心、腿做椭圆下摆和快速归位；案例经验需结合个人水平，不能只凭一次视频决定长期技术风格。";
      }
    } else {
      const poseFrame = selectedPoseFrame();
      if (poseFrame) {
        analyzeJiangsuTechniques(poseFrame, state.poseFrames)
          .filter((item) => item.score >= 2.5)
          .forEach((item) => add(item.key));
        if (!keys.length) add("footDrop");
        if (keys.length < 2) add("sixSixEight");
      } else {
        add("footDrop");
        add("forwardFall");
      }
      evidenceNote =
        "郑雪峰等（2022）总结：短跑推进不只看伸膝，摆动末期积极伸髋、前支撑伸髋和支撑后期踝跖屈共同构成“臀鞭打—踝屈”驱动；膝更多负责保持重心和传力。二维视频看不到肌肉激活和地面反力，这里只把角度当作训练线索。";
    }

    return {
      ...plan,
      methods: keys.map((key) => SPRINT_PRACTICE_LIBRARY[key]),
      recovery: plan.recovery || CORRECTION_RECOVERY_NOTE,
      evidenceNote: plan.evidenceNote || evidenceNote,
    };
  }

  const ELITE_BENCHMARKS = {
    world: {
      label: "世界名将",
      male: [
        { name: "Usain Bolt", country: "牙买加", pb: 9.58, note: "世界纪录" },
        { name: "Tyson Gay", country: "美国", pb: 9.69, note: "世锦赛冠军" },
        { name: "Yohan Blake", country: "牙买加", pb: 9.69, note: "世锦赛冠军" },
        { name: "Asafa Powell", country: "牙买加", pb: 9.72, note: "前世界纪录" },
      ],
      female: [
        { name: "Florence Griffith-Joyner", country: "美国", pb: 10.49, note: "世界纪录" },
        { name: "Elaine Thompson-Herah", country: "牙买加", pb: 10.54, note: "奥运冠军" },
        { name: "Shelly-Ann Fraser-Pryce", country: "牙买加", pb: 10.60, note: "世锦赛冠军" },
        { name: "Carmelita Jeter", country: "美国", pb: 10.64, note: "世锦赛冠军" },
      ],
    },
    asia: {
      label: "亚洲名将",
      male: [
        { name: "苏炳添", country: "中国", pb: 9.83, note: "亚洲纪录" },
        { name: "Femi Ogunode", country: "卡塔尔", pb: 9.91, note: "亚运会冠军" },
        { name: "谢震业", country: "中国", pb: 9.97, note: "中国历史第二" },
        { name: "张培萌", country: "中国", pb: 10.00, note: "中国前纪录" },
      ],
      female: [
        { name: "李雪梅", country: "中国", pb: 10.79, note: "亚洲纪录" },
        { name: "韦永丽", country: "中国", pb: 10.99, note: "亚运会冠军" },
        { name: "葛曼棋", country: "中国", pb: 11.04, note: "亚运会冠军" },
        { name: "Olga Safronova", country: "哈萨克斯坦", pb: 11.09, note: "亚洲名将" },
      ],
    },
    china: {
      label: "中国名将",
      male: [
        { name: "苏炳添", country: "中国", pb: 9.83, note: "全国/亚洲纪录" },
        { name: "谢震业", country: "中国", pb: 9.97, note: "全国历史第二" },
        { name: "张培萌", country: "中国", pb: 10.00, note: "前全国纪录" },
      ],
      female: [
        { name: "李雪梅", country: "中国", pb: 10.79, note: "全国/亚洲纪录" },
        { name: "韦永丽", country: "中国", pb: 10.99, note: "亚运会冠军" },
        { name: "葛曼棋", country: "中国", pb: 11.04, note: "亚运会冠军" },
      ],
    },
    jiangsu: {
      label: "江苏姚俊组案例",
      male: [
        { name: "潘 XX", country: "江苏", pb: 10.22, test100: 10.64, step: 2.03, cadence: 4.63, note: "姚俊组案例" },
        { name: "徐 XX", country: "江苏", pb: 10.21, test100: 10.63, step: 2.02, cadence: 4.66, note: "姚俊组案例" },
        { name: "王 XX", country: "江苏", pb: 10.56, test100: 10.56, step: 1.98, cadence: 4.74, note: "姚俊组案例" },
      ],
      female: [],
    },
  };

  const JIANGSU_GROUP_BENCHMARK = {
    step: (2.03 + 2.02 + 1.98) / 3,
    cadence: (4.63 + 4.66 + 4.74) / 3,
    label: "江苏姚俊组 3 名男子运动员 100 m 测试均值",
    source: "李睿（2020）表 10",
  };

  const BOLT_MEASURED_TECH = {
    athlete: "Usain Bolt",
    event: "2011 Zagreb 100 m 决赛 · 70–90 m 最大速度段",
    source: "Čoh et al. 2018, Kinesiology 50(2):172–180, DOI 10.26582/k.50.2.10",
    kneeMaxFlexion: 145,
    footGroundAtStrike: 19.5,
    brakingPct: 37,
    propulsionPct: 63,
    contactMs: 86,
    flightMs: 145,
    comDropCm: 4.5,
  };

  const ELITE_TECH_PROFILES = {
    world: {
      label: "博尔特实测特征 · 臀鞭打 / 踝屈驱动型",
      short: "70–90 m 最大速度段实测：最大缓冲膝角约 145°，触地足–地角约 19.5°（预跖屈），支撑期制动/推进约 37%/63%。",
      names: "Usain Bolt 2011 Zagreb 70–90 m 高速摄像实测（Čoh et al. 2018）",
      weights: { posture: 0.08, hipDrive: 0.28, kneeElastic: 0.14, braking: 0.2, frontSide: 0.2, foldRecovery: 0.04, arm: 0.06 },
    },
    asia: {
      label: "亚洲名将技术模型 · 前侧节奏型",
      short: "强调前摆膝领先、折叠回收、摆臂连续和节奏控制，让步幅与步频配合而不是单独追一项极限。",
      names: "苏炳添等亚洲名将公开技术讨论提炼（文献模型，非逐帧实测）",
      weights: { posture: 0.1, hipDrive: 0.15, kneeElastic: 0.08, braking: 0.08, frontSide: 0.25, foldRecovery: 0.14, arm: 0.2 },
    },
    china: {
      label: "中国名将技术模型 · 前倾送髋型",
      short: "强调低平快启动、整体前倾与送髋、落脚控制和从起跑到途中跑的节奏衔接。",
      names: "苏炳添、谢震业、张培萌等公开技术路径提炼（文献模型，非逐帧实测）",
      weights: { posture: 0.22, hipDrive: 0.23, kneeElastic: 0.07, braking: 0.16, frontSide: 0.2, foldRecovery: 0.04, arm: 0.08 },
    },
    jiangsu: {
      label: "江苏姚俊组 · 前倒 / 画圆摆臂 / 放脚型",
      short: "以前倒出步打开髋部与向前性、画圆式摆臂保持连续加速、放脚训练高重心椭圆下摆。",
      names: "李睿（2020）记录的江苏省姚俊田径短跑组技术训练案例",
      weights: { posture: 0.2, hipDrive: 0.15, kneeElastic: 0.05, braking: 0.05, frontSide: 0.2, foldRecovery: 0.1, arm: 0.25 },
    },
  };

  function computePoseTechnicalComparison() {
    const frame = selectedPoseFrame();
    if (!frame) return null;
    const angles = frame.angles;
    const ranges = poseReferenceRanges(frame.stage);
    const isAir = ranges.mode === "air";
    const poseFrames = (state.poseFrames.length ? state.poseFrames : [frame]).filter((item) => item?.angles);
    const reliability = angles.reliability || {};
    const relOf = (key) => clamp(reliability[key] ?? angles.overallReliability ?? angles.visibility ?? 1, 0, 1);
    const trustAngle = (key) => relOf(key) >= 0.42;
    const qualityScore = (keys, rawScore) => {
      const list = Array.isArray(keys) ? keys : [keys];
      const averageReliability = list.reduce((sum, key) => sum + relOf(key), 0) / list.length;
      if (averageReliability >= 0.55) return rawScore;
      if (averageReliability >= 0.42) return rawScore * 0.62 + 65 * 0.38;
      return 45;
    };
    const angleRange = (key) => {
      const values = poseFrames
        .filter((item) => clamp(item.angles.reliability?.[key] ?? item.angles.overallReliability ?? 1, 0, 1) >= 0.42)
        .map((item) => item.angles[key])
        .filter((value) => Number.isFinite(value));
      return values.length >= 2 ? Math.max(...values) - Math.min(...values) : null;
    };
    const shoulderRanges = [angleRange("shoulderLeft"), angleRange("shoulderRight")].filter((value) => value !== null);
    const shoulderVariation = shoulderRanges.length
      ? shoulderRanges.reduce((sum, value) => sum + value, 0) / shoulderRanges.length
      : null;

    const posture = qualityScore("torso", rangeScore(angles.torsoLean, ranges.torso, 20));
    const hipDrive = isAir
      ? qualityScore(
          ["otherKnee", "kneeDrive"],
          (rangeScore(angles.otherKnee, ranges.frontKnee, 30) + rangeScore(angles.kneeDriveHeight, ranges.kneeDrive, 0.5)) / 2,
        )
      : qualityScore("hip", rangeScore(angles.hip, ranges.hip, 48));
    const kneeElastic = isAir
      ? qualityScore("otherKnee", rangeScore(angles.otherKnee, ranges.frontKnee, 30))
      : qualityScore("knee", rangeScore(angles.knee, ranges.knee, 34));
    const braking = isAir ? 68 : qualityScore("landing", rangeScore(angles.landingOffset, ranges.landing, 0.34));
    const frontSide = isAir
      ? qualityScore(
          ["otherKnee", "thighSeparation", "kneeDrive"],
          (rangeScore(angles.otherKnee, ranges.frontKnee, 30) +
            rangeScore(angles.thighSeparation, ranges.split, 42) +
            rangeScore(angles.kneeDriveHeight, ranges.kneeDrive, 0.5)) /
            3,
        )
      : qualityScore("thighSeparation", rangeScore(angles.thighSeparation, ranges.split, 42));
    const foldRecovery = isAir
      ? qualityScore(
          ["knee", "kneeDrive", "heelRecovery"],
          (rangeScore(angles.knee, ranges.rearKnee, 34) +
            rangeScore(angles.kneeDriveHeight, ranges.kneeDrive, 0.5) +
            rangeScore(angles.heelRecoveryHeight, ranges.heelRecovery, 0.55)) /
            3,
        )
      : 62;
    const elbowScore = qualityScore("elbow", rangeScore(angles.elbow, ranges.elbow, 38));
    const asymmetryScore =
      angles.armAsymmetry !== null && Number.isFinite(angles.armAsymmetry)
        ? clamp(100 - Math.abs(angles.armAsymmetry) * 2.2, 25, 100)
        : 68;
    const swingScore = shoulderVariation !== null ? clamp(55 + shoulderVariation * 2.2, 35, 100) : 68;
    const arm = qualityScore(
      ["elbow", "elbowLeft", "elbowRight"],
      elbowScore * 0.56 + asymmetryScore * 0.22 + swingScore * 0.22,
    );
    const featureScores = { posture, hipDrive, kneeElastic, braking, frontSide, foldRecovery, arm };
    const features = [
      { key: "posture", label: "躯干整体前倾", value: angles.torsoLean, display: trustAngle("torso") ? `${angles.torsoLean.toFixed(1)}°` : "--（遮挡）", ref: `${ranges.torso[0]}–${ranges.torso[1]}°`, score: posture },
      {
        key: "hipDrive",
        label: isAir ? "前摆送髋 / 膝高" : "支撑髋打开",
        value: isAir ? angles.kneeDriveHeight : angles.hip,
        display: isAir
          ? trustAngle("kneeDrive")
            ? `${angles.kneeDriveHeight.toFixed(2)}×`
            : "--（遮挡）"
          : trustAngle("hip")
            ? `${angles.hip.toFixed(1)}°`
            : "--（遮挡）",
        ref: isAir ? `${ranges.kneeDrive[0].toFixed(2)}–${ranges.kneeDrive[1].toFixed(2)}×` : `${ranges.hip[0]}–${ranges.hip[1]}°`,
        score: hipDrive,
      },
      {
        key: "kneeElastic",
        label: isAir ? "前摆膝打开" : "支撑膝弹性",
        value: isAir ? angles.otherKnee : angles.knee,
        display: trustAngle(isAir ? "otherKnee" : "knee")
          ? `${(isAir ? angles.otherKnee : angles.knee).toFixed(1)}°`
          : "--（遮挡）",
        ref: isAir ? `${ranges.frontKnee[0]}–${ranges.frontKnee[1]}°` : `${ranges.knee[0]}–${ranges.knee[1]}°`,
        score: kneeElastic,
      },
      {
        key: "braking",
        label: isAir ? "空中阶段落脚" : "落脚制动控制",
        value: isAir ? null : angles.landingOffset,
        display: isAir
          ? "不直接评价"
          : trustAngle("landing")
            ? `${angles.landingOffset >= 0 ? "+" : ""}${(angles.landingOffset * 100).toFixed(1)}%`
            : "--（遮挡）",
        ref: isAir ? "腾空/摆动期" : `${Math.round(ranges.landing[0] * 100)}%–${Math.round(ranges.landing[1] * 100)}%`,
        score: braking,
      },
      {
        key: "frontSide",
        label: isAir ? "前侧膝 / 分离" : "大腿分离与剪刀结构",
        value: angles.thighSeparation,
        display: trustAngle("thighSeparation") ? `${angles.thighSeparation.toFixed(1)}°` : "--（遮挡）",
        ref: `${ranges.split[0]}–${ranges.split[1]}°`,
        score: frontSide,
      },
      {
        key: "foldRecovery",
        label: isAir ? "后折 / 脚跟回收" : "后折回收",
        value: isAir ? angles.heelRecoveryHeight : null,
        display: isAir
          ? trustAngle("heelRecovery")
            ? `${angles.heelRecoveryHeight.toFixed(2)}×`
            : "--（遮挡）"
          : "本阶段不直接评价",
        ref: isAir ? `${ranges.heelRecovery[0].toFixed(2)}–${ranges.heelRecovery[1].toFixed(2)}×` : "腾空/摆动再看",
        score: foldRecovery,
      },
      {
        key: "arm",
        label: "摆臂连续性",
        value: angles.elbow,
        display: trustAngle("elbow") && angles.elbow !== null ? `${angles.elbow.toFixed(1)}°` : "可见不足",
        ref: shoulderVariation !== null ? `肘 ${ranges.elbow[0]}–${ranges.elbow[1]}° · 肩变化 ${Math.round(shoulderVariation)}°` : `肘 ${ranges.elbow[0]}–${ranges.elbow[1]}°`,
        score: arm,
      },
    ];
    const similarities = Object.entries(ELITE_TECH_PROFILES)
      .map(([key, profile]) => {
        let weighted = 0;
        let totalWeight = 0;
        Object.entries(profile.weights).forEach(([feature, weight]) => {
          weighted += (featureScores[feature] ?? 65) * weight;
          totalWeight += weight;
        });
        return {
          key,
          label: profile.label,
          short: profile.short,
          names: profile.names,
          similarity: Math.round(clamp(weighted / Math.max(0.001, totalWeight), 0, 100)),
        };
      })
      .sort((a, b) => b.similarity - a.similarity);
    return {
      frame,
      ranges,
      features,
      similarity: similarities,
    };
  }

  function buildPoseTechnicalCompareHtml(tech, selectedRegion, report = false) {
    if (!tech) return "";
    const scoreTone = (score) => (score >= 82 ? "#3f7421" : score >= 65 ? "#8a6a22" : "#a14c35");
    const orderedSimilarity = [...tech.similarity].sort(
      (a, b) =>
        Number(b.key === selectedRegion) - Number(a.key === selectedRegion) || b.similarity - a.similarity,
    );
    if (report) {
      return `<h2 class="section">关节角度与技术风格对照</h2>
        <section style="padding:16px;border:1px solid #dedcd4;border-radius:15px;background:#f7f5ef">
          <p style="margin:0 0 10px;color:#666d63;font-size:10px">${escapeHtml(tech.frame.label)} · ${escapeHtml(tech.ranges.label)}。下面是当前帧关节角与文献技术模型的相似度，不是把某位名将的逐帧角度当成公开真值。</p>
          <div class="table-wrap"><table><thead><tr><th>技术特征</th><th>你的值</th><th>参考方向</th><th>匹配度</th></tr></thead><tbody>
            ${tech.features.map((feature) => `<tr><td>${escapeHtml(feature.label)}</td><td><b>${escapeHtml(feature.display)}</b></td><td>${escapeHtml(feature.ref)}</td><td style="color:${scoreTone(feature.score)};font-weight:800">${Math.round(feature.score)}%</td></tr>`).join("")}
          </tbody></table></div>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:9px;margin-top:12px">
            ${orderedSimilarity.map((item) => `<article style="padding:11px 12px;border:1px solid ${item.key === selectedRegion ? "#7ba334" : "#dedcd4"};border-radius:11px;background:#fff"><span style="color:#7a8077;font-size:8px">${escapeHtml(item.names)}</span><strong style="display:block;margin-top:4px;font-size:12px">${escapeHtml(item.label)}</strong><b style="display:block;margin-top:5px;color:${scoreTone(item.similarity)};font-size:20px">${item.similarity}%</b><small style="display:block;margin-top:4px;color:#7a8077;font-size:9px;line-height:1.5">${escapeHtml(item.short)}</small></article>`).join("")}
          </div>
        </section>`;
    }
    return `
      <div class="benchmark-card">
        <span>POSE ANGLES · 技术特点对照</span>
        <h3>${escapeHtml(tech.frame.label)} · ${escapeHtml(tech.ranges.label)}</h3>
        <p>下面直接比较当前帧关节角与文献技术模型。名将的公开成绩可以精确比较，但没有同口径逐帧关节角数据库，因此这里比较“技术风格”，不伪造某位名将的精确角度。</p>
        <div class="benchmark-metric-list">
          ${tech.features
            .map(
              (feature) => `<div class="benchmark-metric">
                <span>${escapeHtml(feature.label)}</span>
                <strong>${escapeHtml(feature.display)}</strong>
                <small>参考 ${escapeHtml(feature.ref)} · 匹配 ${Math.round(feature.score)}%</small>
              </div>`,
            )
            .join("")}
        </div>
      </div>
      <div class="benchmark-prototypes">
        ${orderedSimilarity
          .map(
            (item) => `<article class="benchmark-prototype${item.key === selectedRegion ? " is-selected" : ""}">
              <span>${escapeHtml(item.names)}</span>
              <h4>${escapeHtml(item.label)}</h4>
              <b>${item.similarity}%</b>
              <p>${escapeHtml(item.short)}</p>
            </article>`,
          )
          .join("")}
      </div>
      <p class="benchmark-caveat">这里比较的是阶段关节角与动作技术：世界“博尔特实测”使用 Čoh 等（2018）公开高速摄像数据；亚洲名将模型（苏炳添等公开技术讨论）和中国名将模型（苏炳添、谢震业、张培萌等技术路径）是文献提炼，不是逐帧实测；江苏姚俊组模型来自训练案例。不会把模型相似度写成某位名将本人的精确角度。</p>
    `;
  }

  function buildBoltMeasuredCompareHtml(tech, report = false) {
    if (!tech) return "";
    const frame = tech.frame;
    const angles = frame.angles;
    const ranges = tech.ranges;
    const reliability = angles.reliability || {};
    const reliable = (key) => clamp(reliability[key] ?? angles.overallReliability ?? 1, 0, 1) >= 0.42;
    const isAir = ranges.mode === "air";
    const kneeComparable =
      !isAir && reliable("knee") && ["contact", "support", "manual"].includes(frame.stage);
    const kneeValue = kneeComparable ? angles.knee : null;
    const kneeDelta = kneeValue !== null ? kneeValue - BOLT_MEASURED_TECH.kneeMaxFlexion : null;
    const footComparable =
      !isAir && reliable("footAngle") && ["contact", "manual"].includes(frame.stage);
    const footValue = footComparable ? Math.abs(angles.footAngle) : null;
    const footDelta = footValue !== null ? footValue - BOLT_MEASURED_TECH.footGroundAtStrike : null;
    const landingComparable = !isAir && reliable("landing");
    const landingValue = landingComparable ? angles.landingOffset * 100 : null;
    const rows = [
      {
        label: "最大缓冲膝角（支撑下沉）",
        bolt: `约 ${BOLT_MEASURED_TECH.kneeMaxFlexion}°`,
        yours: kneeValue !== null ? `${kneeValue.toFixed(1)}°` : "--",
        note:
          kneeDelta !== null
            ? `与博尔特实测相差 ${formatSignedNumber(kneeDelta, 1)}°；你的当前阶段是“${ranges.label}”，仅做近似对照。`
            : isAir
              ? "当前是腾空/摆动帧，不能与支撑最大缓冲膝角直接比较。"
              : "当前支撑膝关键点遮挡或阶段不适合比较。",
      },
      {
        label: "触地足–地角（预跖屈）",
        bolt: `${BOLT_MEASURED_TECH.footGroundAtStrike}°`,
        yours: footValue !== null ? `${footValue.toFixed(1)}°` : "--",
        note:
          footDelta !== null
            ? `与博尔特实测相差 ${formatSignedNumber(footDelta, 1)}°。视频用脚跟–脚尖斜率近似，足部关键点定义与论文不同。`
            : "只有触地帧且脚跟/脚尖清晰时才比较；当前帧不能直接对照。",
      },
      {
        label: "支撑期制动控制",
        bolt: `制动 ${BOLT_MEASURED_TECH.brakingPct}% / 推进 ${BOLT_MEASURED_TECH.propulsionPct}%`,
        yours: landingValue !== null ? `落脚偏移 ${landingValue >= 0 ? "+" : ""}${landingValue.toFixed(1)}%` : "--",
        note:
          landingValue !== null
            ? "论文用重心相对踝的位置划分制动/推进时间；本工具没有测力台和三维重心，只用落脚偏移判断“是否伸得太前、增加刹车需求”，不能换算成百分比。"
            : "当前帧没有可靠的落脚偏移；不能与博尔特的制动比例直接比较。",
      },
    ];
    if (report) {
      return `<h2 class="section">博尔特具名实测关节技术对照</h2>
        <section style="padding:16px;border:1px solid #dedcd4;border-radius:15px;background:#fff6e8">
          <p style="margin:0 0 10px;color:#705b4d;font-size:10px">${escapeHtml(BOLT_MEASURED_TECH.event)}；来源：${escapeHtml(BOLT_MEASURED_TECH.source)}。博尔特数据来自 300 Hz 高速摄像与二维人体模型，与你的一次手机视频不是同一测量系统。</p>
          <div class="table-wrap"><table><thead><tr><th>关节/技术量</th><th>博尔特实测</th><th>你的当前帧</th><th>说明</th></tr></thead><tbody>
            ${rows.map((row) => `<tr><td>${escapeHtml(row.label)}</td><td><b>${escapeHtml(row.bolt)}</b></td><td><b>${escapeHtml(row.yours)}</b></td><td>${escapeHtml(row.note)}</td></tr>`).join("")}
          </tbody></table></div>
          <p style="margin:9px 0 0;color:#8a6d59;font-size:9px">其他实测背景：触地 ${BOLT_MEASURED_TECH.contactMs} ms、腾空 ${BOLT_MEASURED_TECH.flightMs} ms、重心垂直起伏 ${BOLT_MEASURED_TECH.comDropCm} cm。这里仅作为技术背景，不与手机单帧数据混比。</p>
        </section>`;
    }
    return `
      <div class="benchmark-card">
        <span>NAMED ATHLETE MEASURED · USAIN BOLT</span>
        <h3>博尔特实测关节技术 vs 你的当前帧</h3>
        <p>70–90 m 最大速度段，300 Hz 高速摄像实测。它提供真实具名技术数据，但测量系统和阶段仍与手机视频不同，只比较技术方向。</p>
        <div class="benchmark-metric-list">
          ${rows
            .map(
              (row) => `<div class="benchmark-metric">
                <span>${escapeHtml(row.label)}</span>
                <strong>${escapeHtml(row.yours)}</strong>
                <small>博尔特 ${escapeHtml(row.bolt)} · ${escapeHtml(row.note)}</small>
              </div>`,
            )
            .join("")}
        </div>
        <p class="correction-caveat" style="margin-top:10px">来源：${escapeHtml(BOLT_MEASURED_TECH.source)}。其他实测背景：触地 ${BOLT_MEASURED_TECH.contactMs} ms、腾空 ${BOLT_MEASURED_TECH.flightMs} ms、重心垂直起伏 ${BOLT_MEASURED_TECH.comDropCm} cm；仅作背景，不与手机单帧混比。</p>
      </div>
    `;
  }

  function getBenchmarkRoster(region, sex) {
    return ELITE_BENCHMARKS[region]?.[sex] || [];
  }

  function getCurrentModelSnapshot() {
    const a = state.analysis;
    if (!a) return null;
    let cadence = a.cadence;
    let gait = null;
    if (state.analysisMode === "gait") {
      gait = computeGaitMetrics();
      cadence = gait.cadence;
    }
    const stepData = computePoseStepLengths();
    const stepValues = stepData.steps.map((step) => step.meters).filter((value) => Number.isFinite(value));
    const stepLength = stepValues.length
      ? stepValues.reduce((sum, value) => sum + value, 0) / stepValues.length
      : null;
    const poseFrame = state.analysisMode === "pose" ? selectedPoseFrame() : null;
    const poseEvaluation = poseFrame ? evaluatePoseFrame(poseFrame, state.poseFrames) : null;
    return {
      mode: state.analysisMode,
      distance: a.distance,
      completed: a.completed,
      averageSpeed: a.completed ? a.averageSpeed : null,
      peakSpeed: a.peak?.speed ?? null,
      accelRate: a.accelRate ?? null,
      retention: a.retention ?? null,
      cadence: Number.isFinite(cadence) ? cadence : null,
      stepLength,
      stepCount: stepValues.length,
      poseScore: poseEvaluation?.score ?? null,
      contact: gait?.averageContact ?? null,
      flight: gait?.averageFlight ?? null,
    };
  }

  function formatSignedNumber(value, digits = 2) {
    if (!Number.isFinite(value)) return "--";
    return `${value >= 0 ? "+" : ""}${value.toFixed(digits)}`;
  }

  function renderBenchmarkPanelLegacy() {
    if (!els.benchmarkBody || !state.analysis) return;
    const region = ELITE_BENCHMARKS[state.benchmarkRegion] ? state.benchmarkRegion : "world";
    const sex = state.benchmarkSex === "female" ? "female" : "male";
    const sexLabel = sex === "female" ? "女子" : "男子";
    const group = ELITE_BENCHMARKS[region];
    const roster = getBenchmarkRoster(region, sex);
    const snapshot = getCurrentModelSnapshot();
    const userPb = Number.isFinite(state.benchmarkPb) && state.benchmarkPb >= 8 && state.benchmarkPb <= 30
      ? state.benchmarkPb
      : null;

    $$("button[data-benchmark-region]", els.benchmarkRegionTabs).forEach((button) => {
      const active = button.dataset.benchmarkRegion === region;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    $$("button[data-benchmark-sex]", els.benchmarkSexTabs).forEach((button) => {
      const active = button.dataset.benchmarkSex === sex;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    if (document.activeElement !== els.benchmarkPbInput) {
      els.benchmarkPbInput.value = userPb !== null ? userPb.toFixed(2) : "";
    }
    els.benchmarkNote.textContent = `${group.label} · ${sexLabel} · ${roster.length || 0} 条同口径数据`;
    const poseTech = computePoseTechnicalComparison();
    const poseTechHtml = poseTech
      ? buildPoseTechnicalCompareHtml(poseTech, region)
      : `<div class="benchmark-card">
          <span>POSE ANGLES · 技术特点对照</span>
          <h3>先识别一个姿态关键帧，再做关节角技术特点对比</h3>
          <p>当前模式还没有可用的二维人体姿态。切换到“姿态角度分析”，识别当前帧或逐帧跟踪后，这里会显示你的阶段关节角，并与世界精英臀鞭打型、亚洲前侧节奏型、中国前倾送髋型、江苏姚俊组技术型做特征相似度对照。</p>
        </div>`;

    if (!roster.length) {
      els.benchmarkBody.innerHTML = `
        ${poseTechHtml}
        <div class="benchmark-card">
          <span>NO MATCHED DATA</span>
          <h3>${escapeHtml(group.label)}暂无${sexLabel}同口径数据</h3>
          <p>李睿（2020）论文中的步长、步频和 100 m 测试数据来自姚俊组 3 名男子运动员，没有提供女子组对应表。可切换到“男子”查看，或选择“中国 / 亚洲 / 世界”女子标杆。</p>
        </div>
        <p class="benchmark-caveat">不会用男子数据代替女子常模，也不会虚构论文中没有的数据。</p>
      `;
      return;
    }

    const best = roster.reduce((winner, athlete) => (athlete.pb < winner.pb ? athlete : winner), roster[0]);
    const nearest = userPb !== null
      ? roster.reduce((closest, athlete) =>
          Math.abs(athlete.pb - userPb) < Math.abs(closest.pb - userPb) ? athlete : closest,
        )
      : null;
    const pbGap = userPb !== null ? userPb - best.pb : null;
    const nearestGap = userPb !== null && nearest ? userPb - nearest.pb : null;
    const groupStepMean = JIANGSU_GROUP_BENCHMARK.step;
    const groupCadenceMean = JIANGSU_GROUP_BENCHMARK.cadence;
    const stepDelta = Number.isFinite(snapshot.stepLength) ? snapshot.stepLength - groupStepMean : null;
    const cadenceDelta = Number.isFinite(snapshot.cadence) ? snapshot.cadence - groupCadenceMean : null;
    const combinedSpeed =
      Number.isFinite(snapshot.stepLength) && Number.isFinite(snapshot.cadence)
        ? snapshot.stepLength * snapshot.cadence
        : null;
    const groupCombinedSpeed = groupStepMean * groupCadenceMean;

    const modeLabel =
      snapshot.mode === "pose" ? "姿态模型" : snapshot.mode === "gait" ? "移动跟拍步态模型" : "固定机位速度模型";
    const snapshotHtml = `
      <div class="benchmark-card is-primary">
        <span>YOUR CURRENT MODEL</span>
        <h3>${modeLabel}${snapshot.poseScore !== null ? ` · 结构分 ${snapshot.poseScore}` : ""}</h3>
        <p>${
          snapshot.completed && Math.abs(snapshot.distance - 100) < 0.01
            ? "当前视频已按 100 m 标定，平均速度可与 100 m 成绩的平均速度做近似比较。"
            : `当前标定距离为 ${snapshot.distance} m；不会把其他距离的平均速度直接冒充 100 m 成绩。`
        }</p>
        <div class="benchmark-metric-list">
          <div class="benchmark-metric"><span>峰值速度</span><strong>${snapshot.peakSpeed !== null ? snapshot.peakSpeed.toFixed(2) : "--"} m/s</strong><small>视频轨迹估算</small></div>
          <div class="benchmark-metric"><span>当前距离均速</span><strong>${snapshot.averageSpeed !== null ? snapshot.averageSpeed.toFixed(2) : "--"} m/s</strong><small>${snapshot.completed ? `${snapshot.distance} m 有效位移` : "未检测完整冲线"}</small></div>
          <div class="benchmark-metric"><span>最大加速</span><strong>${snapshot.accelRate !== null ? snapshot.accelRate.toFixed(2) : "--"} m/s²</strong><small>估算值</small></div>
          <div class="benchmark-metric"><span>末段保持率</span><strong>${snapshot.retention !== null ? `${Math.round(snapshot.retention * 100)}%` : "--"}</strong><small>末速 / 峰值</small></div>
          <div class="benchmark-metric"><span>步频</span><strong>${snapshot.cadence !== null ? snapshot.cadence.toFixed(2) : "--"} 步/s</strong><small>${snapshot.mode === "gait" ? "由触地间隔计算" : "由画面周期估算"}</small></div>
          <div class="benchmark-metric"><span>平均步长</span><strong>${snapshot.stepLength !== null ? snapshot.stepLength.toFixed(3) : "--"} m</strong><small>${snapshot.stepLength !== null ? `${snapshot.stepCount} 个相邻触地` : "需姿态触地关键帧 + 比例尺"}</small></div>
        </div>
      </div>
    `;

    const rosterHtml = roster
      .map(
        (athlete) => `<article class="benchmark-athlete${nearest?.name === athlete.name ? " is-nearest" : ""}">
          ${nearest?.name === athlete.name ? "<em>与你最接近</em>" : ""}
          <span>${escapeHtml(athlete.country)} · ${escapeHtml(athlete.note)}</span>
          <strong>${escapeHtml(athlete.name)}</strong>
          <b>${athlete.pb.toFixed(2)} s</b>
          <small>100 m 平均速度 ${(100 / athlete.pb).toFixed(2)} m/s</small>
          ${
            athlete.step
              ? `<small>论文测试 ${athlete.test100.toFixed(2)} s · 步长 ${athlete.step.toFixed(2)} m · 步频 ${athlete.cadence.toFixed(2)} 步/s</small>`
              : ""
          }
        </article>`,
      )
      .join("");

    const rosterCard = `
      <div class="benchmark-card">
        <span>${escapeHtml(group.label.toUpperCase())} · ${sexLabel}</span>
        <h3>${userPb !== null && nearest ? `你的 100 m PB ${userPb.toFixed(2)} s，最接近 ${escapeHtml(nearest.name)}` : "输入你的 100 m 最好成绩即可计算差距"}</h3>
        <p>${
          userPb !== null
            ? `与组内最好成绩 ${best.pb.toFixed(2)} s 相差 ${formatSignedNumber(pbGap, 2)} s；与最接近的 ${nearest.name} 相差 ${formatSignedNumber(nearestGap, 2)} s。PB 比较只代表比赛成绩层级，不代表动作结构完全相同。`
            : "100 m 最好成绩是公开、同口径的个人比赛指标；动作角度、触地时间和力量数据并没有同样完整的公开名将数据库。"
        }</p>
        <div class="benchmark-roster">${rosterHtml}</div>
      </div>
    `;

    const stepCompareText =
      stepDelta !== null
        ? `当前平均步长 ${snapshot.stepLength.toFixed(3)} m，比 ${JIANGSU_GROUP_BENCHMARK.label} ${groupStepMean.toFixed(2)} m ${stepDelta >= 0 ? "高" : "低"} ${Math.abs(stepDelta).toFixed(3)} m（${formatSignedNumber((stepDelta / groupStepMean) * 100, 1)}%）。`
        : "当前还没有可换算为米的相邻触地步长。请先切到移动跟拍步态标记完整步态，再在姿态模式提取触地关键帧并设定比例尺。";
    const cadenceCompareText =
      cadenceDelta !== null
        ? `当前步频 ${snapshot.cadence.toFixed(2)} 步/s，比论文组均值 ${groupCadenceMean.toFixed(2)} 步/s ${cadenceDelta >= 0 ? "高" : "低"} ${Math.abs(cadenceDelta).toFixed(2)} 步/s（${formatSignedNumber((cadenceDelta / groupCadenceMean) * 100, 1)}%）。`
        : "当前视频没有可用的步频估算；请确保人物在画面中清晰、固定机位且没有严重镜头平移。";

    const compareCards = `
      <div class="benchmark-compare-grid">
        <article class="benchmark-compare-card">
          <span>STEP LENGTH · 同口径案例</span>
          <h4>步长对比</h4>
          <p>${stepCompareText}</p>
          <small>来源：${JIANGSU_GROUP_BENCHMARK.source}。论文数据为 100 m 测试均值，单个视频片段和比例尺误差会影响直接可比性。</small>
        </article>
        <article class="benchmark-compare-card">
          <span>CADENCE · 同口径案例</span>
          <h4>步频对比</h4>
          <p>${cadenceCompareText}</p>
          <small>步频来自速度模式画面周期估算或步态触地间隔；不同测速方式和不同跑速阶段不能当作完全相同指标。</small>
        </article>
        <article class="benchmark-compare-card">
          <span>STEP × CADENCE</span>
          <h4>步长与步频配合</h4>
          <p>${
            combinedSpeed !== null
              ? `按当前步长 × 步频估算约 ${combinedSpeed.toFixed(2)} m/s；论文组均值为约 ${groupCombinedSpeed.toFixed(2)} m/s。两者乘积受跑速阶段影响，不能直接当成 100 m 平均速度。`
              : `论文组的平均配合约为 ${groupStepMean.toFixed(2)} m × ${groupCadenceMean.toFixed(2)} 步/s ≈ ${groupCombinedSpeed.toFixed(2)} m/s；当前还缺步长或步频，暂不计算你的乘积。`
          }</p>
          <small>姚俊组经验强调步长与步频协调，而不是单独追求某一项极限；这里用乘积帮助检查两者是否配合。</small>
        </article>
        <article class="benchmark-compare-card">
          <span>100 M PERFORMANCE</span>
          <h4>100 m 成绩差距</h4>
          <p>${
            userPb !== null
              ? `你的输入成绩 ${userPb.toFixed(2)} s。${group.label}${sexLabel}最好成绩 ${best.pb.toFixed(2)} s，均值 ${(roster.reduce((sum, athlete) => sum + athlete.pb, 0) / roster.length).toFixed(2)} s。`
              : "在上方输入你的 100 m 最好成绩后，可显示与组内最好成绩、均值和最接近名将的秒数差距。"
          }</p>
          <small>成绩比较只适用于 100 m 正式计时；视频估速、手计时和电子计时不可直接混用。</small>
        </article>
      </div>
    `;

    els.benchmarkBody.innerHTML = `
      ${poseTechHtml}
      <div class="benchmark-summary">${snapshotHtml}${rosterCard}</div>
      ${compareCards}
      <p class="benchmark-caveat">同口径限制：世界/亚洲/中国名将的公开资料可可靠提供 100 m 成绩与纪录；当前没有公开、统一采样方式的“名将本人二维关节角、触地时间、地面反力”数据库，所以关节角部分比较的是文献提炼的技术模型和风格相似度，不会伪造博尔特、苏炳添等名将的精确角度。李睿（2020）额外提供姚俊组男子 100 m 测试的步长与步频，供动作模型参考。</p>
    `;
  }

  function buildBenchmarkReportLegacy() {
    const snapshot = getCurrentModelSnapshot();
    if (!snapshot) return "";
    const regionKey = ELITE_BENCHMARKS[state.benchmarkRegion] ? state.benchmarkRegion : "world";
    const sex = state.benchmarkSex === "female" ? "female" : "male";
    const group = ELITE_BENCHMARKS[regionKey];
    const roster = getBenchmarkRoster(regionKey, sex);
    const userPb = Number.isFinite(state.benchmarkPb) && state.benchmarkPb >= 8 && state.benchmarkPb <= 30
      ? state.benchmarkPb
      : null;
    const best = roster.length ? roster.reduce((winner, athlete) => (athlete.pb < winner.pb ? athlete : winner), roster[0]) : null;
    const rosterRows = roster
      .map(
        (athlete) => `<tr><td>${escapeHtml(athlete.name)}</td><td>${escapeHtml(athlete.country)}</td><td>${athlete.pb.toFixed(2)} s</td><td>${(100 / athlete.pb).toFixed(2)} m/s</td><td>${
          athlete.step ? `步长 ${athlete.step.toFixed(2)} m / 步频 ${athlete.cadence.toFixed(2)} 步/s` : escapeHtml(athlete.note)
        }</td></tr>`,
      )
      .join("");
    const stepText = Number.isFinite(snapshot.stepLength)
      ? `${snapshot.stepLength.toFixed(3)} m（论文组均值 ${JIANGSU_GROUP_BENCHMARK.step.toFixed(2)} m）`
      : "--（需姿态触地关键帧与比例尺）";
    const cadenceText = Number.isFinite(snapshot.cadence)
      ? `${snapshot.cadence.toFixed(2)} 步/s（论文组均值 ${JIANGSU_GROUP_BENCHMARK.cadence.toFixed(2)} 步/s）`
      : "--";
    const poseTech = computePoseTechnicalComparison();
    const poseTechHtml = poseTech
      ? buildPoseTechnicalCompareHtml(poseTech, regionKey, true)
      : `<h2 class="section">关节角度与技术风格对照</h2><p style="color:#7a8077;font-size:10px">本报告导出时尚未识别姿态关键帧，因此没有生成关节角技术风格相似度。</p>`;
    return `${poseTechHtml}<h2 class="section">精英标杆与成绩对照</h2>
      <section style="padding:16px;border:1px solid #dedcd4;border-radius:15px;background:#f7f5ef">
        <h3 style="margin:0 0 8px;font-size:16px">你的当前模型</h3>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(150px,1fr));gap:8px">
          <div style="padding:10px;border:1px solid #dedcd4;border-radius:10px;background:#fff"><small>峰值速度</small><strong style="display:block;font-size:17px">${snapshot.peakSpeed !== null ? `${snapshot.peakSpeed.toFixed(2)} m/s` : "--"}</strong></div>
          <div style="padding:10px;border:1px solid #dedcd4;border-radius:10px;background:#fff"><small>当前距离均速</small><strong style="display:block;font-size:17px">${snapshot.averageSpeed !== null ? `${snapshot.averageSpeed.toFixed(2)} m/s` : "--"}</strong></div>
          <div style="padding:10px;border:1px solid #dedcd4;border-radius:10px;background:#fff"><small>步长</small><strong style="display:block;font-size:17px">${escapeHtml(stepText)}</strong></div>
          <div style="padding:10px;border:1px solid #dedcd4;border-radius:10px;background:#fff"><small>步频</small><strong style="display:block;font-size:17px">${escapeHtml(cadenceText)}</strong></div>
          <div style="padding:10px;border:1px solid #dedcd4;border-radius:10px;background:#fff"><small>100 m 最好成绩</small><strong style="display:block;font-size:17px">${userPb !== null ? `${userPb.toFixed(2)} s` : "未输入"}</strong></div>
        </div>
        <h3 style="margin:16px 0 8px;font-size:16px">${escapeHtml(group.label)} · ${sex === "female" ? "女子" : "男子"}</h3>
        ${
          roster.length
            ? `<div class="table-wrap"><table><thead><tr><th>运动员</th><th>代表</th><th>100 m PB</th><th>100 m 均速</th><th>备注/论文模型</th></tr></thead><tbody>${rosterRows}</tbody></table></div>
               ${
                 userPb !== null && best
                   ? `<p style="margin:9px 0 0;color:#555d53;font-size:10px"><b>成绩差距：</b>你的输入成绩与组内最好成绩 ${best.pb.toFixed(2)} s 相差 ${formatSignedNumber(userPb - best.pb, 2)} s。</p>`
                   : ""
               }`
            : `<p style="margin:0;color:#7a8077;font-size:10px">该区域所选性别组没有论文同口径数据。</p>`
        }
        <p style="margin:10px 0 0;color:#7a8077;font-size:9px">同口径限制：名将公开成绩可比较；步长/步频只与李睿（2020）江苏姚俊组男子 100 m 测试均值比较。没有公开统一采样方式的名将二维关节角/触地时间数据库，本报告不伪造这些数据。</p>
      </section>`;
  }

  const TECHNIQUE_FEATURE_ADVICE = {
    posture: "保持耳—肩—髋—踝一条斜线；前倾来自脚踝整体前倒，不是弯腰。",
    hipDrive: "别只想着蹬直膝：摆动末段先把大腿带下来，支撑时让臀腿把身体送向前。",
    kneeElastic: "膝别锁死也别压扁，像弹簧轻压一下马上回弹，脚一沾地就弹走。",
    braking: "落脚别伸到前面踩刹车，脚回到身体下方后再向后扒地。",
    frontSide: "前摆膝先领先，后腿折叠回收，两条腿像剪刀一样一前一后打开。",
    foldRecovery: "脚跟先向臀部收近，腿像折叠尺变短，再把膝盖向前送出去。",
    arm: "试试弓步画圆式摆臂：肘向后使力、手掌向后切，再回到前上方，最高点不要停顿。",
  };

  function buildStepCadenceCompareHtml(snapshot) {
    if (!snapshot) return "";
    const groupStepMean = JIANGSU_GROUP_BENCHMARK.step;
    const groupCadenceMean = JIANGSU_GROUP_BENCHMARK.cadence;
    const stepDelta = Number.isFinite(snapshot.stepLength) ? snapshot.stepLength - groupStepMean : null;
    const cadenceDelta = Number.isFinite(snapshot.cadence) ? snapshot.cadence - groupCadenceMean : null;
    const combinedSpeed =
      Number.isFinite(snapshot.stepLength) && Number.isFinite(snapshot.cadence)
        ? snapshot.stepLength * snapshot.cadence
        : null;
    const groupCombinedSpeed = groupStepMean * groupCadenceMean;
    return `
      <div class="benchmark-compare-grid">
        <article class="benchmark-compare-card">
          <span>STEP LENGTH · 动作技术指标</span>
          <h4>平均步长</h4>
          <p>${
            stepDelta !== null
              ? `当前 ${snapshot.stepLength.toFixed(3)} m，论文组均值 ${groupStepMean.toFixed(2)} m，相差 ${formatSignedNumber(stepDelta, 3)} m（${formatSignedNumber((stepDelta / groupStepMean) * 100, 1)}%）。`
              : "当前还没有可换算为米的相邻触地步长。先在移动跟拍步态标出完整步态，再到姿态模式提取触地关键帧并设置比例尺。"
          }</p>
          <small>来源：${JIANGSU_GROUP_BENCHMARK.source}。这是技术案例均值，不是成绩排名。</small>
        </article>
        <article class="benchmark-compare-card">
          <span>CADENCE · 动作技术指标</span>
          <h4>步频</h4>
          <p>${
            cadenceDelta !== null
              ? `当前 ${snapshot.cadence.toFixed(2)} 步/s，论文组均值 ${groupCadenceMean.toFixed(2)} 步/s，相差 ${formatSignedNumber(cadenceDelta, 2)} 步/s（${formatSignedNumber((cadenceDelta / groupCadenceMean) * 100, 1)}%）。`
              : "当前没有可用步频估算；请使用固定机位、人物清晰且无严重镜头平移的视频。"
          }</p>
          <small>步频来自画面周期或触地间隔估算，和论文 100 m 测试口径并不完全等价。</small>
        </article>
        <article class="benchmark-compare-card">
          <span>STEP × CADENCE · 配合方式</span>
          <h4>步长与步频是否配合</h4>
          <p>${
            combinedSpeed !== null
              ? `当前步长 × 步频约 ${combinedSpeed.toFixed(2)} m/s；论文组均值约 ${groupCombinedSpeed.toFixed(2)} m/s。`
              : `论文组均值约 ${groupStepMean.toFixed(2)} m × ${groupCadenceMean.toFixed(2)} 步/s ≈ ${groupCombinedSpeed.toFixed(2)} m/s；当前还缺步长或步频。`
          }</p>
          <small>姚俊组的重点是步长与步频协调，而不是单独把某一项推到极限；乘积只用来观察配合，不当作 100 m 成绩。</small>
        </article>
      </div>
    `;
  }

  function buildSelectedProfileDetailHtml(poseTech, selectedRegion) {
    const profile = ELITE_TECH_PROFILES[selectedRegion];
    if (!profile) return "";
    const selected = poseTech.similarity.find((item) => item.key === selectedRegion);
    const featureMap = new Map(poseTech.features.map((feature) => [feature.key, feature]));
    const ordered = Object.entries(profile.weights)
      .sort((a, b) => b[1] - a[1])
      .map(([key, weight]) => ({ feature: featureMap.get(key), weight }))
      .filter((item) => item.feature);
    return `
      <div class="benchmark-profile-detail">
        <div class="benchmark-profile-head">
          <div>
            <span>当前对照技术模型 · ${escapeHtml(profile.names)}</span>
            <h3>${escapeHtml(profile.label)} · ${selected?.similarity ?? "--"}%</h3>
            <p>${escapeHtml(profile.short)}</p>
          </div>
          <b>${selected?.similarity ?? "--"}%</b>
        </div>
        <div class="benchmark-trait-grid">
          ${ordered
            .map(({ feature, weight }) => {
              const tone = feature.score >= 82 ? "match" : feature.score >= 65 ? "partial" : "gap";
              const label = tone === "match" ? "特点接近" : tone === "partial" ? "部分接近" : "需要调整";
              return `<article class="benchmark-trait is-${tone}">
                <div><span>${escapeHtml(feature.label)}</span><em>${label}</em></div>
                <strong>${escapeHtml(feature.display)}</strong>
                <small>参考 ${escapeHtml(feature.ref)} · 权重 ${Math.round(weight * 100)}%</small>
                <p>${escapeHtml(TECHNIQUE_FEATURE_ADVICE[feature.key] || "")}</p>
              </article>`;
            })
            .join("")}
        </div>
      </div>
    `;
  }

  function renderBenchmarkPanel() {
    if (!els.benchmarkBody || !state.analysis) return;
    const region = ELITE_TECH_PROFILES[state.benchmarkRegion] ? state.benchmarkRegion : "world";
    const profile = ELITE_TECH_PROFILES[region];
    const poseTech = computePoseTechnicalComparison();
    const selected = poseTech?.similarity.find((item) => item.key === region);
    $$("button[data-benchmark-region]", els.benchmarkRegionTabs).forEach((button) => {
      const active = button.dataset.benchmarkRegion === region;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    els.benchmarkNote.textContent = `${profile.label}${selected ? ` · 技术特点匹配 ${selected.similarity}%` : " · 等待姿态关键帧"}`;
    const boltHtml = region === "world" && poseTech ? buildBoltMeasuredCompareHtml(poseTech) : "";
    if (!poseTech) {
      els.benchmarkBody.innerHTML = `
        <div class="benchmark-card">
          <span>POSE ANGLES · 动作技术特点</span>
          <h3>先识别一个姿态关键帧，再做动作技术特点匹配</h3>
          <p>当前还没有可用的人体姿态。切换到“姿态角度分析”，识别当前帧或开启逐帧跟踪后，系统会逐项比较你的躯干前倾、送髋、膝弹性、落脚、折叠回收和摆臂连续性，并计算与世界、亚洲、中国、江苏姚俊组技术模型的相似度。</p>
        </div>
        <p class="benchmark-caveat">本面板只做关节角与动作技术特点匹配，不按成绩或速度排名。世界模型包含博尔特 70–90 m 最大速度段的公开实测关节技术；亚洲、中国与江苏部分明确标为文献技术模型。</p>
      `;
      return;
    }
    els.benchmarkBody.innerHTML = `
      ${buildPoseTechnicalCompareHtml(poseTech, region)}
      ${boltHtml}
      ${buildSelectedProfileDetailHtml(poseTech, region)}
      <p class="benchmark-caveat">本面板只比较关节角与动作技术特点，不做成绩或速度匹配。世界“博尔特实测”来自 Čoh 等（2018）300 Hz 高速摄像；亚洲、中国、江苏没有同口径公开逐帧关节表，因此标为文献技术模型，不伪造某位名将的精确角度。</p>
    `;
  }

  function buildBenchmarkReportHtml() {
    if (!state.analysis) return "";
    const region = ELITE_TECH_PROFILES[state.benchmarkRegion] ? state.benchmarkRegion : "world";
    const poseTech = computePoseTechnicalComparison();
    if (!poseTech) {
      return `<h2 class="section">动作技术特点匹配</h2><p style="color:#7a8077;font-size:10px">本报告导出时尚未识别姿态关键帧，因此未生成关节角技术特点相似度。</p>`;
    }
    return `${buildPoseTechnicalCompareHtml(poseTech, region, true)}
      ${region === "world" ? buildBoltMeasuredCompareHtml(poseTech, true) : ""}
      <section style="padding:16px;border:1px solid #dedcd4;border-radius:15px;background:#f7f5ef;margin-top:10px">
        <h3 style="margin:0 0 8px;font-size:16px">当前对照：${escapeHtml(ELITE_TECH_PROFILES[region].label)}</h3>
        <p style="margin:0;color:#5f665d;font-size:10px;line-height:1.65">${escapeHtml(ELITE_TECH_PROFILES[region].short)}</p>
        <p style="margin:8px 0 0;color:#7a8077;font-size:9px">本部分只比较关节角和动作技术特点，不做成绩或速度匹配。</p>
      </section>`;
  }

  function getCorrectionPlan() {
    if (!state.analysis) return null;
    if (state.analysisMode === "gait") {
      return decorateCorrectionPlan(buildGaitCorrectionPlan(computeGaitMetrics()), "gait");
    }
    if (state.analysisMode === "pose") {
      return decorateCorrectionPlan(buildPoseCorrectionPlan(), "pose");
    }
    return decorateCorrectionPlan(buildSpeedCorrectionPlan(state.analysis), "speed");
  }

  function renderCorrectionPlan() {
    if (!els.correctionBody) return;
    if (
      state.analysisMode === "pose" &&
      state.poseFrameTracking &&
      performance.now() - state.correctionRenderAt < 320
    ) {
      window.clearTimeout(state.correctionTimer);
      state.correctionTimer = window.setTimeout(renderCorrectionPlan, 320);
      return;
    }
    state.correctionRenderAt = performance.now();
    const plan = getCorrectionPlan();
    if (!plan) {
      els.correctionBody.innerHTML = "";
      return;
    }
    els.correctionNote.textContent = plan.badge;
    const stepsHtml = plan.drillSteps
      .map((step, index) => `<li><b>${index + 1}</b><span>${escapeHtml(step)}</span></li>`)
      .join("");
    els.correctionBody.innerHTML = `
      <div class="correction-lead">
        <div class="correction-lead-copy">
          <span class="correction-priority">${escapeHtml(plan.badge)}</span>
          <h3>${escapeHtml(plan.focusTitle)}</h3>
          <p>${escapeHtml(plan.why)}</p>
        </div>
        <div class="correction-cue">
          <small>${escapeHtml(plan.cueLabel)}</small>
          <strong>${escapeHtml(plan.cueTitle)}</strong>
          <p>${escapeHtml(plan.cueText)}</p>
        </div>
      </div>
      <div class="correction-grid">
        <article class="correction-card">
          <div class="correction-card-head"><b>01</b><span>先练分解</span></div>
          <h4>先把正确动作做清楚</h4>
          <ol class="correction-steps">${stepsHtml}</ol>
        </article>
        <article class="correction-card">
          <div class="correction-card-head"><b>02</b><span>再放回跑动</span></div>
          <h4>把提示词带进真实跑姿</h4>
          <p>${escapeHtml(plan.integration)}</p>
        </article>
        <article class="correction-card">
          <div class="correction-card-head"><b>03</b><span>怎样算改好</span></div>
          <h4>用复测结果判断，而不是凭感觉</h4>
          <p>${escapeHtml(plan.successCriteria)}</p>
          <small>${escapeHtml(plan.retest)}</small>
        </article>
      </div>
      ${
        plan.methods?.length
          ? `<div class="correction-method-library">
              <div class="correction-method-head">
                <strong>训练案例动作库</strong>
                <span>按本次问题挑 1–2 个加入训练，不要一次全加</span>
              </div>
              <div class="correction-method-grid">
                ${plan.methods
                  .map(
                    (method) => `<article class="correction-method-card">
                      <span>${escapeHtml(method.source)}</span>
                      <h4>${escapeHtml(method.name)}</h4>
                      <p>${escapeHtml(method.cue)}</p>
                      <small>${escapeHtml(method.dose)}</small>
                      ${method.fault ? `<small>易错：${escapeHtml(method.fault)}</small>` : ""}
                    </article>`,
                  )
                  .join("")}
              </div>
            </div>`
          : ""
      }
      <div class="correction-sequence">
        <strong>下一次训练顺序</strong>
        <p>${escapeHtml(plan.sequence)}</p>
        ${
          Number.isFinite(plan.seekTo)
            ? `<button type="button" data-seek="${Number(plan.seekTo)}" data-calibrate="false">回看对应时刻</button>`
            : ""
        }
      </div>
      <div class="correction-support">
        <article>
          <strong>恢复也算训练的一部分</strong>
          <p>${escapeHtml(plan.recovery)}</p>
        </article>
        ${
          plan.evidenceNote
            ? `<article>
                <strong>为什么这样安排</strong>
                <p>${escapeHtml(plan.evidenceNote)}</p>
              </article>`
            : ""
        }
      </div>
      <p class="correction-caveat">${escapeHtml(plan.caveat)}</p>
    `;
  }

  function buildCorrectionReportHtml(plan) {
    if (!plan) return "";
    const steps = plan.drillSteps.map((step, index) => `<li style="margin:5px 0"><b>${index + 1}.</b> ${escapeHtml(step)}</li>`).join("");
    const methodsHtml = plan.methods?.length
      ? `<div style="margin-top:12px">
          <b style="display:block;color:#406523;font-size:10px">训练案例动作库（按本次问题选 1–2 个）</b>
          <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px;margin-top:8px">
            ${plan.methods
              .map(
                (method) => `<article style="padding:12px;border:1px solid #dedcd4;border-radius:12px;background:#fff">
                  <span style="display:block;color:#7a8077;font-size:8px">${escapeHtml(method.source)}</span>
                  <strong style="display:block;margin-top:4px;font-size:12px">${escapeHtml(method.name)}</strong>
                  <p style="margin:5px 0 0;color:#5f665d;font-size:10px;line-height:1.6">${escapeHtml(method.cue)}</p>
                  <small style="display:block;margin-top:5px;color:#7a8077;font-size:9px">${escapeHtml(method.dose)}</small>
                  ${method.fault ? `<small style="display:block;margin-top:4px;color:#995c45;font-size:9px">易错：${escapeHtml(method.fault)}</small>` : ""}
                </article>`,
              )
              .join("")}
          </div>
        </div>`
      : "";
    const supportHtml = `<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:10px;margin-top:12px">
      <article style="padding:11px 12px;border:1px solid #dedcd4;border-radius:11px;background:#fff">
        <b style="color:#406523;font-size:10px">恢复也算训练的一部分</b>
        <p style="margin:5px 0 0;color:#5f665d;font-size:9px;line-height:1.6">${escapeHtml(plan.recovery)}</p>
      </article>
      ${
        plan.evidenceNote
          ? `<article style="padding:11px 12px;border:1px solid #dedcd4;border-radius:11px;background:#fff">
              <b style="color:#406523;font-size:10px">为什么这样安排</b>
              <p style="margin:5px 0 0;color:#5f665d;font-size:9px;line-height:1.6">${escapeHtml(plan.evidenceNote)}</p>
            </article>`
          : ""
      }
    </div>`;
    return `<h2 class="section">怎么改 · 本次矫正方案</h2>
      <section style="padding:18px;border:1px solid #dedcd4;border-radius:16px;background:#f7f5ef">
        <span style="display:inline-block;padding:4px 9px;border-radius:999px;background:#c9ff4a;color:#131811;font-size:9px;font-weight:800">${escapeHtml(plan.badge)}</span>
        <h3 style="margin:10px 0 5px;font-size:20px;line-height:1.35">${escapeHtml(plan.focusTitle)}</h3>
        <p style="margin:0;color:#666d63;font-size:11px">${escapeHtml(plan.why)}</p>
        <div style="margin:14px 0;padding:14px 15px;border-radius:13px;background:#131811;color:#fff">
          <span style="display:block;color:#c9ff4a;font-size:9px;font-weight:800">${escapeHtml(plan.cueLabel)}</span>
          <strong style="display:block;margin-top:5px;font-size:15px">${escapeHtml(plan.cueTitle)}</strong>
          <p style="margin:6px 0 0;color:rgba(255,255,255,.68);font-size:11px">${escapeHtml(plan.cueText)}</p>
        </div>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:10px">
          <article style="padding:14px;border:1px solid #dedcd4;border-radius:13px;background:#fff">
            <b style="color:#406523;font-size:10px">01 · 先练分解</b>
            <ol style="margin:8px 0 0;padding-left:18px;color:#5f665d;font-size:10px;line-height:1.65">${steps}</ol>
          </article>
          <article style="padding:14px;border:1px solid #dedcd4;border-radius:13px;background:#fff">
            <b style="color:#406523;font-size:10px">02 · 再放回跑动</b>
            <p style="margin:8px 0 0;color:#5f665d;font-size:10px;line-height:1.65">${escapeHtml(plan.integration)}</p>
          </article>
          <article style="padding:14px;border:1px solid #dedcd4;border-radius:13px;background:#fff">
            <b style="color:#406523;font-size:10px">03 · 怎样算改好</b>
            <p style="margin:8px 0 0;color:#5f665d;font-size:10px;line-height:1.65">${escapeHtml(plan.successCriteria)}</p>
            <small style="display:block;margin-top:7px;color:#7a8077;font-size:9px;line-height:1.55">${escapeHtml(plan.retest)}</small>
          </article>
        </div>
        ${methodsHtml}
        <p style="margin:12px 0 0;padding:10px 12px;border:1px solid #dedcd4;border-radius:11px;background:#fff;color:#555d53;font-size:10px"><b>下一次训练顺序：</b>${escapeHtml(plan.sequence)}</p>
        ${supportHtml}
        <p style="margin:10px 0 0;color:#7a8077;font-size:9px">${escapeHtml(plan.caveat)}</p>
      </section>`;
  }

  /* -----------------------------------------------------------------------
     工作台渲染
  ----------------------------------------------------------------------- */

  function enterWorkspace() {
    els.landingView.hidden = true;
    els.workspaceView.hidden = false;
    state.view = "workspace";
    if (state.source === "demo") {
      els.video.pause();
      els.video.hidden = true;
      els.demoCanvas.hidden = false;
    } else {
      els.video.hidden = false;
      els.demoCanvas.hidden = true;
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    ensureAnimationLoop();
    requestAnimationFrame(() => {
      renderChart();
      updatePlayheadUI();
      drawOverlay();
    });
  }

  function goLanding() {
    stopMedia();
    state.poseRunId += 1;
    state.poseBusy = false;
    resetLivePoseTracking();
    els.processingOverlay.hidden = true;
    state.view = "landing";
    state.playing = false;
    state.calibrating = false;
    els.workspaceView.hidden = true;
    els.landingView.hidden = false;
    document.body.classList.remove("is-dragging");
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  function renderWorkspace() {
    const a = state.analysis;
    if (!a) return;
    hideChartHover();
    const isGait = state.analysisMode === "gait";
    const isPose = state.analysisMode === "pose";
    const isNonSpeed = isGait || isPose;

    const projectTitle = a.isDemo ? "40 米加速跑 · 第 3 组" : cleanFileName(a.fileName || "短跑视频分析");
    els.projectName.textContent = projectTitle;
    els.sessionTitle.textContent = projectTitle;
    els.sourceBadge.textContent = a.isDemo
      ? "示例"
      : a.transcodedFromHevc
        ? "HEVC 已转码"
        : a.isHevc
          ? "HEVC 原生"
          : "本地视频";
    els.sourceBadge.classList.toggle("is-video", !a.isDemo);
    els.durationLabel.textContent = `${formatTimer(a.duration)} s`;
    els.distanceInput.value = a.distance;

    $$("button[data-mode]", els.modeSwitch).forEach((button) => {
      const active = button.dataset.mode === state.analysisMode;
      button.classList.toggle("is-active", active);
      button.setAttribute("aria-pressed", String(active));
    });
    els.modeDescription.textContent = isGait
      ? "移动跟拍无需测速标定：逐帧标记触地与离地，只计算时间与比值。"
      : isPose
        ? "识别人体关键点，叠加骨架并计算侧面关节角度，按关键帧给出训练建议。"
        : "固定机位并使用真实距离标定，生成速度曲线与训练阶段。";

    const dimensions = a.isDemo ? "1920 × 1080" : `${a.width} × ${a.height}`;
    els.sessionMeta.innerHTML = `
      <span class="meta-chip">${iconSvg("clock")} ${a.duration.toFixed(2)} 秒</span>
      ${fpsMetaChipHtml(state.fps)}
      ${
        isGait
          ? `<span class="meta-chip is-gait">${iconSvg("pulse")} 逐帧步态计时</span><span class="meta-chip">${iconSvg("lock")} 无需测速标定</span>`
          : isPose
            ? `<span class="meta-chip is-pose">${iconSvg("pulse")} 二维姿态角度</span><span class="meta-chip">${iconSvg("lock")} 本地骨架识别</span>`
            : `<span class="meta-chip">${iconSvg("ruler")} ${a.distance} 米标定</span>`
      }
      <span class="meta-chip">${iconSvg("pulse")} ${dimensions}</span>
      <span class="meta-chip">${iconSvg("lock")} 本地处理</span>
      ${
        a.isHevc
          ? `<span class="meta-chip is-hevc">${iconSvg("frame")} ${
              a.transcodedFromHevc ? "HEVC → H.264 本地转码" : "HEVC 原生解码"
            }</span>`
          : ""
      }
    `;

    els.overlayToggleLabel.textContent = isGait ? "事件标线" : isPose ? "骨架叠加" : "轨迹叠加";
    els.overlayToggle.classList.toggle("is-active", state.overlayVisible);
    els.overlayToggle.setAttribute("aria-pressed", String(state.overlayVisible));
    els.measureToggle.classList.toggle("is-active", state.measureMode);
    els.measureToggle.setAttribute("aria-pressed", String(state.measureMode));
    els.measureToggleLabel.textContent = state.measureMode ? "结束测量" : "线段测量";
    els.videoAspect.classList.toggle("measuring", state.measureMode);
    els.calibrateToggle.hidden = isNonSpeed;
    els.distanceControl.hidden = isNonSpeed;
    els.keyboardTip.hidden = isNonSpeed;
    els.gaitActions.hidden = !isGait;
    els.poseActions.hidden = !isPose;
    els.poseTrackButton.classList.toggle("is-active", state.poseFrameTracking);
    els.poseTrackButton.setAttribute("aria-pressed", String(state.poseFrameTracking));
    els.poseTrackButtonLabel.textContent = state.poseFrameTracking ? "逐帧跟踪：开" : "逐帧跟踪：关";
    els.speedSummaryBody.hidden = isNonSpeed;
    els.gaitSummaryBody.hidden = !isGait;
    els.poseSummaryBody.hidden = !isPose;
    els.poseDetailPanel.hidden = !isPose;
    renderMeasurementTray();

    if (isGait) {
      state.calibrating = false;
      els.videoAspect.classList.remove("calibrating");
      els.calibrationHint.hidden = true;
      els.trackingAlert.hidden = true;
      renderGaitSummary();
      renderTimelineStructure();
      renderGaitEventsPanel();
      renderGaitInsights();
    } else if (isPose) {
      state.calibrating = false;
      els.videoAspect.classList.remove("calibrating");
      els.calibrationHint.hidden = true;
      els.trackingAlert.hidden = true;
      renderPoseSummary();
      renderPoseDetailTable();
      renderPoseStepLengths();
      renderTimelineStructure();
      renderPoseFramesPanel();
      renderPoseInsights();
    } else {
      els.calibrateToggle.classList.toggle("is-active", state.calibrating);
      els.calibrateToggle.setAttribute("aria-pressed", String(state.calibrating));
      els.videoAspect.classList.toggle("calibrating", state.calibrating);
      els.calibrationHint.hidden = !state.calibrating;
      els.trackingAlert.hidden = !(a.warning || !a.completed);
      els.trackingAlert.textContent = a.warning || `尚未检测到完整冲线，当前按 ${a.coveredDistance.toFixed(1)} 米有效位移估算。`;
      renderSummary();
      renderTimelineStructure();
      renderPhases();
      renderInsights();
    }
    renderCorrectionPlan();
    renderBenchmarkPanel();
    renderChart();
    updatePlayheadUI();
    drawOverlay();
    window.clearTimeout(state.modelHubTimer);
    if (state.poseFrameTracking) {
      state.modelHubTimer = window.setTimeout(renderModelHub, 220);
    } else {
      renderModelHub();
    }
    updateVideoVisibility();
  }

  function updateVideoVisibility() {
    if (state.source === "demo") {
      els.video.hidden = true;
      els.demoCanvas.hidden = false;
    } else if (state.analysis) {
      els.video.hidden = false;
      els.demoCanvas.hidden = true;
    }
  }

  function renderSummary() {
    const a = state.analysis;
    const paddedScore = clamp(a.score, 0, 100);
    els.scoreValue.textContent = String(paddedScore);
    els.scoreRingValue.style.strokeDashoffset = String(320.44 * (1 - paddedScore / 100));
    els.scoreHeadline.textContent = a.scoreHeadline;
    els.scoreDescription.textContent = a.scoreDescription;

    els.confidencePill.className = `confidence-pill${a.confidenceLevel === "high" ? "" : ` ${a.confidenceLevel}`}`;
    const confidenceLabel =
      a.confidenceLevel === "high" ? "高可信度" : a.confidenceLevel === "medium" ? "中等可信度" : "低可信度";
    els.confidencePill.innerHTML = `<i></i> ${confidenceLabel}`;

    els.metricPeakSpeed.textContent = a.peak.speed.toFixed(2);
    els.metricPeakTime.textContent = `出现在 ${formatTimer(a.peak.t)} 秒`;
    els.metricAvgSpeed.textContent = a.averageSpeed.toFixed(2);
    els.metricAvgHint.textContent = a.completed
      ? `全程 ${a.distance} 米`
      : `有效位移 ${a.coveredDistance.toFixed(1)} 米`;
    els.metricAccel.textContent = a.maxAccel.value.toFixed(2);
    els.metricAccelHint.textContent = `起跑后 ${Math.max(0, a.maxAccel.t - a.startTime).toFixed(2)} 秒`;
    if (a.cadence) {
      els.metricCadence.textContent = a.cadence.toFixed(2);
      els.metricCadenceHint.textContent = `约 ${Math.round(a.cadence * 60)} 步 / 分钟`;
    } else {
      els.metricCadence.textContent = "--";
      els.metricCadenceHint.textContent = "周期信号不足";
    }

    if (!a.completed) {
      els.resultNote.textContent = "未检测到明确冲线，平均速度按有效位移计算。请打开“标定距离”把终点线对齐实际冲线位置。";
    } else if (a.isDemo) {
      els.resultNote.textContent = "示例为模拟短跑数据。速度、阶段与评分用于展示分析流程，不代表真实运动员测量结果。";
    } else {
      els.resultNote.textContent = `${
        a.transcodedFromHevc ? "HEVC 已在本地转为无音轨 H.264 后分析。" : ""
      }结果由二维视频中的运动轨迹、画面周期和手动标定距离估算，仅作训练参考，不等同于实验室测力或正式计时。`;
    }
  }

  function renderGaitSummary() {
    const gait = computeGaitMetrics();
    const contactText = formatPreciseSeconds(gait.averageContact);
    const flightText = formatPreciseSeconds(gait.averageFlight);
    const dutyPercent = gait.duty !== null ? Math.round(gait.duty * 100) : null;

    els.gaitDutyValue.textContent = dutyPercent !== null ? String(dutyPercent) : "--";
    els.gaitRingValue.style.strokeDashoffset = String(320.44 * (1 - (gait.duty ?? 0)));
    els.gaitContactAvg.textContent = contactText;
    els.gaitFlightAvg.textContent = flightText;
    els.gaitRatio.textContent = gait.ratio !== null ? gait.ratio.toFixed(2) : "--";
    els.gaitCadence.textContent = gait.cadence !== null ? gait.cadence.toFixed(2) : "--";

    if (gait.completeCount > 0) {
      els.gaitConfidencePill.className = "confidence-pill";
      els.gaitConfidencePill.innerHTML = `<i></i> 已计 ${gait.completeCount} 步`;
      els.gaitHeadline.textContent = `触地 ${dutyPercent}% · 腾空 ${100 - dutyPercent}%`;
      els.gaitDescription.textContent = `完整步态共 ${gait.completeCount} 步：平均触地 ${contactText} s、腾空 ${flightText} s，触空比为 ${gait.ratio.toFixed(2)}。`;
    } else if (gait.contactEntries.length > 0) {
      els.gaitConfidencePill.className = "confidence-pill medium";
      els.gaitConfidencePill.innerHTML = "<i></i> 待补腾空周期";
      els.gaitHeadline.textContent = "已测得触地，等待下一次触地";
      els.gaitDescription.textContent =
        gait.averageContact !== null
          ? `当前触地约 ${contactText} s。请继续定位离地后的下一次脚部触地，才能计算腾空时间和占比。`
          : "请先为已标记的触地补上对应离地帧，再定位下一次触地。";
    } else {
      els.gaitConfidencePill.className = "confidence-pill medium";
      els.gaitConfidencePill.innerHTML = "<i></i> 等待标注";
      els.gaitHeadline.textContent = "先标记一组完整步态";
      els.gaitDescription.textContent = "将视频暂停并逐帧定位：脚部触地按 C，完全离地按 F，再标记下一次触地。";
    }

    els.gaitContactHint.textContent =
      gait.contactEntries.length > 0 ? `${gait.contactEntries.length} 个有效触地区间` : "至少标记一次触地与离地";
    els.gaitFlightHint.textContent =
      gait.completeCount > 0 ? `${gait.completeCount} 个完整腾空区间` : "需要离地后的下一次触地";
    els.gaitRatioHint.textContent =
      gait.ratio !== null ? "平均触地时间 ÷ 平均腾空时间" : "触地时间 ÷ 腾空时间";
    els.gaitCadenceHint.textContent =
      gait.cadence !== null ? `约 ${Math.round(gait.cadence * 60)} 步 / 分钟` : "由相邻触地间隔计算";
  }

  function renderGaitEventsPanel() {
    const gait = computeGaitMetrics();
    els.phaseKicker.textContent = "GAIT EVENTS";
    els.phaseTitle.textContent = "逐步计时";
    els.phaseTotal.textContent = `${gait.completeCount} 步 · ${gait.events.length} 个标记`;

    if (!gait.entries.length) {
      els.phaseList.innerHTML = `
        <div class="phase-empty">
          <span class="phase-empty-icon">C → F → C</span>
          <strong>还没有触地事件</strong>
          <p>将视频停在脚部刚接触地面的一帧按 C，完全离地时按 F，再在下一次触地时按 C。</p>
        </div>
      `;
      return;
    }

    els.phaseList.innerHTML = gait.entries
      .map((entry) => {
        const timeRange = entry.nextContact !== null
          ? `${formatPreciseSeconds(entry.contactStart)}–${formatPreciseSeconds(entry.nextContact)}`
          : entry.offTime !== null
            ? `${formatPreciseSeconds(entry.contactStart)}–${formatPreciseSeconds(entry.offTime)}`
            : formatPreciseSeconds(entry.contactStart);
        if (entry.contactDuration === null) {
          return `
            <button class="phase-item gait-step-item" type="button" data-phase="gait-step-${entry.index}" data-seek="${entry.contactStart}">
              <span class="phase-swatch"></span>
              <span class="phase-info">
                <strong>第 ${String(entry.index).padStart(2, "0")} 步<small>${timeRange}</small></strong>
                <p>已标记触地 · 等待对应离地帧</p>
              </span>
              <span class="phase-stat"><strong>--</strong><small>待标离地</small></span>
            </button>
          `;
        }
        if (entry.flightDuration === null) {
          return `
            <button class="phase-item gait-step-item" type="button" data-phase="gait-step-${entry.index}" data-seek="${entry.contactStart}">
              <span class="phase-swatch"></span>
              <span class="phase-info">
                <strong>第 ${String(entry.index).padStart(2, "0")} 步<small>${timeRange}</small></strong>
                <p>触地 ${formatPreciseSeconds(entry.contactDuration)} s · 等待下一次触地</p>
              </span>
              <span class="phase-stat"><strong>${formatPreciseSeconds(entry.contactDuration)}</strong><small>触地 s</small></span>
            </button>
          `;
        }
        return `
          <button class="phase-item gait-step-item" type="button" data-phase="gait-step-${entry.index}" data-seek="${entry.contactStart}">
            <span class="phase-swatch"></span>
            <span class="phase-info">
              <strong>第 ${String(entry.index).padStart(2, "0")} 步<small>${timeRange}</small></strong>
              <p>触地 ${formatPreciseSeconds(entry.contactDuration)} s · 腾空 ${formatPreciseSeconds(entry.flightDuration)} s</p>
            </span>
            <span class="phase-stat"><strong>${Math.round(entry.duty * 100)}%</strong><small>触地占比</small></span>
          </button>
        `;
      })
      .join("");
  }

  function renderGaitInsights() {
    const gait = computeGaitMetrics();
    els.insightKicker.textContent = "GAIT NOTES";
    els.insightTitle.textContent = "步态解读";
    els.insightNote.textContent = "基于逐帧事件，不依赖跑速";

    let items;
    if (gait.completeCount === 0) {
      items = [
        {
          type: "START HERE",
          tone: "primary",
          icon: "C",
          title: "先完成 C → F → C 三个点",
          text: "触地标记开始支撑期，离地标记结束支撑期；离地到下一次触地就是腾空期。标完三个点后即可得到第一组比例。",
          action: "定位首个标记",
          seekTo: gait.events[0]?.t ?? 0,
        },
        {
          type: "METHOD",
          tone: "normal",
          icon: "∿",
          title: "只测时间，不测位移",
          text: "跟拍时镜头和人物一起移动，位移速度会失真；事件相对时间不受镜头平移影响，因此无需输入跑动距离。",
          action: "回到视频开头",
          seekTo: 0,
        },
        {
          type: "TIP",
          tone: "normal",
          icon: "↗",
          title: "建议逐帧判断脚部状态",
          text: "触地取脚部刚开始承重的一帧，离地取脚趾完全离开地面的一帧。统一口径比单帧误差更重要。",
          action: "跳到视频中段",
          seekTo: state.analysis.duration * 0.5,
        },
      ];
    } else {
      const dutyPct = Math.round(gait.duty * 100);
      const flightPct = 100 - dutyPct;
      const cv = gait.contactCv;
      const stabilityTitle =
        cv === null
          ? "再标一步，检查触地稳定性"
          : cv <= 0.08
            ? "触地时间比较稳定"
            : "各步触地时间存在波动";
      const stabilityText =
        cv === null
          ? "目前只有一个完整步态周期。继续标记至少两步后，可以查看触地时间的标准差与波动幅度。"
          : `完整触地时间的标准差约 ${formatPreciseSeconds(gait.contactSd)} s，变异系数 ${(cv * 100).toFixed(1)}%。${
              cv <= 0.08 ? "当前各步的触地节奏较一致。" : "建议回看波动最大的步，确认是否存在落地位置变化或标注口径不一致。"
            }`;
      items = [
        {
          type: "GAIT PROFILE",
          tone: "primary",
          icon: "↑",
          title: `触地 ${dutyPct}% · 触空比 ${gait.ratio.toFixed(2)}`,
          text: `平均触地 ${formatPreciseSeconds(gait.averageContact)} s、腾空 ${formatPreciseSeconds(gait.averageFlight)} s。该结果完全来自本次逐帧标注，不使用跑速或距离换算。`,
          action: "回看第 1 步触地",
          seekTo: gait.completeEntries[0].contactStart,
          winter: WINTER_PRINCIPLES.spring,
        },
        {
          type: "STEP TIMES",
          tone: "normal",
          icon: "≈",
          title: stabilityTitle,
          text: stabilityText,
          action: "查看第 1 步离地",
          seekTo: gait.completeEntries[0].offTime,
          winter: WINTER_PRINCIPLES.spring,
        },
        {
          type: "TIMING",
          tone: "normal",
          icon: "∿",
          title: `腾空占比 ${flightPct}%`,
          text: `按相邻触地核验的步频约 ${gait.cadence.toFixed(2)} 步/秒。触地和腾空只说明时间结构，不能单独判断技术好坏，请结合落地位置和身体姿态回看。`,
          action: "定位下一次触地",
          seekTo: gait.completeEntries[0].nextContact,
          winter: WINTER_PRINCIPLES.relax,
        },
      ];
    }

    els.insightGrid.innerHTML = items
      .map((item) => {
        const toneClass = item.tone === "primary" ? " is-primary" : "";
        return `
          <article class="insight-card${toneClass}">
            <div class="insight-head">
              <span class="insight-icon">${item.icon}</span>
              <span class="insight-type">${item.type}</span>
            </div>
            <h3>${item.title}</h3>
            <p>${item.text}</p>
            ${
              item.winter
                ? `<div class="winter-cue">
                    <span>BUD WINTER · 教练提示</span>
                    <strong>${item.winter.title}</strong>
                    <p>${item.winter.cue}</p>
                    <small>${item.winter.check}</small>
                    <em>${item.winter.source}</em>
                  </div>`
                : ""
            }
            <span class="insight-action">${item.action}</span>
            <button type="button" aria-label="${item.action}" data-seek="${item.seekTo ?? ""}" data-calibrate="false"></button>
          </article>
        `;
      })
      .join("");
  }

  function renderPoseSummary() {
    const frame = selectedPoseFrame();
    if (!frame) {
      els.poseConfidencePill.className = "confidence-pill medium";
      els.poseConfidencePill.innerHTML = "<i></i> 等待识别";
      els.poseRingValue.style.strokeDashoffset = "320.44";
      els.poseScoreValue.textContent = "--";
      els.poseSourceLabel.textContent = "侧面二维姿态";
      els.poseHeadline.textContent = state.poseFrameTracking ? "逐帧跟踪已开启" : "先识别一个关键帧";
      els.poseDescription.textContent =
        state.poseFrameTracking
          ? "正在等待当前帧识别到完整人体；移动时间轴或步进后会继续自动识别。"
          : "点击“识别当前帧”，或先在移动跟拍模式标记触地/离地，再点击“提取步态关键帧”。";
      ["poseTorsoLean", "poseKneeAngle", "poseHipAngle", "poseElbowAngle"].forEach((key) => {
        els[key].textContent = "--";
      });
      els.poseMetricLabelTorso.textContent = "躯干前倾角";
      els.poseMetricLabelKnee.textContent = "阶段膝角";
      els.poseMetricLabelHip.textContent = "阶段髋角";
      els.poseMetricLabelElbow.textContent = "肘屈角";
      els.poseTorsoHint.textContent = "躯干相对竖直方向";
      els.poseKneeHint.textContent = "髋–膝–踝夹角";
      els.poseHipHint.textContent = "肩–髋–膝夹角";
      els.poseElbowHint.textContent = "肩–肘–腕夹角";
      return;
    }
    const evaluation = evaluatePoseFrame(frame, state.poseFrames);
    const angles = frame.angles;
    const ranges = poseReferenceRanges(frame.stage);
    const isAir = ranges.mode === "air";
    const focusSuffix = frame.cropLabel && frame.cropLabel !== "full" ? " · 自动聚焦" : "";
    const reliability = angles.reliability || {};
    const reliabilityOf = (key) => clamp(reliability[key] ?? angles.overallReliability ?? angles.visibility ?? 1, 0, 1);
    const angleText = (key, value) =>
      reliabilityOf(key) >= 0.42 && Number.isFinite(value) ? value.toFixed(1) : "--";
    const ratioText = (key, value, digits = 2) =>
      reliabilityOf(key) >= 0.42 && Number.isFinite(value) ? value.toFixed(digits) : "--";
    const trustText = (key, base) =>
      reliabilityOf(key) < 0.55 ? `${base} · 低可信 ${Math.round(reliabilityOf(key) * 100)}%` : base;
    els.poseRingValue.style.strokeDashoffset = String(320.44 * (1 - evaluation.score / 100));
    els.poseScoreValue.textContent = String(evaluation.score);
    els.poseSourceLabel.textContent =
      frame.source === "live"
        ? `${frame.label} · ${formatClock(frame.time)} s${focusSuffix}`
        : frame.source === "demo"
        ? `模拟姿态帧 · ${frame.label}`
        : frame.stage === "manual"
          ? `${frame.label}${focusSuffix}`
          : `${frame.label} · ${formatPreciseSeconds(frame.time)} s${focusSuffix}`;
    els.poseHeadline.textContent = evaluation.headline;
    els.poseDescription.textContent = evaluation.description;

    const overallReliability = clamp(angles.overallReliability ?? angles.visibility ?? 0, 0, 1);
    if (overallReliability >= 0.7) {
      els.poseConfidencePill.className = "confidence-pill";
      els.poseConfidencePill.innerHTML = `<i></i> ${ranges.label} · 可信 ${Math.round(overallReliability * 100)}%`;
    } else {
      els.poseConfidencePill.className = "confidence-pill medium";
      els.poseConfidencePill.innerHTML = `<i></i> ${ranges.label} · 可信 ${Math.round(overallReliability * 100)}%`;
    }
    els.poseTorsoLean.textContent = angleText("torso", angles.torsoLean);
    els.poseElbowAngle.textContent = angleText("elbow", angles.elbow);
    if (isAir) {
      els.poseMetricLabelKnee.textContent = "前摆膝角";
      els.poseMetricLabelHip.textContent = "后方腿膝角";
      els.poseKneeAngle.textContent = angleText("otherKnee", angles.otherKnee);
      els.poseHipAngle.textContent = angleText("knee", angles.knee);
      els.poseTorsoHint.textContent = trustText("torso", `参考 ${ranges.torso[0]}–${ranges.torso[1]}° · 膝高度 ${ratioText("kneeDrive", angles.kneeDriveHeight)}×`);
      els.poseKneeHint.textContent = trustText("otherKnee", `参考 ${ranges.frontKnee[0]}–${ranges.frontKnee[1]}° · 大腿分离 ${angleText("thighSeparation", angles.thighSeparation)}`);
      els.poseHipHint.textContent = trustText("knee", `参考 ${ranges.rearKnee[0]}–${ranges.rearKnee[1]}° · 脚跟回收 ${ratioText("heelRecovery", angles.heelRecoveryHeight)}×`);
    } else {
      els.poseMetricLabelKnee.textContent = `${ranges.label}膝角`;
      els.poseMetricLabelHip.textContent = `${ranges.label}髋角`;
      els.poseKneeAngle.textContent = angleText("knee", angles.knee);
      els.poseHipAngle.textContent = angleText("hip", angles.hip);
      els.poseTorsoHint.textContent = trustText("torso", `参考 ${ranges.torso[0]}–${ranges.torso[1]}° · ${angles.supportSide === "left" ? "左" : "右"}侧支撑`);
      els.poseKneeHint.textContent = trustText("knee", `参考 ${ranges.knee[0]}–${ranges.knee[1]}° · 落地偏移 ${reliabilityOf("landing") >= 0.42 ? `${(angles.landingOffset * 100).toFixed(1)}%` : "--"}`);
      els.poseHipHint.textContent = trustText("hip", `参考 ${ranges.hip[0]}–${ranges.hip[1]}° · 大腿分离 ${angleText("thighSeparation", angles.thighSeparation)}`);
    }
    els.poseMetricLabelElbow.textContent = "肘屈角";
    els.poseElbowHint.textContent =
      reliabilityOf("elbow") >= 0.42
        ? trustText("elbow", `参考 75–105° · 肩角 ${angleText("shoulder", angles.shoulder)}`)
        : "当前帧肘腕遮挡严重，暂不显示";
  }

  function buildPoseDriveChainHtml(frame) {
    if (!frame) return "";
    const angles = frame.angles;
    const ranges = poseReferenceRanges(frame.stage);
    const isAir = ranges.mode === "air";
    const reliability = angles.reliability || {};
    const reliable = (key) => clamp(reliability[key] ?? angles.overallReliability ?? 1, 0, 1) >= 0.42;
    const degree = (value, key) => (reliable(key) && Number.isFinite(value) ? `${value.toFixed(1)}°` : "--");
    let title;
    let current;
    let explanation;
    let cue;
    if (isAir) {
      title = "臀鞭打视角：大腿要主动把脚“带下来”";
      current = `前摆髋 ${degree(angles.otherHip, "otherHip")} · 前摆膝 ${degree(angles.otherKnee, "otherKnee")} · 大腿分离 ${degree(angles.thighSeparation, "thighSeparation")} · 前摆膝高度 ${reliable("kneeDrive") ? `${angles.kneeDriveHeight.toFixed(2)}×` : "--"}`;
      explanation =
        "郑雪峰等（2022）总结，世界优秀短跑越来越强调摆动末期的积极伸髋（臀鞭打）：大腿主动向前下方摆，而不是只把小腿往前踢。这样能降低脚着地前相对地面的速度，减少“刹车”，并为下一步支撑做准备。";
      cue = "摆动时先把大腿带下来，脚跟着大腿走；不要为了步幅把脚远远伸到身体前面。";
    } else {
      const hipState =
        !reliable("hip")
          ? "髋关键点遮挡，暂不判断髋是否打开"
          : angles.hip < ranges.hip[0]
          ? "髋仍偏屈，身体还没有完全送到前脚上方"
          : angles.hip > ranges.hip[1]
            ? "髋伸展较多，注意不要靠塌腰来补幅度"
            : "髋已经较充分打开";
      title = "伸髋—踝屈驱动：别把“蹬直膝”当成唯一动力";
      current = `支撑髋 ${degree(angles.hip, "hip")} · 支撑膝 ${degree(angles.knee, "knee")} · 踝角 ${degree(angles.ankle, "ankle")} · 足底角 ${degree(angles.footAngle, "footAngle")}`;
      explanation = `本帧${hipState}。郑雪峰等（2022）指出，短跑向前驱动主要来自伸髋肌群（臀大肌、股二头肌）和踝跖屈肌群（小腿三头肌等）；膝关节更多负责保持重心高度和把髋的力量传到脚。视频只能看角度，不能直接测肌肉激活或地面反力。`;
      cue =
        frame.stage === "off"
          ? "臀腿先把身体向前送，最后用脚掌把地面向后下方“推走”；不要只想着把膝盖蹬直。"
          : "落地后保持膝有弹性，臀腿继续把身体带向前；脚掌随后快速向后下方送地。";
    }
    return `
      <div style="margin-top:10px;padding:13px 14px;border:1px solid rgba(84,111,56,.22);border-radius:13px;background:#f1f6e7">
        <span style="display:block;color:#547038;font-family:var(--font-number);font-size:8px;font-weight:850;letter-spacing:.08em">DRIVE CHAIN · 伸髋—踝屈视角</span>
        <strong style="display:block;margin-top:5px;color:#26321e;font-size:13px;line-height:1.45">${title}</strong>
        <small style="display:block;margin-top:5px;color:#6e7b63;font-size:9px;line-height:1.55">${current}</small>
        <p style="margin:7px 0 0;color:#5b6653;font-size:10px;line-height:1.68">${explanation}</p>
        <div style="margin-top:8px;padding:9px 10px;border-radius:10px;background:#26321e;color:#c9ff4a;font-size:10px;font-weight:760;line-height:1.6">发力意识：${cue}</div>
        <small style="display:block;margin-top:6px;color:#7a8572;font-size:8px;line-height:1.5">依据：郑雪峰等（2022）；Bezodis et al.（2008）；Clark et al.（2020）。二维角度只是训练线索，不等同于肌电、测力台或三维动作捕捉。</small>
      </div>
    `;
  }

  function analyzeJiangsuTechniques(frame, allFrames = []) {
    const angles = frame.angles;
    const ranges = poseReferenceRanges(frame.stage);
    const isAir = ranges.mode === "air";
    const reliability = angles.reliability || {};
    const reliable = (key) => clamp(reliability[key] ?? angles.overallReliability ?? 1, 0, 1) >= 0.42;
    const torsoTooUpright = reliable("torso") && angles.torsoLean < ranges.torso[0];
    const torsoTooForward = reliable("torso") && angles.torsoLean > ranges.torso[1];
    const hipLimited = !isAir && reliable("hip") && angles.hip < ranges.hip[0];
    const landingIssue =
      !isAir &&
      reliable("landing") &&
      (angles.landingOffset < ranges.landing[0] || angles.landingOffset > ranges.landing[1]);
    const kneeIssue = isAir
      ? (reliable("otherKnee") && (angles.otherKnee < ranges.frontKnee[0] || angles.otherKnee > ranges.frontKnee[1])) ||
        (reliable("knee") && (angles.knee < ranges.rearKnee[0] || angles.knee > ranges.rearKnee[1])) ||
        (reliable("kneeDrive") && angles.kneeDriveHeight < ranges.kneeDrive[0]) ||
        (reliable("heelRecovery") && angles.heelRecoveryHeight < ranges.heelRecovery[0])
      : reliable("knee") && (angles.knee < ranges.knee[0] || angles.knee > ranges.knee[1]);
    const elbowOutside =
      reliable("elbow") && angles.elbow !== null && (angles.elbow < ranges.elbow[0] || angles.elbow > ranges.elbow[1]);
    const frames = (allFrames.length ? allFrames : [frame]).filter((item) => item?.angles);
    const visibleRange = (key) => {
      const values = frames
        .filter((item) => clamp(item.angles.reliability?.[key] ?? item.angles.overallReliability ?? 1, 0, 1) >= 0.42)
        .map((item) => item.angles[key])
        .filter((value) => Number.isFinite(value));
      return values.length >= 2 ? Math.max(...values) - Math.min(...values) : null;
    };
    const shoulderRanges = [visibleRange("shoulderLeft"), visibleRange("shoulderRight")].filter((value) => value !== null);
    const shoulderSwingRange = shoulderRanges.length
      ? shoulderRanges.reduce((sum, value) => sum + value, 0) / shoulderRanges.length
      : null;
    const armSwingLimited = shoulderSwingRange !== null && shoulderSwingRange < 12;
    const armAsymmetryHigh =
      reliable("elbowLeft") && reliable("elbowRight") && angles.armAsymmetry !== null && angles.armAsymmetry > 20;
    const armIssue = elbowOutside || armSwingLimited || armAsymmetryHigh;

    const items = [
      {
        key: "forwardFall",
        name: "前倒出步",
        score: (torsoTooUpright || hipLimited ? 3.4 : 0) + (torsoTooForward ? 0.5 : 0) + 0.4,
        reason:
          torsoTooUpright || hipLimited
            ? `${torsoTooUpright ? `躯干前倾只有 ${Math.round(angles.torsoLean)}°，偏直立` : "躯干前倾尚可"}${hipLimited ? `，支撑髋角 ${Math.round(angles.hip)}° 仍偏屈` : ""}；适合用前倒出步练“整体前倒—自然出步—髋部打开”。`
            : torsoTooForward
              ? "躯干已经偏前倾，前倒出步只做小幅准备练习，不要越练越弯腰。"
              : "本次不是必须修正项；可在准备活动中小剂量练“整体前倒自然出步”。",
      },
      {
        key: "circleArm",
        name: "弓步画圆式摆臂",
        score: (elbowOutside || armSwingLimited ? 2.8 : 0) + (armAsymmetryHigh ? 0.6 : 0) + 0.4,
        reason: elbowOutside
          ? `肘屈约 ${Math.round(angles.elbow)}°，偏离本阶段参考；用画圆式摆臂练连续加速，而不是到前后顶点停住。`
          : armSwingLimited
            ? `多帧肩角变化约 ${Math.round(shoulderSwingRange)}°，摆幅或连续性可能不足；可试画圆式摆臂。`
            : armAsymmetryHigh
              ? `两侧肘角差约 ${Math.round(angles.armAsymmetry)}°，可检查摆臂顶点是否停顿或一侧耸肩。`
              : "摆臂角度在参考区间；可把“前后画椭圆、顶点不停顿”作为技术保持提示。",
      },
      {
        key: "footDrop",
        name: "放脚",
        score: (landingIssue || kneeIssue ? 3.5 : 0) + (isAir ? 0.8 : 0) + 0.4,
        reason: landingIssue
          ? "当前落脚位置偏离阶段参考；放脚练高重心下的椭圆下摆、快速归位，重点不要往后坐。"
          : kneeIssue || isAir
            ? "当前帧涉及回腿/下摆或支撑弹性；放脚可练“下摆—归位—快速放脚”的连续轨迹。"
            : "当前不是优先问题；可把放脚作为高重心快速放脚的准备练习。",
      },
    ].sort((a, b) => b.score - a.score);

    return items.map((item, index) => ({
      ...item,
      label: index === 0 && item.score >= 2.5 ? "本次优先尝试" : item.score >= 2.5 ? "本次可加入" : "保持/准备",
      method: SPRINT_PRACTICE_LIBRARY[item.key],
    }));
  }

  function buildJiangsuTechniqueCard(frame, allFrames = []) {
    if (!frame) return "";
    const items = analyzeJiangsuTechniques(frame, allFrames);
    const top = items[0];
    return `
      <div style="margin-top:10px;padding:13px 14px;border:1px solid rgba(174,103,42,.24);border-radius:13px;background:#fff6e8">
        <span style="display:block;color:#a55b24;font-family:var(--font-number);font-size:8px;font-weight:850;letter-spacing:.08em">JIANGSU CASE · 姚俊组“三大法宝”</span>
        <strong style="display:block;margin-top:5px;color:#35251b;font-size:13px;line-height:1.45">${top.score >= 2.5 ? "本次优先尝试" : "准备活动可试"}：${top.name}</strong>
        <p style="margin:6px 0 0;color:#6f5747;font-size:10px;line-height:1.65">${top.reason} 这是从李睿（2020）记录的姚俊组训练案例中提炼的尝试方向，不改变上方角度评分。</p>
        <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(190px,1fr));gap:8px;margin-top:10px">
          ${items
            .map(
              (item) => `<article style="padding:10px 11px;border:1px solid rgba(174,103,42,.18);border-radius:11px;background:#fff">
                <div style="display:flex;align-items:center;justify-content:space-between;gap:8px">
                  <b style="color:#35251b;font-size:11px">${item.name}</b>
                  <em style="color:#a55b24;font-size:8px;font-style:normal;font-weight:800">${item.label}</em>
                </div>
                <p style="margin:5px 0 0;color:#705b4d;font-size:9px;line-height:1.55">${item.reason}</p>
                <small style="display:block;margin-top:5px;color:#8a6d59;font-size:8px;line-height:1.5">${item.method.dose} ${item.method.fault}</small>
              </article>`,
            )
            .join("")}
        </div>
        <small style="display:block;margin-top:7px;color:#8d735f;font-size:8px;line-height:1.5">依据：李睿（2020）对江苏省姚俊田径短跑组的实地观察与访谈。属于单组训练案例，不作为统一技术标准或医学建议。</small>
      </div>
    `;
  }

  function renderPoseDetailTable() {
    const frame = selectedPoseFrame();
    if (!frame) {
      els.poseAngleTable.innerHTML = `
        <div class="pose-angle-empty">
          <strong>${
            state.poseFrameTracking
              ? "逐帧跟踪中 · 等待当前帧识别到完整人体"
              : "识别姿态关键帧后显示 18 项侧面角度与位置指标"
          }</strong>
          <p>${
            state.poseFrameTracking
              ? "保持人物完整入镜并移动时间轴或逐帧步进；识别成功后会显示骨架、18 项角度与训练建议。"
              : "包含支撑腿、摆动腿、躯干与上肢数据；所有角度都使用画面实际宽高比换算，避免视频变形造成角度误差。"
          }</p>
        </div>
      `;
      return;
    }
    const angles = frame.angles;
    const ranges = poseReferenceRanges(frame.stage);
    const reliability = angles.reliability || {};
    const reliabilityOf = (key) => clamp(reliability[key] ?? angles.overallReliability ?? angles.visibility ?? 1, 0, 1);
    const isReliable = (key) => reliabilityOf(key) >= 0.42;
    const degree = (value, key) =>
      key && !isReliable(key) ? "--" : value !== null && value !== undefined && Number.isFinite(value) ? `${value.toFixed(1)}°` : "--";
    const signedDegree = (value, key) =>
      key && !isReliable(key)
        ? "--"
        : `${value >= 0 ? "+" : ""}${Number(value).toFixed(1)}°`;
    const percent = (value, key) =>
      key && !isReliable(key)
        ? "--"
        : `${value >= 0 ? "+" : ""}${(value * 100).toFixed(1)}%`;
    const sideLabel = angles.supportSide === "left" ? "左侧" : "右侧";
    const isAir = ranges.mode === "air";
    const cell = (label, value, hint = "", key = "") => {
      const rel = key ? reliabilityOf(key) : 1;
      const low = Boolean(key) && rel < 0.55;
      return `<div class="pose-angle-cell${low ? " is-low-confidence" : ""}">
        <span>${label}${low ? "<i>低可信</i>" : ""}</span>
        <strong>${value}</strong>
        <small>${hint}${key ? ` · 可信 ${Math.round(rel * 100)}%` : ""}</small>
      </div>`;
    };
    const lowerLegGroup = isAir
      ? `
        <div class="pose-angle-group">
          <div class="pose-angle-group-head">
            <span>较低 / 后方腿 · ${sideLabel}（腾空期）</span>
            <small>${ranges.label}专属参考</small>
          </div>
          <div class="pose-angle-cells">
            ${cell("后方腿髋角", degree(angles.hip, "hip"), "肩–髋–膝；空中不视为支撑", "hip")}
            ${cell("后方腿膝角", degree(angles.knee, "knee"), `训练参考 ${ranges.rearKnee[0]}–${ranges.rearKnee[1]}°`, "knee")}
            ${cell("后方腿踝角", degree(angles.ankle, "ankle"), "膝–踝–脚尖", "ankle")}
            ${cell("小腿倾角", signedDegree(angles.shinTilt, "shinTilt"), "踝在膝前为正", "shinTilt")}
            ${cell("足底角", signedDegree(angles.footAngle, "footAngle"), "脚尖相对脚跟抬起为正", "footAngle")}
            ${cell("脚跟回收高度", isReliable("heelRecovery") ? `${angles.heelRecoveryHeight.toFixed(2)}×` : "--", `训练参考 ${ranges.heelRecovery[0].toFixed(2)}–${ranges.heelRecovery[1].toFixed(2)}×`, "heelRecovery")}
          </div>
        </div>`
      : `
        <div class="pose-angle-group">
          <div class="pose-angle-group-head">
            <span>支撑腿 · ${sideLabel}（画面中较低脚）</span>
            <small>${ranges.label}专属参考</small>
          </div>
          <div class="pose-angle-cells">
            ${cell(`${ranges.label}髋角`, degree(angles.hip, "hip"), `训练参考 ${ranges.hip[0]}–${ranges.hip[1]}°`, "hip")}
            ${cell(`${ranges.label}膝角`, degree(angles.knee, "knee"), `训练参考 ${ranges.knee[0]}–${ranges.knee[1]}°`, "knee")}
            ${cell("支撑踝角", degree(angles.ankle, "ankle"), "膝–踝–脚尖", "ankle")}
            ${cell("小腿倾角", signedDegree(angles.shinTilt, "shinTilt"), "踝在膝前为正", "shinTilt")}
            ${cell("足底角", signedDegree(angles.footAngle, "footAngle"), "脚尖相对脚跟抬起为正", "footAngle")}
            ${cell("落地偏移", percent(angles.landingOffset, "landing"), `训练参考 ${Math.round(ranges.landing[0] * 100)}%–${Math.round(ranges.landing[1] * 100)}%`, "landing")}
          </div>
        </div>`;
    const frontLegGroup = isAir
      ? `
        <div class="pose-angle-group">
          <div class="pose-angle-group-head">
            <span>前摆腿与${ranges.label}结构</span>
            <small>前侧技术模型</small>
          </div>
          <div class="pose-angle-cells">
            ${cell("前摆髋角", degree(angles.otherHip, "otherHip"), "另一侧肩–髋–膝", "otherHip")}
            ${cell("前摆膝角", degree(angles.otherKnee, "otherKnee"), `训练参考 ${ranges.frontKnee[0]}–${ranges.frontKnee[1]}°`, "otherKnee")}
            ${cell("大腿分离角", degree(angles.thighSeparation, "thighSeparation"), `训练参考 ${ranges.split[0]}–${ranges.split[1]}°`, "thighSeparation")}
            ${cell("前摆膝高度", isReliable("kneeDrive") ? `${angles.kneeDriveHeight.toFixed(2)}×` : "--", `训练参考 ${ranges.kneeDrive[0].toFixed(2)}–${ranges.kneeDrive[1].toFixed(2)}×`, "kneeDrive")}
            ${cell("髋–踝前移", percent(angles.hipAheadOfAnkle, "hipAhead"), "髋在较低踝前方为正", "hipAhead")}
            ${cell("前摆膝 / 后膝差", isReliable("otherKnee") && isReliable("knee") ? `${(angles.otherKnee - angles.knee).toFixed(1)}°` : "--", "前摆膝角减后方腿膝角", "otherKnee")}
          </div>
        </div>`
      : `
        <div class="pose-angle-group">
          <div class="pose-angle-group-head">
            <span>摆动腿与前侧结构</span>
            <small>按另一侧腿计算</small>
          </div>
          <div class="pose-angle-cells">
            ${cell("摆动髋角", degree(angles.otherHip, "otherHip"), "另一侧肩–髋–膝", "otherHip")}
            ${cell("摆动膝角", degree(angles.otherKnee, "otherKnee"), "屈曲越小，折叠越明显", "otherKnee")}
            ${cell("大腿分离角", degree(angles.thighSeparation, "thighSeparation"), `训练参考 ${ranges.split[0]}–${ranges.split[1]}°`, "thighSeparation")}
            ${cell("前摆膝高度", isReliable("kneeDrive") ? `${angles.kneeDriveHeight.toFixed(2)}×` : "--", "相对躯干长度；骨盆以上为正", "kneeDrive")}
            ${cell("脚跟回收高度", isReliable("heelRecovery") ? `${angles.heelRecoveryHeight.toFixed(2)}×` : "--", "相对躯干长度；越高越接近臀部", "heelRecovery")}
            ${cell("髋–踝前移", percent(angles.hipAheadOfAnkle, "hipAhead"), "髋在支撑踝前方为正", "hipAhead")}
          </div>
        </div>`;
    els.poseAngleTable.innerHTML = `
      ${lowerLegGroup}
      ${frontLegGroup}
      <div class="pose-angle-group">
        <div class="pose-angle-group-head">
          <span>躯干与上肢</span>
          <small>可见手臂取平均</small>
        </div>
        <div class="pose-angle-cells">
          ${cell("躯干前倾角", degree(angles.torsoLean, "torso"), `训练参考 ${ranges.torso[0]}–${ranges.torso[1]}°`, "torso")}
          ${cell("平均肘屈角", degree(angles.elbow, "elbow"), `训练参考 ${ranges.elbow[0]}–${ranges.elbow[1]}°`, "elbow")}
          ${cell("左肘屈角", degree(angles.elbowLeft, "elbowLeft"), "肩–肘–腕", "elbowLeft")}
          ${cell("右肘屈角", degree(angles.elbowRight, "elbowRight"), "肩–肘–腕", "elbowRight")}
          ${cell("左肩角", degree(angles.shoulderLeft, "shoulderLeft"), "髋–肩–肘", "shoulderLeft")}
          ${cell("右肩角", degree(angles.shoulderRight, "shoulderRight"), "髋–肩–肘", "shoulderRight")}
        </div>
      </div>
      ${buildPoseDriveChainHtml(frame)}
      ${buildJiangsuTechniqueCard(frame, state.poseFrames)}
    `;
  }

  function poseContactPoint(frame) {
    const landmarks = frame.landmarks;
    const ankleIndex = frame.angles.keyPoints.ankle;
    const footIndex = frame.angles.keyPoints.foot;
    const ankle = landmarks[ankleIndex];
    const foot = landmarks[footIndex];
    return {
      x: (ankle.x + foot.x) * 0.5,
      y: (ankle.y + foot.y) * 0.5,
    };
  }

  function computePoseStepLengths() {
    const seenSteps = new Set();
    const contacts = state.poseFrames
      .filter((frame) => frame.stage === "contact" && frame.stepIndex > 0)
      .sort((a, b) => a.stepIndex - b.stepIndex || a.time - b.time)
      .filter((frame) => {
        if (seenSteps.has(frame.stepIndex)) return false;
        seenSteps.add(frame.stepIndex);
        return true;
      });
    const scale = getMeasurementScale();
    const steps = [];
    for (let i = 0; i < contacts.length - 1; i += 1) {
      const first = contacts[i];
      const second = contacts[i + 1];
      const firstPoint = poseContactPoint(first);
      const secondPoint = poseContactPoint(second);
      const imageWidth = second.imageWidth || state.analysis.width || 1920;
      const pixels = Math.abs(secondPoint.x - firstPoint.x) * imageWidth;
      steps.push({
        fromStep: first.stepIndex,
        toStep: second.stepIndex,
        fromTime: first.time,
        toTime: second.time,
        pixels,
        meters: scale.pixelsPerMeter ? pixels / scale.pixelsPerMeter : null,
      });
    }
    return { contacts, steps, scale };
  }

  function renderPoseStepLengths() {
    if (!state.poseFrames.length) {
      els.poseStepLengthBox.hidden = true;
      return;
    }
    els.poseStepLengthBox.hidden = false;
    const result = computePoseStepLengths();
    const scale = result.scale;
    if (result.contacts.length < 2) {
      els.poseStepScaleInfo.textContent = scale.pixelsPerMeter
        ? `比例尺：${scale.label}`
        : "尚未建立比例尺";
      els.poseStepLengthList.innerHTML = `
        <div class="step-length-card" style="grid-column:1/-1">
          <span>相邻触地关键帧不足</span>
          <strong>--<em>m</em></strong>
          <small>至少需要 2 个不同步的“触地”关键帧，才能自动计算一步的水平位移。</small>
        </div>
      `;
      return;
    }
    const scaleNote =
      scale.source === "manual"
        ? `使用 ${scale.label} 换算`
        : scale.source === "tracking"
          ? "使用固定机位起终点标定；跟拍请用参照线段设比例尺"
          : "未建立比例尺，仅显示像素位移";
    els.poseStepScaleInfo.textContent = scaleNote;
    els.poseStepLengthList.innerHTML = result.steps
      .map(
        (step) => `
          <div class="step-length-card">
            <span>第 ${step.fromStep} → ${step.toStep} 步 · ${formatPreciseSeconds(step.fromTime)}–${formatPreciseSeconds(step.toTime)} s</span>
            <strong>${step.meters !== null ? step.meters.toFixed(3) : step.pixels.toFixed(1)}<em>${step.meters !== null ? "m" : "px"}</em></strong>
            <small>水平像素位移 ${step.pixels.toFixed(1)} px · 相邻触地脚连线</small>
          </div>
        `,
      )
      .join("");
  }

  function renderPoseFramesPanel() {
    const keyframes = state.poseFrames;
    const liveFrame = state.poseFrameTracking ? state.livePoseFrame : null;
    const frames = liveFrame ? [liveFrame, ...keyframes] : keyframes;
    els.phaseKicker.textContent = "POSE KEYFRAMES";
    els.phaseTitle.textContent = "姿态关键帧";
    els.phaseTotal.textContent = liveFrame
      ? `${keyframes.length} 关键帧 · 实时帧`
      : `${keyframes.length} 帧`;
    if (!frames.length) {
      els.phaseList.innerHTML = `
        <div class="phase-empty">
          <span class="phase-empty-icon">AI · 33</span>
          <strong>${state.poseFrameTracking ? "逐帧跟踪已开启，等待当前帧人体姿态" : "还没有姿态关键帧"}</strong>
          <p>${
            state.poseFrameTracking
              ? "保持人物全身位于画面内并移动时间轴或步进。当前帧没有检测到完整人体时不会生成角度，避免显示错误数据。"
              : "识别当前暂停帧，或先标记触地/离地后提取每步的触地、支撑、离地、腾空和摆动帧。所有识别都在本机完成。"
          }</p>
        </div>
      `;
      return;
    }
    els.phaseList.innerHTML = frames
      .map((frame) => {
        const evaluation = evaluatePoseFrame(frame, frames);
        const angles = frame.angles;
        const ranges = poseReferenceRanges(frame.stage);
        const active = frame.id === state.poseSelectedId;
        const detail =
          ranges.mode === "air"
            ? `前膝 ${Math.round(angles.otherKnee)}° · 后膝 ${Math.round(angles.knee)}° · 分离 ${Math.round(angles.thighSeparation)}° · 回收 ${angles.heelRecoveryHeight.toFixed(2)}×`
            : `躯干 ${Math.round(angles.torsoLean)}° · 膝 ${Math.round(angles.knee)}° · 髋 ${Math.round(angles.hip)}° · 肘 ${
                angles.elbow !== null ? `${Math.round(angles.elbow)}°` : "--"
              }`;
        return `
          <button class="phase-item pose-frame-item${active ? " is-current" : ""}" type="button" data-phase="pose-${frame.id}" data-pose-id="${frame.id}" data-seek="${frame.time}">
            <span class="phase-swatch"></span>
            <span class="phase-info">
              <strong>${frame.label}<small>${formatPreciseSeconds(frame.time)} s</small></strong>
              <p>${detail}</p>
            </span>
            <span class="phase-stat"><strong>${evaluation.score}</strong><small>结构分</small></span>
          </button>
        `;
      })
      .join("");
  }

  function renderPoseInsights() {
    const frame = selectedPoseFrame();
    els.insightKicker.textContent = "COACHING NOTES";
    els.insightTitle.textContent = "动作解读与建议";
    els.insightNote.textContent = "按当前关键帧偏差排序";
    if (!frame) {
      const items = [
        {
          type: "STEP 01",
          icon: "AI",
          title: "先识别一个全身侧面关键帧",
          text: "保持人物全身入镜，点击“识别当前帧”。系统会提取 33 个关键点、叠加骨架并计算躯干、髋、膝、肘角度。",
          drill: "人物越大、越清晰，肩髋膝踝关键点越稳定。",
          seekTo: state.currentTime,
        },
        {
          type: "STEP 02",
          icon: "C",
          title: "用步态事件批量提取关键帧",
          text: "在“移动跟拍步态”先用 C / F 标记触地和离地，再回到这里点击“提取步态关键帧”，即可比较每一步的触地、支撑中期、离地、腾空和摆动姿态。",
          drill: "每一步提取 5 个关键帧，最多分析前 4 个完整步。每个阶段使用不同指标和参考区间。",
          seekTo: Math.max(0, state.analysis.duration * 0.5),
        },
        {
          type: "STEP 03",
          icon: "↗",
          title: "依据偏差获取训练建议",
          text: "每次选择关键帧后，解读会按落地位置、支撑膝、躯干前倾、摆臂与大腿分离度给出训练动作。",
          drill: "参考区间是训练提示，不是医学诊断或选材标准。",
          seekTo: 0,
        },
      ];
      els.insightGrid.innerHTML = items
        .map(
          (item) => `
            <article class="insight-card${item.type === "STEP 01" ? " is-primary" : ""}">
              <div class="insight-head"><span class="insight-icon">${item.icon}</span><span class="insight-type">${item.type}</span></div>
              <h3>${item.title}</h3>
              <p>${item.text}<span class="pose-drill">提示：${item.drill}</span></p>
              <span class="insight-action">定位相关时刻</span>
              <button type="button" aria-label="定位相关时刻" data-seek="${item.seekTo}" data-calibrate="false"></button>
            </article>
          `,
        )
        .join("");
      return;
    }
    const evaluation = evaluatePoseFrame(frame, state.poseFrames);
    els.insightGrid.innerHTML = evaluation.guidance
      .map(
        (item, index) => `
          <article class="insight-card${index === 0 ? " is-primary" : ""}">
            <div class="insight-head">
              <span class="insight-icon">${item.icon || (index === 0 ? "↑" : "≈")}</span>
              <span class="insight-type">${index === 0 ? "PRIORITY 01" : item.type}</span>
            </div>
            <h3>${item.title}</h3>
            <p>${item.text}<span class="pose-drill">训练建议：${item.drill}</span></p>
            ${
              item.model
                ? `<div class="pose-evidence">
                    <strong>${item.model}</strong>
                    <span>文献依据：${item.evidence}</span>
                    <p>${item.rationale || ""}</p>
                  </div>`
                : ""
            }
            ${
              item.winter
                ? `<div class="winter-cue">
                    <span>BUD WINTER · 教练提示</span>
                    <strong>${item.winter.title}</strong>
                    <p>${item.winter.cue}</p>
                    <small>${item.winter.check}</small>
                    <em>${item.winter.source}</em>
                  </div>`
                : ""
            }
            <span class="insight-action">${index === 0 ? "回看当前关键帧" : "定位到相关帧"}</span>
            <button type="button" aria-label="定位到相关帧" data-seek="${item.seekTo ?? frame.time}" data-calibrate="false"></button>
          </article>
        `,
      )
      .join("");
  }

  function renderTimelineStructure() {
    if (state.analysisMode === "gait") {
      renderGaitTimeline();
      return;
    }
    if (state.analysisMode === "pose") {
      renderPoseTimeline();
      return;
    }
    const a = state.analysis;
    const duration = a.duration;
    els.timelinePhases.innerHTML = "";
    els.timelineLabels.innerHTML = "";
    els.timelineEvents.innerHTML = "";

    if (a.prep.end > 0.06) {
      const prep = document.createElement("div");
      prep.className = "timeline-phase";
      prep.style.width = `${(a.prep.end / duration) * 100}%`;
      prep.style.background = PHASE_COLORS.prep;
      els.timelinePhases.appendChild(prep);
    }

    a.phases.forEach((phase, index) => {
      const band = document.createElement("div");
      band.className = "timeline-phase";
      band.style.width = `${((phase.end - phase.start) / duration) * 100}%`;
      band.style.background = phase.color;
      els.timelinePhases.appendChild(band);

      const label = document.createElement("span");
      label.style.left = `${(phase.start / duration) * 100}%`;
      label.style.width = `${((phase.end - phase.start) / duration) * 100}%`;
      label.innerHTML = `<i style="background:${phase.color}"></i>${phase.label}`;
      els.timelineLabels.appendChild(label);

      if (index > 0) {
        const line = document.createElement("div");
        line.className = "timeline-event-line";
        line.style.left = `${(phase.start / duration) * 100}%`;
        els.timelineEvents.appendChild(line);
      }
    });
    els.timeline.setAttribute("aria-valuemax", String(duration.toFixed(2)));
  }

  function renderGaitTimeline() {
    const a = state.analysis;
    const gait = computeGaitMetrics();
    const duration = Math.max(0.01, a.duration);
    els.timelinePhases.innerHTML = "";
    els.timelineLabels.innerHTML = "";
    els.timelineEvents.innerHTML = "";
    els.timeline.setAttribute("aria-valuemax", String(duration.toFixed(2)));

    const appendBand = (start, end, color, label = "") => {
      const width = Math.max(0, end - start);
      if (width <= 0.0001) return;
      const band = document.createElement("div");
      band.className = "timeline-phase";
      band.style.width = `${(width / duration) * 100}%`;
      band.style.background = color;
      band.style.opacity = label ? "0.82" : "0.22";
      els.timelinePhases.appendChild(band);
      if (label && (width / duration) * 100 >= 4.5) {
        const labelElement = document.createElement("span");
        labelElement.style.left = `${(start / duration) * 100}%`;
        labelElement.style.width = `${(width / duration) * 100}%`;
        labelElement.innerHTML = `<i style="background:${color}"></i>${label}`;
        els.timelineLabels.appendChild(labelElement);
      }
    };

    let cursor = 0;
    gait.entries.forEach((entry) => {
      if (entry.contactStart > cursor) appendBand(cursor, entry.contactStart, PHASE_COLORS.prep);
      if (entry.offTime !== null) {
        appendBand(entry.contactStart, entry.offTime, "#ff643f", "触地");
        cursor = entry.offTime;
      }
      if (entry.nextContact !== null) {
        appendBand(entry.offTime, entry.nextContact, "#5d8ff4", "腾空");
        cursor = entry.nextContact;
      }
    });
    if (cursor < duration) appendBand(cursor, duration, PHASE_COLORS.prep);

    if (!gait.events.length) {
      const label = document.createElement("span");
      label.style.left = "0";
      label.style.width = "100%";
      label.innerHTML = '<i style="background:#b8bbb3"></i>尚未标记触地 / 离地事件';
      els.timelineLabels.appendChild(label);
    }

    let contactIndex = 0;
    let offIndex = 0;
    gait.events.forEach((event) => {
      const isContact = event.type === "contact";
      if (isContact) contactIndex += 1;
      else offIndex += 1;
      const pin = document.createElement("div");
      pin.className = "gait-event-pin";
      pin.style.left = `${(event.t / duration) * 100}%`;
      pin.style.background = isContact ? "#ff643f" : "#5d8ff4";
      els.timelineEvents.appendChild(pin);

      const label = document.createElement("span");
      label.className = "timeline-event-label";
      label.style.left = `${(event.t / duration) * 100}%`;
      label.textContent = `${isContact ? "C" : "F"}${isContact ? contactIndex : offIndex}`;
      els.timelineEvents.appendChild(label);
    });
  }

  function renderPoseTimeline() {
    const a = state.analysis;
    const duration = Math.max(0.01, a.duration);
    renderGaitTimeline();
    els.timelineEvents.querySelectorAll(".gait-event-pin, .timeline-event-label").forEach((element) => element.remove());
    els.timelineLabels.innerHTML = "";
    const label = document.createElement("span");
    label.style.left = "0";
    label.style.width = "100%";
    const timelineText = state.poseFrameTracking
      ? state.livePoseFrame
        ? `逐帧跟踪中 · ${state.livePoseFrame.label}`
        : "逐帧跟踪中 · 等待当前帧识别"
      : state.poseFrames.length
        ? "姿态关键帧（触地 · 支撑 · 离地 · 腾空 · 摆动）"
        : "尚未提取姿态关键帧";
    label.innerHTML = `<i style="background:#5d8ff4"></i>${timelineText}`;
    els.timelineLabels.appendChild(label);
    state.poseFrames.forEach((frame) => {
      const pin = document.createElement("div");
      pin.className = `pose-frame-pin${frame.id === state.poseSelectedId ? " is-selected" : ""}`;
      pin.style.left = `${(frame.time / duration) * 100}%`;
      pin.style.background =
        frame.stage === "contact"
          ? "#ff643f"
          : frame.stage === "off"
            ? "#5d8ff4"
            : frame.stage === "flight"
              ? "#6f9cff"
              : frame.stage === "swing"
                ? "#b28cff"
                : "#c9ff4a";
      pin.title = frame.label;
      els.timelineEvents.appendChild(pin);
    });
  }

  function renderPhases() {
    const a = state.analysis;
    const { drivePhase, accelPhase, maxPhase, holdPhase, phaseAverage } = a.phaseStats;
    els.phaseTotal.textContent = `${a.activeDuration.toFixed(2)} s`;

    const rows = [];
    if (drivePhase) {
      rows.push({
        phase: drivePhase,
        stat: phaseAverage(drivePhase).toFixed(2),
        suffix: "均速 m/s",
        detail: `${(drivePhase.end - drivePhase.start).toFixed(2)} 秒 · ${drivePhase.description}`,
        index: "01",
      });
    }
    if (accelPhase) {
      const startSpeed = interpolateCurve(a.curve, accelPhase.start);
      const endSpeed = interpolateCurve(a.curve, accelPhase.end);
      const acceleration = Math.max(0, (endSpeed - startSpeed) / Math.max(0.1, accelPhase.end - accelPhase.start));
      rows.push({
        phase: accelPhase,
        stat: acceleration.toFixed(2),
        suffix: "m/s²",
        detail: `${(accelPhase.end - accelPhase.start).toFixed(2)} 秒 · ${accelPhase.description}`,
        index: "02",
      });
    }
    if (maxPhase) {
      rows.push({
        phase: maxPhase,
        stat: a.peak.speed.toFixed(2),
        suffix: "峰值 m/s",
        detail: `${(maxPhase.end - maxPhase.start).toFixed(2)} 秒 · ${maxPhase.description}`,
        index: "03",
      });
    }
    if (holdPhase) {
      rows.push({
        phase: holdPhase,
        stat: `${Math.round(a.retention * 100)}`,
        suffix: "% 峰值保持",
        detail: `${(holdPhase.end - holdPhase.start).toFixed(2)} 秒 · 末速 ${a.endSpeed.toFixed(2)} m/s`,
        index: "04",
      });
    }

    els.phaseList.innerHTML = rows
      .map(
        (row) => `
          <button class="phase-item" type="button" data-phase="${row.phase.key}" data-seek="${row.phase.start}">
            <span class="phase-swatch" style="background:${row.phase.color}"></span>
            <span class="phase-info">
              <strong>${row.phase.label}<small>${row.index} · ${formatTimer(row.phase.start)}–${formatTimer(row.phase.end)}</small></strong>
              <p>${row.detail}</p>
            </span>
            <span class="phase-stat">
              <strong>${row.stat}</strong>
              <small>${row.suffix}</small>
            </span>
          </button>
        `,
      )
      .join("");
  }

  function renderInsights() {
    const a = state.analysis;
    els.insightGrid.innerHTML = a.insights
      .map((item) => {
        const toneClass = item.tone === "primary" ? " is-primary" : item.tone === "warning" ? " is-warning" : "";
        const icon = item.tone === "warning" ? "!" : item.type === "STRENGTH" ? "↗" : item.type === "MOMENTUM" ? "≈" : item.type === "CADENCE" ? "∿" : "↑";
        return `
          <article class="insight-card${toneClass}">
            <div class="insight-head">
              <span class="insight-icon">${icon}</span>
              <span class="insight-type">${item.type}</span>
            </div>
            <h3>${item.title}</h3>
            <p>${item.text}</p>
            ${
              item.winter
                ? `<div class="winter-cue">
                    <span>BUD WINTER · 教练提示</span>
                    <strong>${item.winter.title}</strong>
                    <p>${item.winter.cue}</p>
                    <small>${item.winter.check}</small>
                    <em>${item.winter.source}</em>
                  </div>`
                : ""
            }
            <span class="insight-action">${item.action}</span>
            <button type="button" aria-label="${item.action}" data-seek="${item.seekTo ?? ""}" data-calibrate="${item.calibrate ? "true" : "false"}"></button>
          </article>
        `;
      })
      .join("");
  }

  function currentPhaseAt(time) {
    const a = state.analysis;
    if (!a || time < a.startTime) {
      return { key: "prep", label: "准备姿势", color: PHASE_COLORS.prep, start: 0, end: a?.startTime || 0 };
    }
    return a.phases.find((phase) => time >= phase.start && time <= phase.end) || a.phases[a.phases.length - 1] || {
      key: "drive",
      label: "起跑驱动",
      color: PHASE_COLORS.drive,
    };
  }

  function updatePlayheadUI() {
    const a = state.analysis;
    if (!a) return;
    const duration = Math.max(0.01, a.duration);
    const time = clamp(state.currentTime, 0, a.duration);
    const percent = (time / duration) * 100;
    const isGait = state.analysisMode === "gait";
    const isPose = state.analysisMode === "pose";
    const phase = isGait ? currentGaitStateAt(time) : isPose ? currentPoseStateAt() : currentPhaseAt(time);

    els.timelineProgress.style.width = `${percent}%`;
    els.timelineThumb.style.left = `${percent}%`;
    els.timeline.setAttribute("aria-valuenow", time.toFixed(3));
    els.currentTimeLabel.textContent = formatClock(time);
    els.timecodeBadge.textContent = formatTimecode(time);
    els.phaseBadge.textContent = phase.label;
    els.phaseBadge.style.color =
      phase.key === "prep" || phase.key === "gait-idle" || phase.key === "pose-empty" ? "#fff" : phase.color;

    els.playButton.classList.toggle("is-playing", state.playing);
    els.playButton.setAttribute("aria-label", state.playing ? "暂停" : "播放");

    const activeGaitIndex = isGait
      ? computeGaitMetrics().entries.findIndex((entry) => {
          const end = entry.nextContact ?? entry.offTime ?? duration;
          return time >= entry.contactStart && time <= end;
        })
      : -1;
    const selectedPose = isPose ? selectedPoseFrame() : null;
    $$(".phase-item", els.phaseList).forEach((item) => {
      const activeKey = isPose
        ? selectedPose
          ? `pose-${selectedPose.id}`
          : ""
        : isGait
          ? activeGaitIndex >= 0
            ? `gait-step-${activeGaitIndex + 1}`
            : ""
          : phase.key;
      item.classList.toggle("is-current", item.dataset.phase === activeKey);
    });

    const svg = els.velocityChart;
    const line = svg.querySelector(".chart-playhead");
    const dot = svg.querySelector(".chart-playhead-dot");
    const margin = state.chartSize.margin;
    const size = state.chartSize;
    if (line && dot && margin && size.width) {
      const x = margin.left + (time / duration) * (size.width - margin.left - margin.right);
      let y;
      if (svg.dataset.chartMode === "gait" || svg.dataset.chartMode === "pose") {
        y = margin.top + (size.height - margin.top - margin.bottom) * 0.5;
      } else {
        const yMax = Number(svg.dataset.yMax || 10);
        y = margin.top + (1 - interpolateCurve(a.curve, time) / yMax) * (size.height - margin.top - margin.bottom);
      }
      line.setAttribute("x1", x);
      line.setAttribute("x2", x);
      line.setAttribute("y1", margin.top);
      line.setAttribute("y2", size.height - margin.bottom);
      dot.setAttribute("cx", x);
      dot.setAttribute("cy", y);
    }

    if (state.source === "video" && !state.playing && els.video.readyState >= 1) {
      // 时间由外部 seek 驱动，无需回写 currentTime，避免 seeked 抖动。
    }
  }

  /* -----------------------------------------------------------------------
     速度曲线
  ----------------------------------------------------------------------- */

  function buildChartPaths(a, width, height, margin, yMax) {
    const innerW = width - margin.left - margin.right;
    const innerH = height - margin.top - margin.bottom;
    const xOf = (t) => margin.left + (t / a.duration) * innerW;
    const yOf = (speed) => margin.top + (1 - clamp(speed, 0, yMax) / yMax) * innerH;
    const points = a.curve.map((point) => [xOf(point.t), yOf(point.speed)]);
    const linePath = points.map(([x, y], i) => `${i === 0 ? "M" : "L"}${x.toFixed(2)} ${y.toFixed(2)}`).join(" ");
    const baseY = margin.top + innerH;
    const areaPath = `${linePath} L${points[points.length - 1][0].toFixed(2)} ${baseY} L${points[0][0].toFixed(2)} ${baseY} Z`;
    return { innerW, innerH, xOf, yOf, linePath, areaPath };
  }

  function niceCeil(value) {
    if (value <= 4) return 4;
    if (value <= 6) return 6;
    if (value <= 8) return 8;
    if (value <= 10) return 10;
    if (value <= 12) return 12;
    return Math.ceil(value / 2) * 2;
  }

  function renderChart() {
    const a = state.analysis;
    if (!a) return;
    if (state.analysisMode === "gait") {
      renderGaitChart();
      return;
    }
    if (state.analysisMode === "pose") {
      renderPoseChart();
      return;
    }
    els.chartKicker.textContent = "VELOCITY PROFILE";
    els.chartTitle.textContent = "速度曲线";
    els.chartLegend.innerHTML = `
      <span><i class="legend-line"></i> 估算速度</span>
      <span><i class="legend-peak"></i> 峰值</span>
      <span class="chart-hint">移动鼠标查看任意时刻</span>
    `;
    els.velocityChart.setAttribute("aria-label", "短跑速度随时间变化曲线");
    const rect = els.chartStage.getBoundingClientRect();
    const width = Math.max(320, Math.round(rect.width - 20));
    const height = Math.max(220, Math.round(rect.height - 12));
    const margin = { top: 34, right: 20, bottom: 34, left: 46 };
    const yMax = niceCeil(Math.max(4, a.peak.speed * 1.22));
    const chart = buildChartPaths(a, width, height, margin, yMax);
    state.chartSize = { width, height, margin };
    const svg = els.velocityChart;
    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    svg.dataset.chartMode = "speed";
    svg.dataset.yMax = String(yMax);

    const grid = [];
    const tickCount = 4;
    for (let i = 0; i <= tickCount; i += 1) {
      const value = (yMax / tickCount) * i;
      const y = chart.yOf(value);
      grid.push(`
        <line class="chart-grid-line" x1="${margin.left}" x2="${width - margin.right}" y1="${y}" y2="${y}"></line>
        <text class="chart-axis-label" x="${margin.left - 10}" y="${y + 3}" text-anchor="end">${value.toFixed(value % 1 === 0 ? 0 : 1)}</text>
      `);
    }

    const xTickStep = a.duration <= 7 ? 1 : a.duration <= 14 ? 2 : a.duration <= 30 ? 5 : 10;
    for (let t = 0; t <= a.duration + 0.001; t += xTickStep) {
      const x = chart.xOf(t);
      grid.push(`<text class="chart-axis-label" x="${x}" y="${height - 10}" text-anchor="middle">${t.toFixed(t % 1 === 0 ? 0 : 1)}s</text>`);
      grid.push(`<line x1="${x}" x2="${x}" y1="${margin.top}" y2="${height - margin.bottom}" stroke="rgba(19,24,17,.055)" stroke-width="1"></line>`);
    }
    grid.push(`<text class="chart-axis-label" x="${margin.left - 10}" y="${margin.top - 15}" text-anchor="end">m/s</text>`);

    const phaseBands = a.phases
      .map((phase, index) => {
        const x1 = chart.xOf(phase.start);
        const x2 = chart.xOf(phase.end);
        const labelX = x1 + 8;
        return `
          <rect class="chart-phase-band" x="${x1}" y="${margin.top}" width="${Math.max(0, x2 - x1)}" height="${chart.innerH}" fill="${phase.color}"></rect>
          ${x2 - x1 > 68 ? `<text class="chart-phase-label" x="${labelX}" y="${margin.top + 13}">${phase.key === "hold" ? `04 ${phase.label}` : `0${index + 1} ${phase.label}`}</text>` : ""}
        `;
      })
      .join("");

    const peakX = chart.xOf(a.peak.t);
    const peakY = chart.yOf(a.peak.speed);
    const peakLabelX = clamp(peakX + (peakX > width * 0.72 ? -72 : 10), margin.left, width - margin.right - 64);
    const peakLabelY = clamp(peakY - 14, margin.top + 13, height - margin.bottom - 8);

    svg.innerHTML = `
      <defs>
        <linearGradient id="chartAreaGradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stop-color="#c9ff4a" stop-opacity=".55"></stop>
          <stop offset=".6" stop-color="#c9ff4a" stop-opacity=".15"></stop>
          <stop offset="1" stop-color="#c9ff4a" stop-opacity="0"></stop>
        </linearGradient>
        <clipPath id="chartClip">
          <rect x="${margin.left - 2}" y="${margin.top - 2}" width="${chart.innerW + 4}" height="${chart.innerH + 4}"></rect>
        </clipPath>
      </defs>
      ${phaseBands}
      ${grid.join("")}
      <g clip-path="url(#chartClip)">
        <path class="chart-area" d="${chart.areaPath}"></path>
        <path class="chart-line" d="${chart.linePath}"></path>
      </g>
      <line class="chart-peak-line" x1="${peakX}" x2="${peakX}" y1="${peakY}" y2="${height - margin.bottom}"></line>
      <circle class="chart-peak-dot" cx="${peakX}" cy="${peakY}" r="6"></circle>
      <text class="chart-peak-text" x="${peakLabelX}" y="${peakLabelY}">峰值 ${a.peak.speed.toFixed(2)} m/s</text>
      <line class="chart-playhead" x1="${margin.left}" x2="${margin.left}" y1="${margin.top}" y2="${height - margin.bottom}"></line>
      <circle class="chart-playhead-dot" cx="${margin.left}" cy="${height - margin.bottom}" r="5.5"></circle>
      <line class="chart-hover-line" x1="0" x2="0" y1="${margin.top}" y2="${height - margin.bottom}" visibility="hidden"></line>
      <circle class="chart-hover-dot" cx="0" cy="0" r="5" visibility="hidden"></circle>
      <rect class="chart-hover-zone" x="${margin.left}" y="${margin.top}" width="${chart.innerW}" height="${chart.innerH}"></rect>
    `;
    updatePlayheadUI();
  }

  function renderGaitChart() {
    const a = state.analysis;
    const gait = computeGaitMetrics();
    els.chartKicker.textContent = "GAIT TIMELINE";
    els.chartTitle.textContent = "触地与腾空时序";
    els.chartLegend.innerHTML = `
      <span><i class="gait-legend-contact"></i> 触地</span>
      <span><i class="gait-legend-flight"></i> 腾空</span>
      <span class="chart-hint">点击任意时刻定位</span>
    `;
    els.velocityChart.setAttribute("aria-label", "每一大步的触地与腾空时间条");
    const rect = els.chartStage.getBoundingClientRect();
    const width = Math.max(320, Math.round(rect.width - 20));
    const height = Math.max(220, Math.round(rect.height - 12));
    const margin = { top: 26, right: 18, bottom: 34, left: 48 };
    const innerW = width - margin.left - margin.right;
    const innerH = height - margin.top - margin.bottom;
    const xOf = (time) => margin.left + (clamp(time, 0, a.duration) / a.duration) * innerW;
    const svg = els.velocityChart;
    state.chartSize = { width, height, margin };
    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    svg.dataset.chartMode = "gait";
    delete svg.dataset.yMax;

    const ticks = [];
    const xTickStep = a.duration <= 7 ? 1 : a.duration <= 14 ? 2 : a.duration <= 30 ? 5 : 10;
    for (let t = 0; t <= a.duration + 0.001; t += xTickStep) {
      const x = xOf(t);
      ticks.push(`
        <line class="chart-grid-line" x1="${x}" x2="${x}" y1="${margin.top}" y2="${height - margin.bottom}"></line>
        <text class="chart-axis-label" x="${x}" y="${height - 10}" text-anchor="middle">${t.toFixed(t % 1 === 0 ? 0 : 1)}s</text>
      `);
    }

    let bars = "";
    if (!gait.entries.length) {
      const centerX = margin.left + innerW * 0.5;
      const centerY = margin.top + innerH * 0.5;
      bars = `
        <rect x="${margin.left + 8}" y="${margin.top + 6}" width="${innerW - 16}" height="${innerH - 12}" rx="14" fill="rgba(19,24,17,.025)" stroke="rgba(19,24,17,.16)" stroke-dasharray="6 7"></rect>
        <circle cx="${centerX}" cy="${centerY - 28}" r="22" fill="#ffe2d9"></circle>
        <text x="${centerX}" y="${centerY - 23}" text-anchor="middle" fill="#b44327" font-family="Bahnschrift, sans-serif" font-size="14" font-weight="800">C → F</text>
        <text class="chart-empty-title" x="${centerX}" y="${centerY + 13}" text-anchor="middle">还没有可绘制的步态周期</text>
        <text class="chart-empty-subtitle" x="${centerX}" y="${centerY + 32}" text-anchor="middle">在视频中依次标记触地、离地、下一次触地</text>
      `;
    } else {
      const rowHeight = innerH / Math.max(1, gait.entries.length);
      const barHeight = clamp(rowHeight * 0.52, 7, 16);
      bars = gait.entries
        .map((entry, index) => {
          const centerY = margin.top + (index + 0.5) * rowHeight;
          const y = centerY - barHeight * 0.5;
          const x1 = xOf(entry.contactStart);
          const contactEnd = entry.offTime !== null ? xOf(entry.offTime) : x1 + 3;
          const contactWidth = Math.max(2, contactEnd - x1);
          let row = `
            <text class="chart-axis-label" x="${margin.left - 9}" y="${centerY + 3}" text-anchor="end">#${String(entry.index).padStart(2, "0")}</text>
            <rect class="gait-bar-contact" x="${x1}" y="${y}" width="${contactWidth}" height="${barHeight}" rx="${Math.min(4, barHeight * 0.3)}"></rect>
          `;
          if (contactWidth >= 30) {
            row += `<text class="gait-bar-label" x="${x1 + contactWidth * 0.5}" y="${centerY + 3}" text-anchor="middle">触地</text>`;
          }
          if (entry.flightDuration !== null) {
            const x2 = xOf(entry.offTime);
            const x3 = xOf(entry.nextContact);
            const flightWidth = Math.max(2, x3 - x2);
            row += `<rect class="gait-bar-flight" x="${x2}" y="${y}" width="${flightWidth}" height="${barHeight}" rx="${Math.min(4, barHeight * 0.3)}"></rect>`;
            if (flightWidth >= 30) {
              row += `<text class="gait-bar-label" x="${x2 + flightWidth * 0.5}" y="${centerY + 3}" text-anchor="middle">腾空</text>`;
            }
          } else if (entry.offTime === null) {
            row += `<line x1="${x1 + 3}" x2="${x1 + 3}" y1="${y - 3}" y2="${y + barHeight + 3}" stroke="#ff643f" stroke-width="1.5" stroke-dasharray="3 3"></line>`;
          }
          return row;
        })
        .join("");
    }

    svg.innerHTML = `
      ${ticks.join("")}
      <line class="chart-grid-line" x1="${margin.left}" x2="${width - margin.right}" y1="${height - margin.bottom}" y2="${height - margin.bottom}"></line>
      ${bars}
      <line class="chart-playhead" x1="${margin.left}" x2="${margin.left}" y1="${margin.top}" y2="${height - margin.bottom}"></line>
      <circle class="chart-playhead-dot" cx="${margin.left}" cy="${margin.top + innerH * 0.5}" r="5.5"></circle>
      <line class="chart-hover-line" x1="0" x2="0" y1="${margin.top}" y2="${height - margin.bottom}" visibility="hidden"></line>
      <circle class="chart-hover-dot" cx="0" cy="${margin.top + innerH * 0.5}" r="5" visibility="hidden"></circle>
      <rect class="chart-hover-zone" x="${margin.left}" y="${margin.top}" width="${innerW}" height="${innerH}"></rect>
    `;
    updatePlayheadUI();
  }

  function renderPoseChart() {
    const a = state.analysis;
    const frame = selectedPoseFrame();
    els.chartKicker.textContent = "POSE ANGLES";
    els.chartTitle.textContent = "关键帧关节角度";
    els.chartLegend.innerHTML = `
      <span><i class="pose-legend-value"></i> 当前角度</span>
      <span><i class="pose-legend-range"></i> 参考区间</span>
      <span class="chart-hint">色带为当前阶段参考区间</span>
    `;
    els.velocityChart.setAttribute("aria-label", "当前姿态关键帧的躯干、支撑膝、支撑髋与肘屈角");
    const rect = els.chartStage.getBoundingClientRect();
    const width = Math.max(320, Math.round(rect.width - 20));
    const height = Math.max(220, Math.round(rect.height - 12));
    const margin = { top: 24, right: 18, bottom: 26, left: 52 };
    const innerW = width - margin.left - margin.right;
    const innerH = height - margin.top - margin.bottom;
    const svg = els.velocityChart;
    state.chartSize = { width, height, margin };
    svg.setAttribute("viewBox", `0 0 ${width} ${height}`);
    svg.dataset.chartMode = "pose";
    delete svg.dataset.yMax;

    if (!frame) {
      const cx = margin.left + innerW * 0.5;
      const cy = margin.top + innerH * 0.5;
      svg.innerHTML = `
        <rect x="${margin.left + 8}" y="${margin.top + 4}" width="${innerW - 16}" height="${innerH - 8}" rx="14" fill="rgba(19,24,17,.025)" stroke="rgba(19,24,17,.16)" stroke-dasharray="6 7"></rect>
        <circle cx="${cx}" cy="${cy - 27}" r="22" fill="#dfe8ff"></circle>
        <text x="${cx}" y="${cy - 22}" text-anchor="middle" fill="#315eb8" font-family="Bahnschrift, sans-serif" font-size="15" font-weight="800">33</text>
        <text class="chart-empty-title" x="${cx}" y="${cy + 13}" text-anchor="middle">还没有姿态关键帧</text>
        <text class="chart-empty-subtitle" x="${cx}" y="${cy + 32}" text-anchor="middle">点击下方“识别当前帧”或“提取步态关键帧”</text>
        <line class="chart-playhead" x1="${margin.left}" x2="${margin.left}" y1="${margin.top}" y2="${height - margin.bottom}"></line>
        <circle class="chart-playhead-dot" cx="${margin.left}" cy="${cy}" r="5.5"></circle>
      `;
      updatePlayheadUI();
      return;
    }

    const angles = frame.angles;
    const ranges = poseReferenceRanges(frame.stage);
    const rows =
      ranges.mode === "air"
        ? [
            { label: "躯干前倾", value: angles.torsoLean, max: 45, range: ranges.torso, color: "#ff643f", unit: "°" },
            { label: "前摆膝角", value: angles.otherKnee, max: 180, range: ranges.frontKnee, color: "#b7eb3f", unit: "°" },
            { label: "后方腿膝角", value: angles.knee, max: 180, range: ranges.rearKnee, color: "#5d8ff4", unit: "°" },
            { label: "大腿分离", value: angles.thighSeparation, max: 180, range: ranges.split, color: "#9a7cf5", unit: "°" },
            { label: "肘屈角", value: angles.elbow, max: 180, range: ranges.elbow, color: "#f2b84b", unit: "°" },
          ]
        : [
            { label: "躯干前倾", value: angles.torsoLean, max: 45, range: ranges.torso, color: "#ff643f", unit: "°" },
            { label: `${ranges.label}膝角`, value: angles.knee, max: 180, range: ranges.knee, color: "#b7eb3f", unit: "°" },
            { label: `${ranges.label}髋角`, value: angles.hip, max: 180, range: ranges.hip, color: "#5d8ff4", unit: "°" },
            { label: "肘屈角", value: angles.elbow, max: 180, range: ranges.elbow, color: "#f2b84b", unit: "°" },
          ];
    const rowHeight = innerH / rows.length;
    const barX = margin.left + 48;
    const barW = innerW - 86;
    const bars = rows
      .map((row, index) => {
        const centerY = margin.top + (index + 0.5) * rowHeight;
        const barH = 10;
        const y = centerY - barH * 0.5;
        const xOf = (value) => barX + (clamp(value, 0, row.max) / row.max) * barW;
        const lowX = xOf(row.range[0]);
        const highX = xOf(row.range[1]);
        const valueX = row.value !== null && Number.isFinite(row.value) ? xOf(row.value) : barX;
        return `
          <text x="${margin.left + 40}" y="${centerY + 4}" text-anchor="end" fill="#5f665d" font-family="Microsoft YaHei, sans-serif" font-size="10" font-weight="700">${row.label}</text>
          <rect x="${barX}" y="${y}" width="${barW}" height="${barH}" rx="5" fill="#e7e5dc"></rect>
          <rect x="${lowX}" y="${y - 3}" width="${Math.max(4, highX - lowX)}" height="${barH + 6}" rx="5" fill="${row.color}" opacity=".24"></rect>
          ${
            row.value !== null && Number.isFinite(row.value)
              ? `<rect x="${barX}" y="${y}" width="${Math.max(2, valueX - barX)}" height="${barH}" rx="5" fill="${row.color}"></rect>
                 <circle cx="${valueX}" cy="${centerY}" r="5.5" fill="#fff" stroke="${row.color}" stroke-width="3"></circle>
                 <text x="${barX + barW + 11}" y="${centerY + 4}" fill="#131811" font-family="Bahnschrift, sans-serif" font-size="12" font-weight="800">${Math.round(row.value)}°</text>`
              : `<text x="${barX + barW + 11}" y="${centerY + 4}" fill="#8d928a" font-family="Bahnschrift, sans-serif" font-size="11">--</text>`
          }
        `;
      })
      .join("");

    svg.innerHTML = `
      ${bars}
      <line class="chart-playhead" x1="${margin.left}" x2="${margin.left}" y1="${margin.top}" y2="${height - margin.bottom}"></line>
      <circle class="chart-playhead-dot" cx="${margin.left}" cy="${margin.top + innerH * 0.5}" r="5.5"></circle>
      <line class="chart-hover-line" x1="0" x2="0" y1="${margin.top}" y2="${height - margin.bottom}" visibility="hidden"></line>
      <circle class="chart-hover-dot" cx="0" cy="${margin.top + innerH * 0.5}" r="5" visibility="hidden"></circle>
      <rect class="chart-hover-zone" x="${margin.left}" y="${margin.top}" width="${innerW}" height="${innerH}"></rect>
    `;
    updatePlayheadUI();
  }

  function handleChartPointer(event, click = false) {
    const a = state.analysis;
    if (!a) return;
    const svgRect = els.velocityChart.getBoundingClientRect();
    const localX = ((event.clientX - svgRect.left) / svgRect.width) * state.chartSize.width;
    const { margin, width, height } = state.chartSize;
    const innerW = width - margin.left - margin.right;
    const ratio = clamp((localX - margin.left) / innerW, 0, 1);
    const time = ratio * a.duration;
    if (click) {
      if (state.analysisMode === "pose") {
        const frame = selectedPoseFrame();
        if (frame) seekTo(frame.time);
      } else {
        seekTo(time);
      }
      return;
    }
    const isPose = state.analysisMode === "pose";
    const isGait = state.analysisMode === "gait";
    const speed = isGait ? null : interpolateCurve(a.curve, time);
    const yMax = Number(els.velocityChart.dataset.yMax || 10);
    const y = isGait || isPose
      ? margin.top + (height - margin.top - margin.bottom) * 0.5
      : margin.top + (1 - clamp(speed, 0, yMax) / yMax) * (height - margin.top - margin.bottom);
    const x = margin.left + ratio * innerW;
    const hoverLine = els.velocityChart.querySelector(".chart-hover-line");
    const hoverDot = els.velocityChart.querySelector(".chart-hover-dot");
    if (hoverLine && hoverDot) {
      hoverLine.setAttribute("x1", x);
      hoverLine.setAttribute("x2", x);
      hoverDot.setAttribute("cx", x);
      hoverDot.setAttribute("cy", y);
      hoverLine.setAttribute("visibility", "visible");
      hoverDot.setAttribute("visibility", "visible");
    }
    const phase = isGait ? currentGaitStateAt(time) : currentPhaseAt(time);
    els.tooltipTime.textContent = `${formatPreciseSeconds(time)} s`;
    if (isPose) {
      const frame = selectedPoseFrame();
      els.tooltipSpeed.innerHTML = frame ? `${frame.label} <small>${Math.round(frame.angles.knee)}° 膝</small>` : "等待姿态识别";
      els.tooltipPhase.textContent = frame ? `躯干 ${Math.round(frame.angles.torsoLean)}° · 髋 ${Math.round(frame.angles.hip)}°` : "点击下方按钮识别";
    } else if (isGait) {
      const entry = computeGaitMetrics().entries.find((item) => {
        const end = item.nextContact ?? item.offTime ?? a.duration;
        return time >= item.contactStart && time <= end;
      });
      els.tooltipSpeed.innerHTML = `${phase.label}${entry ? ` <small>#${entry.index}</small>` : ""}`;
      els.tooltipPhase.textContent = entry ? `第 ${entry.index} 步 · 事件时序` : "等待逐帧标注";
    } else {
      els.tooltipSpeed.innerHTML = `${speed.toFixed(2)} <small>m/s</small>`;
      els.tooltipPhase.textContent = phase.label;
    }
    els.chartTooltip.hidden = false;
    const stageRect = els.chartStage.getBoundingClientRect();
    const pointerX = event.clientX - stageRect.left;
    const tooltipWidth = 124;
    const left = clamp(pointerX + 14, 8, stageRect.width - tooltipWidth - 8);
    els.chartTooltip.style.left = `${pointerX > stageRect.width * 0.72 ? pointerX - tooltipWidth - 14 : left}px`;
    els.chartTooltip.style.top = `${clamp(event.clientY - stageRect.top - 62, 8, stageRect.height - 90)}px`;
  }

  function hideChartHover() {
    els.chartTooltip.hidden = true;
    const hoverLine = els.velocityChart.querySelector(".chart-hover-line");
    const hoverDot = els.velocityChart.querySelector(".chart-hover-dot");
    hoverLine?.setAttribute("visibility", "hidden");
    hoverDot?.setAttribute("visibility", "hidden");
  }

  /* -----------------------------------------------------------------------
     画布绘制：示例动画与轨迹叠加
  ----------------------------------------------------------------------- */

  function fitCanvas(canvas) {
    const rect = canvas.getBoundingClientRect();
    const width = Math.max(1, rect.width);
    const height = Math.max(1, rect.height);
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    const pixelWidth = Math.round(width * dpr);
    const pixelHeight = Math.round(height * dpr);
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
    }
    const ctx = canvas.getContext("2d");
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    return { ctx, width, height };
  }

  function roundRect(ctx, x, y, width, height, radius) {
    const r = Math.min(radius, width * 0.5, height * 0.5);
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.arcTo(x + width, y, x + width, y + height, r);
    ctx.arcTo(x + width, y + height, x, y + height, r);
    ctx.arcTo(x, y + height, x, y, r);
    ctx.arcTo(x, y, x + width, y, r);
    ctx.closePath();
  }

  function drawDemoRunner(ctx, x, groundY, t, progress, speedRatio, cadence, accent) {
    const scale = groundY / 330;
    const s = scale;
    const phase = Math.PI * (t + 0.1) * cadence + 0.35;
    const stride = speedRatio * (39 + 9 * progress) * s;
    const bob = Math.abs(Math.sin(phase)) * (2.2 + speedRatio * 2.2) * s;
    const hip = {
      x: x - 4 * s,
      y: groundY - (67 + bob) * s,
    };
    const lean = lerp(0.34, 0.09, clamp(progress * 2.5, 0, 1));
    const shoulder = {
      x: hip.x + Math.sin(lean) * 57 * s,
      y: hip.y - Math.cos(lean) * 57 * s,
    };
    const neck = {
      x: shoulder.x + Math.sin(lean) * 9 * s,
      y: shoulder.y - Math.cos(lean) * 9 * s,
    };
    const head = {
      x: neck.x + 7 * s,
      y: neck.y - 10 * s,
      r: 12.5 * s,
    };

    ctx.save();
    ctx.lineCap = "round";
    ctx.lineJoin = "round";

    // 阴影
    const shadow = ctx.createRadialGradient(x, groundY + 3 * s, 2, x, groundY + 3 * s, 62 * s);
    shadow.addColorStop(0, "rgba(0,0,0,.55)");
    shadow.addColorStop(1, "rgba(0,0,0,0)");
    ctx.fillStyle = shadow;
    ctx.beginPath();
    ctx.ellipse(x, groundY + 3 * s, 62 * s, 10 * s, 0, 0, Math.PI * 2);
    ctx.fill();

    function drawLeg(legPhase, back) {
      const swing = Math.cos(legPhase);
      const lift = Math.max(0, Math.sin(legPhase));
      const forward = swing * stride;
      const footX = hip.x + forward;
      const footLift = lift * (34 + speedRatio * 14) * s;
      const foot = {
        x: footX + (forward > 20 * s ? 9 * s : 0),
        y: groundY - footLift - (swing < -0.25 ? 5 * s : 0),
      };
      const knee = {
        x: (hip.x + foot.x) * 0.5 + (swing > 0.05 ? 15 * s : -4 * s),
        y: (hip.y + foot.y) * 0.5 - (9 + lift * 8) * s,
      };
      ctx.beginPath();
      ctx.moveTo(hip.x, hip.y);
      ctx.quadraticCurveTo(knee.x, knee.y, foot.x, foot.y);
      ctx.strokeStyle = back ? "rgba(235,244,219,.56)" : accent;
      ctx.lineWidth = (back ? 10.5 : 11.5) * s;
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(foot.x - 4 * s, foot.y + 1 * s);
      ctx.lineTo(foot.x + 9 * s, foot.y + 1 * s);
      ctx.strokeStyle = back ? "rgba(235,244,219,.56)" : "#f5f8ef";
      ctx.lineWidth = 5.5 * s;
      ctx.stroke();
    }

    function drawArm(armPhase, back) {
      const swing = Math.cos(armPhase);
      const elbow = {
        x: shoulder.x + swing * 16 * s + 6 * s,
        y: shoulder.y + (27 - Math.abs(swing) * 3) * s,
      };
      const hand = {
        x: shoulder.x + swing * 34 * s + (swing > 0 ? 16 : 5) * s,
        y: shoulder.y + (17 - swing * 11) * s,
      };
      ctx.beginPath();
      ctx.moveTo(shoulder.x, shoulder.y + 2 * s);
      ctx.lineTo(elbow.x, elbow.y);
      ctx.lineTo(hand.x, hand.y);
      ctx.strokeStyle = back ? "rgba(235,244,219,.48)" : "#f0f6e8";
      ctx.lineWidth = (back ? 8.5 : 9.5) * s;
      ctx.stroke();
    }

    drawLeg(phase + Math.PI, true);
    drawArm(phase, true);

    // 躯干
    ctx.beginPath();
    ctx.moveTo(hip.x, hip.y);
    ctx.lineTo(shoulder.x, shoulder.y);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 20 * s;
    ctx.stroke();

    drawLeg(phase, false);
    drawArm(phase + Math.PI, false);

    // 头与颈部
    ctx.beginPath();
    ctx.moveTo(shoulder.x, shoulder.y - 1 * s);
    ctx.lineTo(neck.x, neck.y);
    ctx.strokeStyle = accent;
    ctx.lineWidth = 10 * s;
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(head.x, head.y, head.r, 0, Math.PI * 2);
    ctx.fillStyle = "#f3f7eb";
    ctx.fill();
    ctx.beginPath();
    ctx.arc(head.x + 2 * s, head.y - 3 * s, 10 * s, Math.PI * 1.06, Math.PI * 1.96);
    ctx.strokeStyle = "#121810";
    ctx.lineWidth = 5 * s;
    ctx.stroke();

    ctx.restore();
  }

  function drawDemoScene(timestamp = 0) {
    if (state.source !== "demo" || state.view !== "workspace" || !state.analysis) return;
    const { ctx, width: w, height: h } = fitCanvas(els.demoCanvas);
    const a = state.analysis;
    const time = state.currentTime;
    const groundY = h * 0.79;
    const horizon = h * 0.43;
    const p = interpolateSample(a.curve, time, "pos") / a.distance;
    const speed = interpolateCurve(a.curve, time);
    const speedRatio = clamp(speed / Math.max(0.1, a.peak.speed), 0, 1);
    const cadence = a.cadence || 4.2;

    // 天空与远处场馆
    const sky = ctx.createLinearGradient(0, 0, 0, horizon);
    sky.addColorStop(0, "#0c140d");
    sky.addColorStop(1, "#263925");
    ctx.fillStyle = sky;
    ctx.fillRect(0, 0, w, horizon + 2);

    const glow = ctx.createRadialGradient(w * 0.68, h * 0.05, 8, w * 0.68, h * 0.05, w * 0.42);
    glow.addColorStop(0, "rgba(201,255,74,.19)");
    glow.addColorStop(0.45, "rgba(201,255,74,.055)");
    glow.addColorStop(1, "rgba(201,255,74,0)");
    ctx.fillStyle = glow;
    ctx.fillRect(0, 0, w, horizon);

    // 看台剪影
    ctx.fillStyle = "#172317";
    ctx.beginPath();
    ctx.moveTo(0, horizon);
    for (let x = 0; x <= w; x += w / 12) {
      const height = (0.31 + 0.07 * Math.sin(x * 0.037) + 0.035 * Math.cos(x * 0.081)) * h;
      ctx.lineTo(x, horizon - height);
    }
    ctx.lineTo(w, horizon);
    ctx.closePath();
    ctx.fill();

    // 看台灯带
    for (let i = 0; i < 18; i += 1) {
      const x = ((i + 0.5) / 18) * w;
      const y = horizon - h * (0.19 + 0.035 * Math.sin(i * 1.7));
      const alpha = 0.12 + 0.11 * Math.sin(i * 2.1 + 0.7);
      ctx.fillStyle = `rgba(255,244,197,${Math.abs(alpha)})`;
      ctx.beginPath();
      ctx.arc(x, y, Math.max(1.2, w * 0.0018), 0, Math.PI * 2);
      ctx.fill();
    }

    // 跑道
    const track = ctx.createLinearGradient(0, horizon, 0, h);
    track.addColorStop(0, "#6e2d22");
    track.addColorStop(0.35, "#a84430");
    track.addColorStop(1, "#5b281f");
    ctx.fillStyle = track;
    ctx.fillRect(0, horizon, w, h - horizon);

    const vignette = ctx.createLinearGradient(0, 0, w, 0);
    vignette.addColorStop(0, "rgba(0,0,0,.28)");
    vignette.addColorStop(0.2, "rgba(0,0,0,0)");
    vignette.addColorStop(0.8, "rgba(0,0,0,0)");
    vignette.addColorStop(1, "rgba(0,0,0,.3)");
    ctx.fillStyle = vignette;
    ctx.fillRect(0, horizon, w, h - horizon);

    // 透视跑道线
    const laneFractions = [0.03, 0.2, 0.365, 0.53, 0.695, 0.86];
    laneFractions.forEach((fraction, index) => {
      const yLeft = horizon + (h - horizon) * fraction;
      const yRight = horizon + (h - horizon) * (fraction * 0.92 + 0.015);
      ctx.strokeStyle = `rgba(255,244,225,${index === 2 || index === 3 ? 0.7 : 0.42})`;
      ctx.lineWidth = index === 2 || index === 3 ? 2.4 : 1.4;
      ctx.beginPath();
      ctx.moveTo(0, yLeft);
      ctx.lineTo(w, yRight);
      ctx.stroke();
    });

    // 跑道纹理
    ctx.strokeStyle = "rgba(29,8,6,.13)";
    ctx.lineWidth = 1;
    for (let i = 0; i < 14; i += 1) {
      const y = horizon + ((i + 0.5) / 14) * (h - horizon);
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y - i * 1.3);
      ctx.stroke();
    }

    // 起、终点与米数刻线
    const actualStart = canonicalToActualX(a.calibration.start, a.calibration);
    const actualEnd = canonicalToActualX(a.calibration.end, a.calibration);
    const lineTop = h * 0.575;
    const lineBottom = h * 0.89;

    function drawVerticalMarker(normX, color, label) {
      const x = normX * w;
      ctx.strokeStyle = color;
      ctx.lineWidth = Math.max(2, w * 0.0023);
      ctx.setLineDash([7, 6]);
      ctx.beginPath();
      ctx.moveTo(x, lineTop);
      ctx.lineTo(x + w * 0.02, lineBottom);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.fillStyle = "rgba(10,14,9,.7)";
      const labelW = 54;
      roundRect(ctx, x - labelW * 0.5 + 4, lineTop - 24, labelW, 19, 7);
      ctx.fill();
      ctx.fillStyle = color;
      ctx.font = `700 9px ${getComputedStyle(document.body).fontFamily}`;
      ctx.textAlign = "center";
      ctx.fillText(label, x + 4, lineTop - 11);
    }

    drawVerticalMarker(actualStart, "#c9ff4a", "START");
    drawVerticalMarker(actualEnd, "#ffffff", "FINISH");

    // 距离刻度
    for (let meter = 0; meter <= a.distance; meter += a.distance > 60 ? 20 : 10) {
      const normX = lerp(actualStart, actualEnd, meter / a.distance);
      const x = normX * w;
      const y = h * 0.9 - normX * h * 0.027;
      ctx.strokeStyle = "rgba(255,255,255,.42)";
      ctx.lineWidth = 1.3;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(x, y + 8);
      ctx.stroke();
      ctx.fillStyle = "rgba(255,255,255,.48)";
      ctx.font = `600 ${Math.max(8, w * 0.0075)}px ${getComputedStyle(document.body).fontFamily}`;
      ctx.textAlign = "center";
      ctx.fillText(`${meter}m`, x, y + 20);
    }

    // 运动员
    const runnerNormX = lerp(actualStart, actualEnd, clamp(p, 0, 1));
    const runnerX = runnerNormX * w;
    const runnerGround = h * 0.795 - runnerNormX * h * 0.02;
    drawDemoRunner(ctx, runnerX, runnerGround, time, p, speedRatio, cadence, "#c9ff4a");

    // 画面角标
    ctx.fillStyle = "rgba(255,255,255,.18)";
    ctx.font = `800 ${Math.max(56, h * 0.19)}px ${getComputedStyle(document.body).fontFamily}`;
    ctx.textAlign = "right";
    ctx.fillText("04", w - 20, h * 0.91);

    ctx.fillStyle = "rgba(255,255,255,.62)";
    ctx.font = `700 ${Math.max(8, w * 0.008)}px ${getComputedStyle(document.body).fontFamily}`;
    ctx.textAlign = "left";
    ctx.fillText("DEMO · 40M SPRINT", 18, 28);

    // 右下角实时速度
    const gaitNow = state.analysisMode === "gait" ? currentGaitStateAt(time) : null;
    const boxW = gaitNow ? 116 : 102;
    const boxH = 42;
    ctx.fillStyle = "rgba(9,13,8,.68)";
    roundRect(ctx, w - boxW - 14, h - boxH - 13, boxW, boxH, 10);
    ctx.fill();
    ctx.fillStyle = "rgba(255,255,255,.5)";
    ctx.font = `600 8px ${getComputedStyle(document.body).fontFamily}`;
    ctx.textAlign = "left";
    ctx.fillText(gaitNow ? "步态阶段" : "模拟速度", w - boxW - 3, h - boxH + 2);
    ctx.fillStyle = gaitNow ? gaitNow.color : "#c9ff4a";
    ctx.font = `800 ${Math.max(15, w * 0.016)}px ${getComputedStyle(document.body).fontFamily}`;
    ctx.fillText(gaitNow ? gaitNow.label.replace("阶段", "") : `${speed.toFixed(2)} m/s`, w - boxW - 3, h - 22);
  }

  function canonicalToActualX(fx, calibration) {
    return calibration.direction === 1 ? fx : 1 - fx;
  }

  function actualToCanonicalX(x, calibration) {
    return calibration.direction === 1 ? x : 1 - x;
  }

  function getDisplayRect() {
    const rect = els.overlayCanvas.getBoundingClientRect();
    let base;
    if (state.source === "demo" || !state.analysis) {
      base = { x: 0, y: 0, width: rect.width, height: rect.height };
    } else {
      const videoRatio = (state.analysis.width || 16) / (state.analysis.height || 9);
      const boxRatio = rect.width / Math.max(1, rect.height);
      if (videoRatio > boxRatio) {
        const height = rect.width / videoRatio;
        base = { x: 0, y: (rect.height - height) * 0.5, width: rect.width, height };
      } else {
        const width = rect.height * videoRatio;
        base = { x: (rect.width - width) * 0.5, y: 0, width, height: rect.height };
      }
    }
    const zoom = state.videoZoom;
    return {
      x: base.x * zoom + state.videoPanX,
      y: base.y * zoom + state.videoPanY,
      width: base.width * zoom,
      height: base.height * zoom,
    };
  }

  function drawOverlay() {
    if (state.view !== "workspace" || !state.analysis) return;
    const { ctx, width, height } = fitCanvas(els.overlayCanvas);
    ctx.clearRect(0, 0, width, height);
    const rect = getDisplayRect();
    const a = state.analysis;
    const time = state.currentTime;

    if (state.analysisMode === "gait") {
      if (state.overlayVisible) drawGaitOverlay(ctx, rect, a, time);
      if (state.overlayVisible) drawSegmentsOverlay(ctx, rect);
      return;
    }
    if (state.analysisMode === "pose") {
      const frame = selectedPoseFrame();
      const tolerance = Math.max(0.004, 0.7 / Math.max(1, state.fps || 30));
      if (state.overlayVisible && frame && Math.abs(state.currentTime - frame.time) <= tolerance) {
        drawPoseSkeleton(ctx, rect, frame);
      }
      if (state.overlayVisible) drawSegmentsOverlay(ctx, rect);
      return;
    }

    if (state.overlayVisible || state.calibrating) {
      const currentXCanonical = interpolateSample(a.samples, time, "fx");
      const currentY = interpolateSample(a.samples, time, "y");
      const currentActualX = canonicalToActualX(currentXCanonical, a.calibration);
      const screenX = rect.x + currentActualX * rect.width;
      const screenY = rect.y + currentY * rect.height;

      // 运动轨迹
      const trailSamples = a.samples.filter((sample) => sample.t <= time && sample.t >= time - 1.45);
      if (trailSamples.length > 1) {
        const gradient = ctx.createLinearGradient(rect.x, 0, rect.x + rect.width, 0);
        gradient.addColorStop(0, "rgba(201,255,74,0)");
        gradient.addColorStop(1, "rgba(201,255,74,.86)");
        ctx.beginPath();
        trailSamples.forEach((sample, index) => {
          const x = rect.x + canonicalToActualX(sample.fx, a.calibration) * rect.width;
          const y = rect.y + sample.y * rect.height;
          if (index === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        });
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 2.2;
        ctx.setLineDash([4, 5]);
        ctx.stroke();
        ctx.setLineDash([]);
      }

      // 跟踪点
      if (time >= a.startTime - 0.05 && time <= a.finishTime + 0.15) {
        const pulse = 1 + 0.08 * Math.sin(performance.now() / 160);
        ctx.beginPath();
        ctx.arc(screenX, screenY, 15 * pulse, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(201,255,74,.13)";
        ctx.fill();
        ctx.strokeStyle = "rgba(201,255,74,.58)";
        ctx.lineWidth = 1.2;
        ctx.stroke();

        ctx.beginPath();
        ctx.arc(screenX, screenY, 5.2, 0, Math.PI * 2);
        ctx.fillStyle = "#c9ff4a";
        ctx.fill();
        ctx.strokeStyle = "#10150e";
        ctx.lineWidth = 2.2;
        ctx.stroke();

        ctx.font = `700 10px ${getComputedStyle(document.body).fontFamily}`;
        const label = "轨迹估算点";
        const textWidth = ctx.measureText(label).width + 16;
        const labelX = clamp(screenX - textWidth * 0.5, rect.x + 5, rect.x + rect.width - textWidth - 5);
        const labelY = clamp(screenY - 39, rect.y + 46, rect.y + rect.height - 25);
        ctx.fillStyle = "rgba(10,14,9,.78)";
        roundRect(ctx, labelX, labelY, textWidth, 22, 8);
        ctx.fill();
        ctx.fillStyle = "#fff";
        ctx.textAlign = "center";
        ctx.fillText(label, labelX + textWidth * 0.5, labelY + 15);
      }
    }

    if (state.calibrating) {
      drawCalibration(ctx, rect, a);
    }
    if (state.overlayVisible) drawSegmentsOverlay(ctx, rect);
  }

  function drawSegmentsOverlay(ctx, rect) {
    const allSegments = [...state.segments];
    if (state.drawingSegment) allSegments.push({ ...state.drawingSegment, id: "segment-temp" });
    if (!allSegments.length) return;
    const dimensions = getFrameDimensions();
    const fontFamily = getComputedStyle(document.body).fontFamily;
    allSegments.forEach((segment) => {
      const x1 = rect.x + segment.x1 * rect.width;
      const y1 = rect.y + segment.y1 * rect.height;
      const x2 = rect.x + segment.x2 * rect.width;
      const y2 = rect.y + segment.y2 * rect.height;
      const selected = segment.id === state.selectedSegmentId || segment.id === "segment-temp";
      const isScale = state.manualScale?.segmentId === segment.id;
      const color = isScale ? "#c9ff4a" : selected ? "#7ab0ff" : "#42d8f5";
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = selected ? 3.2 : 2.3;
      ctx.lineCap = "round";
      ctx.shadowColor = "rgba(0,0,0,.45)";
      ctx.shadowBlur = 6;
      ctx.beginPath();
      ctx.moveTo(x1, y1);
      ctx.lineTo(x2, y2);
      ctx.stroke();
      ctx.shadowBlur = 0;
      [x1, x2].forEach((x, index) => {
        ctx.beginPath();
        ctx.arc(x, index === 0 ? y1 : y2, selected ? 5.2 : 4.2, 0, Math.PI * 2);
        ctx.fillStyle = color;
        ctx.fill();
        ctx.strokeStyle = "rgba(12,16,11,.8)";
        ctx.lineWidth = 2;
        ctx.stroke();
      });
      const pixels = segmentPixelLength(segment, dimensions);
      const formatted = formatSegmentLength(pixels);
      const index = state.segments.findIndex((item) => item.id === segment.id);
      const label =
        segment.id === "segment-temp"
          ? formatted.primary
          : `#${index + 1}${isScale ? " ★" : ""} · ${formatted.primary}`;
      ctx.font = `800 10px ${fontFamily}`;
      const labelWidth = ctx.measureText(label).width + 16;
      const midX = (x1 + x2) * 0.5;
      const midY = (y1 + y2) * 0.5;
      const labelX = clamp(midX - labelWidth * 0.5, rect.x + 4, rect.x + rect.width - labelWidth - 4);
      const labelY = clamp(midY - 28, rect.y + 42, rect.y + rect.height - 26);
      ctx.fillStyle = "rgba(10,14,9,.88)";
      roundRect(ctx, labelX, labelY, labelWidth, 22, 8);
      ctx.fill();
      ctx.strokeStyle = color;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = color;
      ctx.textAlign = "center";
      ctx.fillText(label, labelX + labelWidth * 0.5, labelY + 15);
      ctx.restore();
    });
  }

  function drawPoseSkeleton(ctx, rect, frame) {
    const landmarks = frame.landmarks;
    if (!landmarks?.length) return;
    const toScreen = (landmark) => ({
      x: rect.x + landmark.x * rect.width,
      y: rect.y + landmark.y * rect.height,
      visible: (landmark.visibility ?? 1) >= 0.18,
    });
    const points = landmarks.map(toScreen);
    const rightOnly = new Set([12, 14, 16, 24, 26, 28, 30, 32]);
    const leftOnly = new Set([11, 13, 15, 23, 25, 27, 29, 31]);
    const torsoIndices = new Set([11, 12, 23, 24]);
    const drawLink = (aIndex, bIndex, color, width) => {
      const a = points[aIndex];
      const b = points[bIndex];
      if (!a?.visible || !b?.visible) return;
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = width;
      ctx.lineCap = "round";
      ctx.shadowColor = "rgba(0,0,0,.34)";
      ctx.shadowBlur = 5;
      ctx.beginPath();
      ctx.moveTo(a.x, a.y);
      ctx.lineTo(b.x, b.y);
      ctx.stroke();
      ctx.restore();
    };

    POSE_LINKS.forEach(([first, second]) => {
      let color = "rgba(255,255,255,.82)";
      let width = 3.2;
      if (leftOnly.has(first) && leftOnly.has(second)) {
        color = "#c9ff4a";
        width = 3.8;
      } else if (rightOnly.has(first) && rightOnly.has(second)) {
        color = "#6f9cff";
        width = 3.8;
      } else if (torsoIndices.has(first) && torsoIndices.has(second)) {
        color = "rgba(255,255,255,.9)";
        width = 4;
      }
      drawLink(first, second, color, width);
    });
    [
      [0, 2],
      [0, 5],
      [0, 7],
      [0, 8],
      [2, 7],
      [5, 8],
    ].forEach(([first, second]) => drawLink(first, second, "rgba(255,255,255,.7)", 2.2));

    const omitted = new Set([3, 4, 6, 9, 10, 17, 18, 19, 20, 21, 22]);
    points.forEach((point, index) => {
      if (omitted.has(index) || !point.visible) return;
      const isLeft = leftOnly.has(index);
      const isRight = rightOnly.has(index);
      const color = isLeft ? "#c9ff4a" : isRight ? "#6f9cff" : index === 0 ? "#ffffff" : "#fff";
      ctx.save();
      ctx.beginPath();
      ctx.arc(point.x, point.y, index === 0 ? 5 : 3.6, 0, Math.PI * 2);
      ctx.fillStyle = color;
      ctx.fill();
      ctx.strokeStyle = "rgba(15,20,13,.72)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
    });

    const angles = frame.angles;
    const stageConfig = poseReferenceRanges(frame.stage);
    const labels =
      stageConfig.mode === "air"
        ? [
            { point: angles.keyPoints.otherKnee, text: `前膝 ${Math.round(angles.otherKnee)}°`, color: "#6f9cff" },
            { point: angles.keyPoints.knee, text: `后膝 ${Math.round(angles.knee)}°`, color: "#c9ff4a" },
            ...(angles.elbow !== null
              ? [{ point: angles.keyPoints.elbow, text: `肘 ${Math.round(angles.elbow)}°`, color: "#f2b84b" }]
              : []),
          ]
        : [
            { point: angles.keyPoints.knee, text: `膝 ${Math.round(angles.knee)}°`, color: "#c9ff4a" },
            { point: angles.keyPoints.hip, text: `髋 ${Math.round(angles.hip)}°`, color: "#ffffff" },
            ...(angles.elbow !== null
              ? [{ point: angles.keyPoints.elbow, text: `肘 ${Math.round(angles.elbow)}°`, color: "#f2b84b" }]
              : []),
          ];
    const fontFamily = getComputedStyle(document.body).fontFamily;
    labels.forEach((label) => {
      const point = points[label.point];
      if (!point?.visible) return;
      ctx.save();
      ctx.font = `750 10px ${fontFamily}`;
      const textWidth = ctx.measureText(label.text).width + 16;
      const labelX = clamp(point.x + 12, rect.x + 5, rect.x + rect.width - textWidth - 5);
      const labelY = clamp(point.y - 28, rect.y + 44, rect.y + rect.height - 28);
      ctx.fillStyle = "rgba(10,14,9,.86)";
      roundRect(ctx, labelX, labelY, textWidth, 22, 8);
      ctx.fill();
      ctx.strokeStyle = label.color;
      ctx.lineWidth = 1;
      ctx.stroke();
      ctx.fillStyle = label.color;
      ctx.textAlign = "center";
      ctx.fillText(label.text, labelX + textWidth * 0.5, labelY + 15);
      ctx.restore();
    });
  }

  function drawGaitOverlay(ctx, rect, a, time) {
    const gaitState = currentGaitStateAt(time);
    if (gaitState.key === "contact" || gaitState.key === "flight") {
      let startEvent = null;
      let endEvent = null;
      for (let i = 0; i < state.gaitEvents.length; i += 1) {
        const event = state.gaitEvents[i];
        if (event.t <= time + 0.0001) {
          startEvent = event;
          endEvent = state.gaitEvents[i + 1] || null;
        } else {
          break;
        }
      }
      if (startEvent && endEvent) {
        const x1 = rect.x + (startEvent.t / a.duration) * rect.width;
        const x2 = rect.x + (endEvent.t / a.duration) * rect.width;
        ctx.fillStyle = gaitState.key === "contact" ? "rgba(255,100,63,.12)" : "rgba(93,143,244,.13)";
        ctx.fillRect(x1, rect.y + 42, Math.max(0, x2 - x1), rect.height - 84);
      }
    }

    const fontFamily = getComputedStyle(document.body).fontFamily;
    let contactIndex = 0;
    let offIndex = 0;
    state.gaitEvents.forEach((event) => {
      const isContact = event.type === "contact";
      if (isContact) contactIndex += 1;
      else offIndex += 1;
      const x = rect.x + (event.t / a.duration) * rect.width;
      const color = isContact ? "#ff643f" : "#5d8ff4";
      const isNear = Math.abs(event.t - time) <= Math.max(0.012, 0.6 / Math.max(1, state.fps || 30));
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = isNear ? 3 : 1.7;
      ctx.globalAlpha = isNear ? 1 : 0.82;
      ctx.setLineDash(isNear ? [] : [6, 6]);
      ctx.beginPath();
      ctx.moveTo(x, rect.y + 40);
      ctx.lineTo(x, rect.y + rect.height - 40);
      ctx.stroke();
      ctx.setLineDash([]);

      const label = isContact ? `C${contactIndex} 触地` : `F${offIndex} 离地`;
      ctx.font = `750 10px ${fontFamily}`;
      const labelWidth = ctx.measureText(label).width + 16;
      const labelX = clamp(x - labelWidth * 0.5, rect.x + 5, rect.x + rect.width - labelWidth - 5);
      const labelY = rect.y + 46;
      ctx.fillStyle = isNear ? color : "rgba(10,14,9,.82)";
      roundRect(ctx, labelX, labelY, labelWidth, 23, 8);
      ctx.fill();
      ctx.fillStyle = isNear ? "#10150e" : "#fff";
      ctx.textAlign = "center";
      ctx.globalAlpha = 1;
      ctx.fillText(label, labelX + labelWidth * 0.5, labelY + 16);
      ctx.restore();
    });
  }

  function drawCalibration(ctx, rect, a) {
    const cal = a.calibration;
    const startActual = canonicalToActualX(cal.start, cal);
    const endActual = canonicalToActualX(cal.end, cal);
    const startX = rect.x + startActual * rect.width;
    const endX = rect.x + endActual * rect.width;
    const left = Math.min(startX, endX);
    const right = Math.max(startX, endX);
    const top = rect.y + 42;
    const bottom = rect.y + rect.height - 42;

    ctx.fillStyle = "rgba(8,12,7,.48)";
    ctx.fillRect(rect.x, rect.y, Math.max(0, left - rect.x), rect.height);
    ctx.fillRect(right, rect.y, Math.max(0, rect.x + rect.width - right), rect.height);

    const gradient = ctx.createLinearGradient(left, 0, right, 0);
    gradient.addColorStop(0, "rgba(201,255,74,.08)");
    gradient.addColorStop(0.5, "rgba(201,255,74,.02)");
    gradient.addColorStop(1, "rgba(255,255,255,.06)");
    ctx.fillStyle = gradient;
    ctx.fillRect(left, rect.y, right - left, rect.height);

    const handles = [
      { key: "start", x: startX, label: "起点", color: "#c9ff4a", value: cal.start },
      { key: "end", x: endX, label: "终点 / 冲线", color: "#ffffff", value: cal.end },
    ];

    handles.forEach((handle) => {
      ctx.save();
      ctx.strokeStyle = handle.color;
      ctx.lineWidth = 2.2;
      ctx.setLineDash([7, 6]);
      ctx.beginPath();
      ctx.moveTo(handle.x, top);
      ctx.lineTo(handle.x, bottom);
      ctx.stroke();
      ctx.setLineDash([]);

      const active = state.draggingHandle === handle.key;
      ctx.fillStyle = active ? handle.color : "rgba(11,16,10,.9)";
      ctx.strokeStyle = handle.color;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(handle.x, top + 10, active ? 11 : 9, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = active ? "#10150e" : handle.color;
      ctx.beginPath();
      ctx.arc(handle.x, top + 10, 2.5, 0, Math.PI * 2);
      ctx.fill();

      const labelWidth = handle.key === "start" ? 44 : 82;
      const labelX = handle.key === "start" ? clamp(handle.x - labelWidth * 0.5, rect.x + 6, rect.x + rect.width - labelWidth - 6) : clamp(handle.x - labelWidth * 0.5, rect.x + 6, rect.x + rect.width - labelWidth - 6);
      ctx.fillStyle = active ? handle.color : "rgba(10,14,9,.88)";
      roundRect(ctx, labelX, top - 30, labelWidth, 24, 8);
      ctx.fill();
      ctx.fillStyle = active ? "#10150e" : handle.color;
      ctx.font = `750 11px ${getComputedStyle(document.body).fontFamily}`;
      ctx.textAlign = "center";
      ctx.fillText(handle.label, labelX + labelWidth * 0.5, top - 13);
      ctx.restore();
    });

    // 距离标尺
    const dimY = bottom + 3;
    ctx.strokeStyle = "#c9ff4a";
    ctx.fillStyle = "#c9ff4a";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(left, dimY);
    ctx.lineTo(right, dimY);
    ctx.stroke();
    [
      [left, 1],
      [right, -1],
    ].forEach(([x, direction]) => {
      ctx.beginPath();
      ctx.moveTo(x, dimY);
      ctx.lineTo(x + direction * 7, dimY - 4);
      ctx.lineTo(x + direction * 7, dimY + 4);
      ctx.closePath();
      ctx.fill();
    });
    const pillW = 84;
    const pillX = clamp((left + right) * 0.5 - pillW * 0.5, rect.x + 8, rect.x + rect.width - pillW - 8);
    ctx.fillStyle = "#c9ff4a";
    roundRect(ctx, pillX, dimY - 12, pillW, 24, 9);
    ctx.fill();
    ctx.fillStyle = "#10150e";
    ctx.font = `800 11px ${getComputedStyle(document.body).fontFamily}`;
    ctx.textAlign = "center";
    ctx.fillText(`${a.distance} 米`, pillX + pillW * 0.5, dimY + 4);
  }

  /* -----------------------------------------------------------------------
     播放控制与交互
  ----------------------------------------------------------------------- */

  function stopMedia() {
    els.video.pause();
    els.video.playbackRate = state.speed;
    state.playing = false;
  }

  function togglePlayback() {
    const a = state.analysis;
    if (!a) return;
    if (state.calibrating) setCalibrationMode(false);
    if (state.source === "demo") {
      if (state.currentTime >= a.duration - 0.03) state.currentTime = 0;
      state.playing = !state.playing;
      state.lastTick = performance.now();
      updatePlayheadUI();
      return;
    }
    if (els.video.paused) {
      if (els.video.currentTime >= a.duration - 0.03) els.video.currentTime = 0;
      els.video.playbackRate = state.speed;
      els.video.play().catch(() => showToast("浏览器暂时阻止了播放，请再点一次播放键。", "error"));
    } else {
      els.video.pause();
    }
  }

  function pausePlayback() {
    if (state.source === "demo") {
      state.playing = false;
      updatePlayheadUI();
    } else {
      if (Number.isFinite(els.video.currentTime)) state.currentTime = els.video.currentTime;
      els.video.pause();
      updatePlayheadUI();
    }
  }

  function seekTo(time) {
    const a = state.analysis;
    if (!a) return;
    const next = clamp(time, 0, a.duration);
    state.currentTime = next;
    if (state.source === "video") {
      try {
        els.video.currentTime = next;
      } catch {
        // 忽略尚未完成元数据加载时的 seek
      }
    }
    updatePlayheadUI();
    drawOverlay();
    if (state.analysisMode === "pose" && state.poseFrameTracking) {
      scheduleLivePose(next, state.source === "demo" ? 0 : 70);
    }
  }

  function stepFrame(direction) {
    if (!state.analysis) return;
    pausePlayback();
    const fps = Math.max(1, state.fps || 30);
    const frameIndex = Math.round(state.currentTime * fps);
    const nextTime = (frameIndex + direction) / fps;
    seekTo(nextTime);
  }

  function setPlaybackRate(rate) {
    state.speed = rate;
    els.video.playbackRate = rate;
    $$("button", els.speedControl).forEach((button) => {
      button.classList.toggle("is-active", Number(button.dataset.speed) === rate);
    });
  }

  function setCalibrationMode(enabled) {
    if (enabled && state.analysisMode === "gait") return;
    if (enabled && state.measureMode) {
      state.measureMode = false;
      state.drawingSegment = null;
      els.videoAspect.classList.remove("measuring");
      renderMeasurementTray();
    }
    state.calibrating = enabled;
    if (enabled) pausePlayback();
    els.calibrateToggle.classList.toggle("is-active", enabled);
    els.calibrateToggle.setAttribute("aria-pressed", String(enabled));
    els.videoAspect.classList.toggle("calibrating", enabled);
    els.calibrationHint.hidden = !enabled;
    drawOverlay();
  }

  function setOverlayVisible(visible) {
    state.overlayVisible = visible;
    els.overlayToggle.classList.toggle("is-active", visible);
    els.overlayToggle.setAttribute("aria-pressed", String(visible));
    drawOverlay();
  }

  function clampVideoView() {
    if (state.videoZoom <= 1.001) {
      state.videoZoom = 1;
      state.videoPanX = 0;
      state.videoPanY = 0;
      return;
    }
    const rect = els.videoAspect.getBoundingClientRect();
    const minX = Math.min(0, rect.width - rect.width * state.videoZoom);
    const minY = Math.min(0, rect.height - rect.height * state.videoZoom);
    state.videoPanX = clamp(state.videoPanX, minX, 0);
    state.videoPanY = clamp(state.videoPanY, minY, 0);
  }

  function applyVideoView() {
    clampVideoView();
    const transform =
      state.videoZoom === 1
        ? ""
        : `translate3d(${state.videoPanX}px, ${state.videoPanY}px, 0) scale(${state.videoZoom})`;
    els.video.style.transform = transform;
    els.demoCanvas.style.transform = transform;
    els.zoomValue.textContent = `${Math.round(state.videoZoom * 100)}%`;
    els.videoAspect.classList.toggle("is-zoomed", state.videoZoom > 1.001);
    els.zoomOutButton.classList.toggle("is-disabled", state.videoZoom <= 1.001);
    els.zoomResetButton.classList.toggle("is-disabled", state.videoZoom <= 1.001);
    els.zoomInButton.classList.toggle("is-disabled", state.videoZoom >= 4.999);
  }

  function setVideoZoom(nextZoom, anchorClientX, anchorClientY) {
    if (state.view !== "workspace") return;
    const rect = els.videoAspect.getBoundingClientRect();
    const zoom = clamp(nextZoom, 1, 5);
    const anchorX = Number.isFinite(anchorClientX) ? anchorClientX - rect.left : rect.width * 0.5;
    const anchorY = Number.isFinite(anchorClientY) ? anchorClientY - rect.top : rect.height * 0.5;
    const worldX = (anchorX - state.videoPanX) / state.videoZoom;
    const worldY = (anchorY - state.videoPanY) / state.videoZoom;
    state.videoZoom = zoom;
    state.videoPanX = anchorX - worldX * zoom;
    state.videoPanY = anchorY - worldY * zoom;
    applyVideoView();
    drawOverlay();
  }

  function resetVideoZoom() {
    state.videoZoom = 1;
    state.videoPanX = 0;
    state.videoPanY = 0;
    state.panningVideo = false;
    els.videoAspect.classList.remove("is-panning");
    applyVideoView();
    drawOverlay();
  }

  function handleVideoWheel(event) {
    if (state.view !== "workspace" || !state.analysis) return;
    if (!event.deltaY) return;
    if (event.deltaY > 0 && state.videoZoom <= 1.001) return;
    event.preventDefault();
    const delta = clamp(event.deltaY, -140, 140);
    const factor = Math.exp(-delta * 0.0028);
    setVideoZoom(state.videoZoom * factor, event.clientX, event.clientY);
  }

  function beginVideoPan(event) {
    if (state.videoZoom <= 1.001 || state.calibrating || state.measureMode || event.button !== 0 || !state.analysis) return;
    state.panningVideo = true;
    state.panPointerId = event.pointerId;
    state.panStartClientX = event.clientX;
    state.panStartClientY = event.clientY;
    state.panStartX = state.videoPanX;
    state.panStartY = state.videoPanY;
    els.videoAspect.setPointerCapture?.(event.pointerId);
    els.videoAspect.classList.add("is-panning");
    event.preventDefault();
  }

  function moveVideoPan(event) {
    if (!state.panningVideo || event.pointerId !== state.panPointerId) return;
    state.videoPanX = state.panStartX + event.clientX - state.panStartClientX;
    state.videoPanY = state.panStartY + event.clientY - state.panStartClientY;
    applyVideoView();
    drawOverlay();
    event.preventDefault();
  }

  function endVideoPan(event) {
    if (!state.panningVideo || event.pointerId !== state.panPointerId) return;
    state.panningVideo = false;
    state.panPointerId = null;
    els.videoAspect.classList.remove("is-panning");
    try {
      els.videoAspect.releasePointerCapture?.(event.pointerId);
    } catch {
      // 指针捕获可能已由浏览器释放
    }
  }

  function getFrameDimensions() {
    if (state.analysis) {
      return {
        width: state.analysis.width || 1920,
        height: state.analysis.height || 1080,
      };
    }
    return { width: 1920, height: 1080 };
  }

  function getMeasurementScale() {
    if (state.manualScale) {
      const segment = state.segments.find((item) => item.id === state.manualScale.segmentId);
      if (segment) {
        return {
          source: "manual",
          pixelsPerMeter: state.manualScale.pixelsPerMeter,
          meters: state.manualScale.meters,
          segmentId: segment.id,
          label: `参照线段 #${state.segments.indexOf(segment) + 1} = ${state.manualScale.meters.toFixed(3)} m`,
        };
      }
      state.manualScale = null;
    }
    if (state.analysis) {
      const span = Math.abs(state.analysis.calibration.end - state.analysis.calibration.start);
      const pixels = span * (state.analysis.width || 1920);
      if (pixels > 1 && state.analysis.distance > 0) {
        return {
          source: "tracking",
          pixelsPerMeter: pixels / state.analysis.distance,
          label: `固定机位起终点标定 · ${(pixels / state.analysis.distance).toFixed(1)} px/m`,
        };
      }
    }
    return { source: "none", pixelsPerMeter: null, label: "尚未建立比例尺" };
  }

  function segmentPixelLength(segment, dimensions = getFrameDimensions()) {
    const dx = (segment.x2 - segment.x1) * dimensions.width;
    const dy = (segment.y2 - segment.y1) * dimensions.height;
    return Math.hypot(dx, dy);
  }

  function formatSegmentLength(pixels) {
    const scale = getMeasurementScale();
    if (scale.pixelsPerMeter) {
      return { primary: `${(pixels / scale.pixelsPerMeter).toFixed(3)} m`, secondary: `${pixels.toFixed(1)} px` };
    }
    return { primary: `${pixels.toFixed(1)} px`, secondary: "设置参照线后可换算为米" };
  }

  function normalizeClientToFrame(clientX, clientY) {
    const canvasRect = els.overlayCanvas.getBoundingClientRect();
    const display = getDisplayRect();
    const x = (clientX - canvasRect.left - display.x) / Math.max(1, display.width);
    const y = (clientY - canvasRect.top - display.y) / Math.max(1, display.height);
    return { x, y, inside: x >= 0 && x <= 1 && y >= 0 && y <= 1 };
  }

  function resetMeasurementState() {
    state.segments = [];
    state.measureMode = false;
    state.drawingSegment = null;
    state.selectedSegmentId = null;
    state.manualScale = null;
    state.segmentSeq = 0;
    els.videoAspect?.classList.remove("measuring");
    els.measureToggle?.classList.remove("is-active");
    els.measureToggle?.setAttribute("aria-pressed", "false");
    if (els.measurementTray) els.measurementTray.hidden = true;
  }

  function setMeasureMode(enabled) {
    if (!state.analysis) return;
    state.measureMode = enabled;
    state.drawingSegment = null;
    if (enabled) {
      pausePlayback();
      if (state.calibrating) {
        state.calibrating = false;
        els.calibrateToggle.classList.remove("is-active");
        els.videoAspect.classList.remove("calibrating");
      }
      state.overlayVisible = true;
    }
    els.videoAspect.classList.toggle("measuring", enabled);
    renderWorkspace();
    showToast(
      enabled
        ? "线段测量已开启：在视频画面上按住并拖动绘制线段，再为参照线输入真实长度"
        : "线段测量已关闭，已绘制线段仍会保留",
    );
  }

  function renderMeasurementTray() {
    const visible = state.measureMode || state.segments.length > 0;
    els.measurementTray.hidden = !visible;
    els.measureToggle.classList.toggle("is-active", state.measureMode);
    els.measureToggle.setAttribute("aria-pressed", String(state.measureMode));
    els.measureToggleLabel.textContent = state.measureMode ? "结束测量" : "线段测量";
    if (!visible) return;
    const scale = getMeasurementScale();
    els.measurementScaleInfo.textContent =
      scale.source === "manual"
        ? `${scale.label} · ${scale.pixelsPerMeter.toFixed(1)} px/m`
        : scale.source === "tracking"
          ? scale.label
          : "尚未建立比例尺";
    if (state.manualScale) els.scaleLengthInput.value = state.manualScale.meters.toFixed(2);
    if (state.selectedSegmentId && !state.segments.some((item) => item.id === state.selectedSegmentId)) {
      state.selectedSegmentId = state.segments[state.segments.length - 1]?.id || null;
    }
    if (!state.selectedSegmentId && state.segments.length) {
      state.selectedSegmentId = state.segments[state.segments.length - 1].id;
    }

    if (!state.segments.length) {
      els.measurementList.innerHTML =
        '<span class="measurement-empty">在视频上拖动绘制；例如“肩到髋”“膝到踝”或“两次落地之间”</span>';
    } else {
      const dimensions = getFrameDimensions();
      els.measurementList.innerHTML = state.segments
        .map((segment, index) => {
          const pixels = segmentPixelLength(segment, dimensions);
          const formatted = formatSegmentLength(pixels);
          const selected = segment.id === state.selectedSegmentId ? " is-selected" : "";
          const isScale = state.manualScale?.segmentId === segment.id ? " is-scale" : "";
          return `
            <div class="segment-chip${selected}${isScale}" data-segment-id="${segment.id}" role="button" tabindex="0">
              <span>线段 ${index + 1} · ${formatted.primary} · ${pixels.toFixed(1)} px</span>
              <button type="button" data-delete-segment="${segment.id}" aria-label="删除线段 ${index + 1}">×</button>
            </div>
          `;
        })
        .join("");
    }
    els.setScaleButton.disabled = !state.selectedSegmentId || !state.segments.length;
    els.clearSegmentsButton.disabled = !state.segments.length;
  }

  function updateMeasurementViews() {
    renderMeasurementTray();
    if (state.analysisMode === "pose") {
      renderPoseDetailTable();
      renderPoseStepLengths();
    }
    drawOverlay();
  }

  function handleMeasurementPointer(event, type) {
    if (!state.measureMode || !state.analysis) return;
    if (type === "down") {
      if (event.button !== 0) return;
      const point = normalizeClientToFrame(event.clientX, event.clientY);
      if (!point.inside) return;
      pausePlayback();
      state.drawingSegment = { x1: point.x, y1: point.y, x2: point.x, y2: point.y };
      els.overlayCanvas.setPointerCapture?.(event.pointerId);
      event.preventDefault();
      drawOverlay();
      return;
    }
    if (!state.drawingSegment) return;
    const point = normalizeClientToFrame(event.clientX, event.clientY);
    if (type === "move") {
      state.drawingSegment.x2 = clamp(point.x, 0, 1);
      state.drawingSegment.y2 = clamp(point.y, 0, 1);
      drawOverlay();
      event.preventDefault();
      return;
    }
    if (type === "up") {
      const finished = {
        ...state.drawingSegment,
        x2: clamp(point.x, 0, 1),
        y2: clamp(point.y, 0, 1),
      };
      state.drawingSegment = null;
      try {
        els.overlayCanvas.releasePointerCapture?.(event.pointerId);
      } catch {
        // 忽略已释放的指针捕获
      }
      const pixels = segmentPixelLength(finished);
      if (pixels >= 6) {
        const segment = {
          id: `segment-${++state.segmentSeq}`,
          x1: finished.x1,
          y1: finished.y1,
          x2: finished.x2,
          y2: finished.y2,
        };
        state.segments.push(segment);
        state.selectedSegmentId = segment.id;
        updateMeasurementViews();
        showToast(`线段已添加 · ${formatSegmentLength(pixels).primary}`);
      } else {
        drawOverlay();
      }
    }
  }

  function updateTimeFromTimeline(clientX) {
    const trackRect = els.timeline.getBoundingClientRect();
    const ratio = clamp((clientX - trackRect.left) / Math.max(1, trackRect.width), 0, 1);
    seekTo(ratio * state.analysis.duration);
  }

  function handleCalibrationPointer(event, type) {
    if (!state.calibrating || !state.analysis || state.analysisMode === "gait") return;
    const canvasRect = els.overlayCanvas.getBoundingClientRect();
    const display = getDisplayRect();
    const pointerX = event.clientX - canvasRect.left;

    if (type === "down") {
      const a = state.analysis;
      const startX = display.x + canonicalToActualX(a.calibration.start, a.calibration) * display.width;
      const endX = display.x + canonicalToActualX(a.calibration.end, a.calibration) * display.width;
      const distanceToStart = Math.abs(pointerX - startX);
      const distanceToEnd = Math.abs(pointerX - endX);
      if (Math.min(distanceToStart, distanceToEnd) > 34) return;
      state.draggingHandle = distanceToStart <= distanceToEnd ? "start" : "end";
      els.overlayCanvas.setPointerCapture?.(event.pointerId);
      drawOverlay();
      return;
    }

    if (!state.draggingHandle) return;
    if (type === "move") {
      const actualX = clamp((pointerX - display.x) / Math.max(1, display.width), 0.01, 0.99);
      const canonicalX = actualToCanonicalX(actualX, state.analysis.calibration);
      if (state.draggingHandle === "start") {
        state.analysis.calibration.start = clamp(canonicalX, 0.01, state.analysis.calibration.end - 0.06);
      } else {
        state.analysis.calibration.end = clamp(canonicalX, state.analysis.calibration.start + 0.06, 0.99);
      }
      drawOverlay();
      return;
    }

    if (type === "up") {
      state.draggingHandle = null;
      const calibration = { ...state.analysis.calibration };
      state.tracking.calibration = { ...calibration };
      state.analysis = computeAnalysis(state.tracking, {
        distance: state.analysis.distance,
        start: calibration.start,
        end: calibration.end,
      });
      renderWorkspace();
      showToast("起终点线已更新，速度曲线与阶段已重新计算");
    }
  }

  function setupVideoFrameRateDetection() {
    const detection = { times: [], active: false };
    state.fpsDetection = detection;
    const video = els.video;
    if (state.fpsFromContainer) return;
    if (typeof video.requestVideoFrameCallback !== "function") return;

    const onFrame = (now, metadata) => {
      if (state.source !== "video" || state.fpsDetection !== detection) return;
      if (!video.paused && state.analysis) {
        const samples = state.fpsDetection.times;
        if (!samples.length || metadata.mediaTime > samples[samples.length - 1] + 0.0005) {
          samples.push(metadata.mediaTime);
          if (samples.length > 16) samples.shift();
          if (samples.length >= 8) {
            const span = samples[samples.length - 1] - samples[0];
            if (span > 0.05) {
              const measured = normalizeDetectedFps((samples.length - 1) / span);
              if (measured) {
                state.fps = measured;
                const fpsChip = els.sessionMeta.querySelectorAll(".meta-chip")[1];
                if (fpsChip) fpsChip.outerHTML = fpsMetaChipHtml(state.fps);
              }
            }
          }
        }
      }
      video.requestVideoFrameCallback(onFrame);
    };
    video.requestVideoFrameCallback(onFrame);
  }

  function ensureAnimationLoop() {
    if (state.rafId) return;
    state.lastTick = performance.now();
    const tick = (now) => {
      state.rafId = requestAnimationFrame(tick);
      if (state.view !== "workspace") return;
      const dt = Math.min(0.08, Math.max(0, (now - state.lastTick) / 1000));
      state.lastTick = now;
      const a = state.analysis;
      if (!a) {
        // 处理中的占位背景
        const { ctx, width, height } = fitCanvas(els.demoCanvas);
        ctx.fillStyle = "#10150e";
        ctx.fillRect(0, 0, width, height);
        return;
      }

      if (state.source === "demo") {
        if (state.playing) {
          state.currentTime += dt * state.speed;
          if (state.currentTime >= a.duration) {
            state.currentTime = a.duration;
            state.playing = false;
          }
          updatePlayheadUI();
          if (
            state.playing &&
            state.analysisMode === "pose" &&
            state.poseFrameTracking &&
            now - state.livePoseRenderAt > 110
          ) {
            state.livePoseRenderAt = now;
            scheduleLivePose(state.currentTime, 0);
          }
        }
        drawDemoScene(now);
        drawOverlay();
      } else {
        const videoTime = Number.isFinite(els.video.currentTime) ? els.video.currentTime : state.currentTime;
        if (Math.abs(videoTime - state.currentTime) > 0.001) {
          state.currentTime = videoTime;
          updatePlayheadUI();
          if (
            state.playing &&
            state.analysisMode === "pose" &&
            state.poseFrameTracking &&
            now - state.livePoseRenderAt > 110
          ) {
            state.livePoseRenderAt = now;
            scheduleLivePose(videoTime, 0);
          }
        }
        drawOverlay();
      }
    };
    state.rafId = requestAnimationFrame(tick);
  }

  /* -----------------------------------------------------------------------
     导出报告
  ----------------------------------------------------------------------- */

  function buildReportChartSvg(a) {
    const width = 880;
    const height = 270;
    const margin = { top: 26, right: 18, bottom: 32, left: 44 };
    const yMax = niceCeil(Math.max(4, a.peak.speed * 1.22));
    const chart = buildChartPaths(a, width, height, margin, yMax);
    const grid = [];
    for (let i = 0; i <= 4; i += 1) {
      const value = (yMax / 4) * i;
      const y = chart.yOf(value);
      grid.push(`<line x1="${margin.left}" x2="${width - margin.right}" y1="${y}" y2="${y}" stroke="#d9d8d0" stroke-dasharray="3 5"/><text x="${margin.left - 9}" y="${y + 3}" text-anchor="end">${value.toFixed(value % 1 ? 1 : 0)}</text>`);
    }
    for (let t = 0; t <= a.duration + 0.001; t += a.duration <= 7 ? 1 : 2) {
      const x = chart.xOf(t);
      grid.push(`<text x="${x}" y="${height - 9}" text-anchor="middle">${t.toFixed(0)}s</text>`);
    }
    const bands = a.phases
      .map((phase) => `<rect x="${chart.xOf(phase.start)}" y="${margin.top}" width="${chart.xOf(phase.end) - chart.xOf(phase.start)}" height="${chart.innerH}" fill="${phase.color}" opacity=".11"/>`)
      .join("");
    return `
      <svg viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto">
        <defs><linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c9ff4a" stop-opacity=".62"/><stop offset="1" stop-color="#c9ff4a" stop-opacity="0"/></linearGradient></defs>
        <g font-family="Arial, sans-serif" font-size="11" fill="#777c74">${grid.join("")}</g>
        ${bands}
        <path d="${chart.areaPath}" fill="url(#area)"/>
        <path d="${chart.linePath}" fill="none" stroke="#131811" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/>
        <line x1="${chart.xOf(a.peak.t)}" x2="${chart.xOf(a.peak.t)}" y1="${chart.yOf(a.peak.speed)}" y2="${height - margin.bottom}" stroke="#ff643f" stroke-width="1.5" stroke-dasharray="4 5"/>
        <circle cx="${chart.xOf(a.peak.t)}" cy="${chart.yOf(a.peak.speed)}" r="6" fill="#ff643f" stroke="#fff" stroke-width="3"/>
      </svg>
    `;
  }

  function exportGaitReport() {
    const a = state.analysis;
    if (!a) return;
    const gait = computeGaitMetrics();
    const title = a.isDemo ? "40 米加速跑 · 第 3 组" : cleanFileName(a.fileName || "短跑视频分析");
    const generatedAt = new Date().toLocaleString("zh-CN", { hour12: false });
    const dutyPct = gait.duty !== null ? Math.round(gait.duty * 100) : null;
    const contactSeconds = formatPreciseSeconds(gait.averageContact);
    const flightSeconds = formatPreciseSeconds(gait.averageFlight);
    const width = 880;
    const height = Math.max(180, 54 + gait.entries.length * 32);
    const margin = { left: 52, right: 20, top: 24, bottom: 30 };
    const innerW = width - margin.left - margin.right;
    const xOf = (time) => margin.left + (clamp(time, 0, a.duration) / Math.max(0.01, a.duration)) * innerW;
    const bars = gait.entries
      .map((entry, index) => {
        const y = margin.top + index * 32;
        const x1 = xOf(entry.contactStart);
        const contactEnd = entry.offTime !== null ? xOf(entry.offTime) : x1 + 3;
        let content = `<text x="${margin.left - 9}" y="${y + 13}" text-anchor="end" font-size="10" fill="#777c74">#${String(entry.index).padStart(2, "0")}</text>`;
        content += `<rect x="${x1}" y="${y + 2}" width="${Math.max(2, contactEnd - x1)}" height="16" rx="3" fill="#ff643f"/>`;
        if (entry.flightDuration !== null) {
          const x2 = xOf(entry.offTime);
          content += `<rect x="${x2}" y="${y + 2}" width="${Math.max(2, xOf(entry.nextContact) - x2)}" height="16" rx="3" fill="#5d8ff4"/>`;
        }
        return content;
      })
      .join("");
    const ticks = [];
    const tickStep = a.duration <= 7 ? 1 : a.duration <= 14 ? 2 : 5;
    for (let t = 0; t <= a.duration + 0.001; t += tickStep) {
      const x = xOf(t);
      ticks.push(`<line x1="${x}" x2="${x}" y1="${margin.top}" y2="${height - margin.bottom}" stroke="#dedcd4" stroke-dasharray="3 5"/><text x="${x}" y="${height - 9}" text-anchor="middle" font-size="10" fill="#777c74">${t.toFixed(0)}s</text>`);
    }
    const chartSvg = `<svg viewBox="0 0 ${width} ${height}" xmlns="http://www.w3.org/2000/svg" style="width:100%;height:auto">${ticks.join("")}${bars}</svg>`;
    const rows = gait.entries.length
      ? gait.entries
          .map(
            (entry) => `
              <tr>
                <td>第 ${String(entry.index).padStart(2, "0")} 步</td>
                <td>${formatPreciseSeconds(entry.contactStart)} s</td>
                <td>${entry.contactDuration !== null ? `${formatPreciseSeconds(entry.contactDuration)} s` : "--"}</td>
                <td>${entry.flightDuration !== null ? `${formatPreciseSeconds(entry.flightDuration)} s` : "--"}</td>
                <td>${entry.duty !== null ? `${Math.round(entry.duty * 100)}%` : "--"}</td>
                <td>${entry.ratio !== null ? entry.ratio.toFixed(2) : "--"}</td>
              </tr>`,
          )
          .join("")
      : '<tr><td colspan="6" style="text-align:center;color:#777c74">尚未完成步态事件标注</td></tr>';
    const insights = $$(".insight-card", els.insightGrid)
      .map((card) => ({
        type: $(".insight-type", card)?.textContent || "",
        title: $("h3", card)?.textContent || "",
        text: $("p", card)?.textContent || "",
        winter: $(".winter-cue strong", card)?.textContent || "",
        winterCue: $(".winter-cue p", card)?.textContent || "",
        winterSource: $(".winter-cue em", card)?.textContent || "",
      }))
      .map((item) => `<article><span>${escapeHtml(item.type)}</span><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.text)}</p>${
        item.winter
          ? `<div style="margin-top:8px;padding:9px 10px;border:1px solid rgba(255,100,63,.2);border-radius:9px;background:#fff4e7;color:#664c3c"><b style="display:block;color:#a84425;font-size:9px">巴德·温特：${escapeHtml(item.winter)}</b><span style="display:block;margin-top:3px;font-size:9px;line-height:1.55">${escapeHtml(item.winterCue)}</span><small style="display:block;margin-top:4px;color:#a45033;font-size:8px">${escapeHtml(item.winterSource)}</small></div>`
          : ""
      }</article>`)
      .join("");
    const correctionHtml = buildCorrectionReportHtml(decorateCorrectionPlan(buildGaitCorrectionPlan(gait), "gait"));
    const html = `<!doctype html>
      <html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>疾线步态分析报告 · ${escapeHtml(title)}</title>
      <style>
      *{box-sizing:border-box}body{margin:0;background:#f3f1e9;color:#131811;font-family:"Microsoft YaHei","PingFang SC",Arial,sans-serif;line-height:1.65}.page{width:min(980px,calc(100% - 36px));margin:34px auto;background:#fbfaf6;border:1px solid rgba(19,24,17,.12);border-radius:24px;overflow:hidden;box-shadow:0 22px 60px rgba(19,24,17,.09)}header{display:flex;align-items:center;justify-content:space-between;gap:20px;background:#131811;color:#fff;padding:28px 36px}.brand{font-size:19px;font-weight:900;letter-spacing:.08em}.brand small{display:block;color:#c9ff4a;font-size:9px;letter-spacing:.2em}.date{color:rgba(255,255,255,.52);font-size:11px}main{padding:34px 36px 38px}.eyebrow{color:#777c74;font-size:11px;font-weight:700;letter-spacing:.12em}h1{font-size:34px;letter-spacing:-.04em;line-height:1.2;margin:6px 0 8px}.lead{color:#6d736a;margin:0 0 24px}.hero{display:grid;grid-template-columns:170px 1fr;gap:24px;align-items:center;padding:24px;border-radius:18px;background:#131811;color:#fff}.score{display:grid;place-items:center;width:140px;height:140px;margin:auto;border-radius:50%;background:conic-gradient(#ff643f 0 ${dutyPct ?? 0}%,#31372f ${dutyPct ?? 0}% 100%);position:relative}.score:before{content:"";position:absolute;inset:10px;border-radius:50%;background:#131811}.score strong{position:relative;font-size:44px;line-height:1}.score span{position:relative;align-self:end;margin-bottom:29px;color:rgba(255,255,255,.5);font-size:9px}.hero h2{margin:0 0 5px;font-size:23px}.hero p{margin:0;color:rgba(255,255,255,.6);font-size:13px}.metrics{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:16px 0 28px}.metric{padding:16px;border:1px solid #dedcd4;border-radius:14px;background:#f7f5ef}.metric span{display:block;color:#747a71;font-size:10px}.metric strong{display:block;margin-top:5px;font-size:25px;line-height:1.1}.metric small{color:#747a71;font-size:10px}h2.section{font-size:20px;margin:28px 0 12px}.chart{padding:12px;border:1px solid #dedcd4;border-radius:16px;background:#f7f5ef;overflow-x:auto}table{width:100%;border-collapse:collapse;font-size:12px}th,td{padding:11px 9px;border-bottom:1px solid #e2e0d8;text-align:left}th{color:#777c74;font-size:10px}.insights{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.insights article{padding:17px;border:1px solid #dedcd4;border-radius:15px;background:#f7f5ef}.insights article:first-child{background:#131811;border-color:#131811;color:#fff}.insights article>span{font-size:9px;font-weight:700;letter-spacing:.1em;color:#777c74}.insights article:first-child>span{color:#c9ff4a}.insights h3{margin:8px 0 5px;font-size:14px}.insights p{margin:0;color:#6d736a;font-size:11px}.insights article:first-child p{color:rgba(255,255,255,.62)}.note{margin-top:24px;padding-top:16px;border-top:1px solid #dedcd4;color:#7a8077;font-size:10px}footer{padding:15px 36px;background:#efede5;color:#7a8077;font-size:10px;display:flex;justify-content:space-between}@media(max-width:720px){main{padding:24px 20px}.hero{grid-template-columns:1fr}.metrics{grid-template-columns:1fr 1fr}.insights{grid-template-columns:1fr}.table-wrap{overflow-x:auto}header,footer{padding:22px 20px}}@media print{body{background:#fff}.page{margin:0;width:100%;border:0;box-shadow:none;border-radius:0}}
      </style></head><body><div class="page">
      <header><div class="brand">疾线<small>STRIDELAB / GAIT REPORT</small></div><div class="date">生成于 ${escapeHtml(generatedAt)}</div></header>
      <main><div class="eyebrow">MOBILE TRACKING · GAIT TIMING</div><h1>${escapeHtml(title)}</h1><p class="lead">视频时长 ${a.duration.toFixed(2)} 秒 · 逐帧事件标注 · 不使用跑速或距离换算</p>
      <section class="hero"><div class="score"><strong>${dutyPct !== null ? dutyPct : "--"}</strong><span>${dutyPct !== null ? "% 触地占比" : "等待标注"}</span></div><div><div class="eyebrow" style="color:#c9ff4a">移动跟拍步态</div><h2>${dutyPct !== null ? `触地 ${dutyPct}% · 腾空 ${100 - dutyPct}%` : "等待完整步态事件"}</h2><p>${dutyPct !== null ? `共完成 ${gait.completeCount} 步；结果仅取决于逐帧标记的触地与离地时刻。` : "请完成触地、离地、下一次触地的逐帧标记。"}</p></div></section>
      <section class="metrics"><div class="metric"><span>平均触地时间</span><strong>${contactSeconds}</strong><small>s</small></div><div class="metric"><span>平均腾空时间</span><strong>${flightSeconds}</strong><small>s</small></div><div class="metric"><span>触地 / 腾空比</span><strong>${gait.ratio !== null ? gait.ratio.toFixed(2) : "--"}</strong><small>: 1</small></div><div class="metric"><span>步频核验</span><strong>${gait.cadence !== null ? gait.cadence.toFixed(2) : "--"}</strong><small>步/秒</small></div></section>
      <h2 class="section">触地与腾空时序</h2><div class="chart">${chartSvg}</div>
      <h2 class="section">逐步计时</h2><div class="table-wrap"><table><thead><tr><th>步骤</th><th>触地时刻</th><th>触地时间</th><th>腾空时间</th><th>触地占比</th><th>触空比</th></tr></thead><tbody>${rows}</tbody></table></div>
      <h2 class="section">步态解读</h2><section class="insights">${insights}</section>
      ${correctionHtml}
      ${buildBenchmarkReportHtml()}
      <p class="note">说明：触地时间从脚部首次接触地面计至完全离地，腾空时间从离地计至下一次触地。结果受视频帧率与人工逐帧标注口径影响，仅用于训练复盘，不等同于测力台、压力鞋垫或高速摄像运动捕捉系统。</p></main>
      <footer><span>疾线 STRIDELAB</span><span>移动跟拍 · 只测步态时间与比值</span></footer></div></body></html>`;
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `疾线步态分析报告-${cleanFileName(title).replace(/\s+/g, "-")}.html`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("移动跟拍步态报告已生成并下载");
  }

  function exportPoseReport() {
    const a = state.analysis;
    if (!a) return;
    const title = a.isDemo ? "40 米加速跑 · 第 3 组" : cleanFileName(a.fileName || "短跑视频分析");
    const generatedAt = new Date().toLocaleString("zh-CN", { hour12: false });
    const frame = selectedPoseFrame();
    const evaluation = frame ? evaluatePoseFrame(frame, state.poseFrames) : null;
    const score = evaluation?.score ?? null;
    const angles = frame?.angles || null;
    const guidanceHtml = evaluation
      ? evaluation.guidance
          .map(
            (item, index) =>
              `<article class="${index === 0 ? "primary" : ""}">
                <span>${index === 0 ? "PRIORITY 01" : escapeHtml(item.type)}</span>
                <h3>${escapeHtml(item.title)}</h3>
                <p>${escapeHtml(item.text)}</p>
                ${
                  item.model
                    ? `<div class="basis"><b>${escapeHtml(item.model)}</b><em>${escapeHtml(item.evidence || "")}</em><span>${escapeHtml(item.rationale || "")}</span></div>`
                    : ""
                }
                ${
                  item.winter
                    ? `<div class="winter"><b>巴德·温特：${escapeHtml(item.winter.title)}</b><span>${escapeHtml(item.winter.cue)}</span><em>场边检查：${escapeHtml(item.winter.check)}</em><small>${escapeHtml(item.winter.source)}</small></div>`
                    : ""
                }
                <strong>训练建议：${escapeHtml(item.drill)}</strong>
              </article>`,
          )
          .join("")
      : "<article><h3>尚未识别姿态关键帧</h3><p>请在网页的姿态角度分析模式中识别当前帧或提取步态关键帧。</p></article>";
    const correctionHtml = buildCorrectionReportHtml(decorateCorrectionPlan(buildPoseCorrectionPlan(), "pose"));
    const frameRows = state.poseFrames.length
      ? state.poseFrames
          .map((item) => {
            const itemEval = evaluatePoseFrame(item, state.poseFrames);
            const itemRanges = poseReferenceRanges(item.stage);
            const metricText =
              itemRanges.mode === "air"
                ? `前摆膝 ${Math.round(item.angles.otherKnee)}° · 后膝 ${Math.round(item.angles.knee)}° · 大腿分离 ${Math.round(item.angles.thighSeparation)}° · 脚跟回收 ${item.angles.heelRecoveryHeight.toFixed(2)}×`
                : `躯干 ${Math.round(item.angles.torsoLean)}° · 膝 ${Math.round(item.angles.knee)}° · 髋 ${Math.round(item.angles.hip)}° · 落地偏移 ${(item.angles.landingOffset * 100).toFixed(0)}%`;
            return `
              <tr>
                <td>${escapeHtml(item.label)}</td>
                <td>${formatPreciseSeconds(item.time)} s</td>
                <td>${itemRanges.label}</td>
                <td>${metricText}</td>
                <td>${itemEval.score}</td>
              </tr>`;
          })
          .join("")
      : '<tr><td colspan="5" style="text-align:center;color:#777c74">暂无姿态关键帧</td></tr>';
    const selectedRanges = frame ? poseReferenceRanges(frame.stage) : null;
    const selectedAir = selectedRanges?.mode === "air";
    const reportMetricsHtml = angles
      ? `<section class="metrics">
          <div class="metric"><span>躯干前倾角</span><strong>${Math.round(angles.torsoLean)}°</strong><small>相对竖直方向</small></div>
          ${
            selectedAir
              ? `<div class="metric"><span>前摆膝角</span><strong>${Math.round(angles.otherKnee)}°</strong><small>参考 ${selectedRanges.frontKnee[0]}–${selectedRanges.frontKnee[1]}°</small></div>
                 <div class="metric"><span>后方腿膝角</span><strong>${Math.round(angles.knee)}°</strong><small>参考 ${selectedRanges.rearKnee[0]}–${selectedRanges.rearKnee[1]}°</small></div>`
              : `<div class="metric"><span>${selectedRanges.label}膝角</span><strong>${Math.round(angles.knee)}°</strong><small>参考 ${selectedRanges.knee[0]}–${selectedRanges.knee[1]}°</small></div>
                 <div class="metric"><span>${selectedRanges.label}髋角</span><strong>${Math.round(angles.hip)}°</strong><small>参考 ${selectedRanges.hip[0]}–${selectedRanges.hip[1]}°</small></div>`
          }
          <div class="metric"><span>肘屈角</span><strong>${angles.elbow !== null ? `${Math.round(angles.elbow)}°` : "--"}</strong><small>参考 75–105°</small></div>
        </section>`
      : `<section class="metrics"><div class="metric"><span>躯干前倾角</span><strong>--</strong><small>等待识别</small></div><div class="metric"><span>阶段膝角</span><strong>--</strong><small>等待识别</small></div><div class="metric"><span>阶段髋角 / 摆动指标</span><strong>--</strong><small>等待识别</small></div><div class="metric"><span>肘屈角</span><strong>--</strong><small>等待识别</small></div></section>`;
    const stepLengthData = computePoseStepLengths();
    const stepLengthRows = stepLengthData.steps.length
      ? stepLengthData.steps
          .map(
            (step) =>
              `<tr><td>第 ${step.fromStep} → ${step.toStep} 步</td><td>${formatPreciseSeconds(step.fromTime)}–${formatPreciseSeconds(step.toTime)} s</td><td>${step.meters !== null ? `${step.meters.toFixed(3)} m` : "--"}</td><td>${step.pixels.toFixed(1)} px</td></tr>`,
          )
          .join("")
      : '<tr><td colspan="4" style="text-align:center;color:#777c74">至少需要 2 个不同步的触地关键帧才能自动计算步长</td></tr>';
    const segmentRows = state.segments.length
      ? state.segments
          .map((segment, index) => {
            const pixels = segmentPixelLength(segment);
            const formatted = formatSegmentLength(pixels);
            return `<tr><td>线段 ${index + 1}${state.manualScale?.segmentId === segment.id ? "（比例尺）" : ""}</td><td>${formatted.primary}</td><td>${pixels.toFixed(1)} px</td></tr>`;
          })
          .join("")
      : '<tr><td colspan="3" style="text-align:center;color:#777c74">本次未绘制测量线段</td></tr>';
    const measurementHtml = `
      <h2 class="section">自动步长（相邻触地水平位移）</h2>
      <p class="lead" style="margin-bottom:10px">比例尺：${escapeHtml(stepLengthData.scale.label)}。${stepLengthData.scale.source === "tracking" ? "使用起终点距离估算；移动跟拍画面请用参照线段重新设定比例尺。" : ""}</p>
      <div class="table-wrap"><table><thead><tr><th>相邻步</th><th>触地时刻</th><th>步长</th><th>水平像素位移</th></tr></thead><tbody>${stepLengthRows}</tbody></table></div>
      <h2 class="section">线段测量记录</h2>
      <div class="table-wrap"><table><thead><tr><th>线段</th><th>长度</th><th>像素长度</th></tr></thead><tbody>${segmentRows}</tbody></table></div>
    `;
    const html = `<!doctype html>
      <html lang="zh-CN"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>疾线姿态分析报告 · ${escapeHtml(title)}</title>
      <style>
      *{box-sizing:border-box}body{margin:0;background:#f3f1e9;color:#131811;font-family:"Microsoft YaHei","PingFang SC",Arial,sans-serif;line-height:1.65}.page{width:min(980px,calc(100% - 36px));margin:34px auto;background:#fbfaf6;border:1px solid rgba(19,24,17,.12);border-radius:24px;overflow:hidden;box-shadow:0 22px 60px rgba(19,24,17,.09)}header{display:flex;align-items:center;justify-content:space-between;gap:20px;background:#131811;color:#fff;padding:28px 36px}.brand{font-size:19px;font-weight:900;letter-spacing:.08em}.brand small{display:block;color:#c9ff4a;font-size:9px;letter-spacing:.2em}.date{color:rgba(255,255,255,.52);font-size:11px}main{padding:34px 36px 38px}.eyebrow{color:#777c74;font-size:11px;font-weight:700;letter-spacing:.12em}h1{font-size:34px;letter-spacing:-.04em;line-height:1.2;margin:6px 0 8px}.lead{color:#6d736a;margin:0 0 24px}.hero{display:grid;grid-template-columns:170px 1fr;gap:24px;align-items:center;padding:24px;border-radius:18px;background:#131811;color:#fff}.score{display:grid;place-items:center;width:140px;height:140px;margin:auto;border-radius:50%;background:conic-gradient(#5d8ff4 0 ${score ?? 0}%,#31372f ${score ?? 0}% 100%);position:relative}.score:before{content:"";position:absolute;inset:10px;border-radius:50%;background:#131811}.score strong{position:relative;font-size:44px;line-height:1}.score span{position:relative;align-self:end;margin-bottom:29px;color:rgba(255,255,255,.5);font-size:9px}.hero h2{margin:0 0 5px;font-size:23px}.hero p{margin:0;color:rgba(255,255,255,.6);font-size:13px}.metrics{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:16px 0 28px}.metric{padding:16px;border:1px solid #dedcd4;border-radius:14px;background:#f7f5ef}.metric span{display:block;color:#747a71;font-size:10px}.metric strong{display:block;margin-top:5px;font-size:25px;line-height:1.1}.metric small{color:#747a71;font-size:10px}h2.section{font-size:20px;margin:28px 0 12px}.table-wrap{overflow-x:auto}table{width:100%;border-collapse:collapse;font-size:12px}th,td{padding:11px 9px;border-bottom:1px solid #e2e0d8;text-align:left}th{color:#777c74;font-size:10px}.insights{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.insights article{padding:17px;border:1px solid #dedcd4;border-radius:15px;background:#f7f5ef}.insights article.primary{background:#131811;border-color:#131811;color:#fff}.insights article>span{font-size:9px;font-weight:700;letter-spacing:.1em;color:#777c74}.insights article.primary>span{color:#c9ff4a}.insights h3{margin:8px 0 5px;font-size:14px}.insights p{margin:0;color:#6d736a;font-size:11px}.insights .basis{margin:8px 0;padding:8px 9px;border-radius:9px;background:rgba(19,24,17,.055)}.insights .basis b,.insights .basis em,.insights .basis span{display:block}.insights .basis b{color:#406523;font-size:9px}.insights .basis em{margin-top:2px;color:#697067;font-size:8px;font-style:normal}.insights .basis span{margin-top:4px;color:#646b62;font-size:9px;line-height:1.5}.insights article.primary .basis{background:rgba(255,255,255,.07)}.insights article.primary .basis b{color:#c9ff4a}.insights article.primary .basis em,.insights article.primary .basis span{color:rgba(255,255,255,.6)}.insights strong{display:block;margin-top:7px;color:#49621d;font-size:11px}.insights article.primary p{color:rgba(255,255,255,.62)}.insights article.primary strong{color:#c9ff4a}.refs{margin:0;padding-left:20px;color:#5f665d;font-size:10px;line-height:1.8}.note{margin-top:24px;padding-top:16px;border-top:1px solid #dedcd4;color:#7a8077;font-size:10px}footer{padding:15px 36px;background:#efede5;color:#7a8077;font-size:10px;display:flex;justify-content:space-between}@media(max-width:720px){main{padding:24px 20px}.hero{grid-template-columns:1fr}.metrics{grid-template-columns:1fr 1fr}.insights{grid-template-columns:1fr}header,footer{padding:22px 20px}}@media print{body{background:#fff}.page{margin:0;width:100%;border:0;box-shadow:none;border-radius:0}}
      </style>
      <style>
      .insights .winter{margin:8px 0;padding:9px 10px;border:1px solid rgba(255,100,63,.2);border-radius:9px;background:#fff4e7}.insights .winter b,.insights .winter span,.insights .winter em,.insights .winter small{display:block}.insights .winter b{color:#a84425;font-size:9px}.insights .winter span{margin-top:3px;color:#664c3c;font-size:9px;line-height:1.55}.insights .winter em{margin-top:5px;color:#8b705e;font-size:8px;font-style:normal}.insights .winter small{margin-top:4px;color:#a45033;font-size:8px}.insights article.primary .winter{border-color:rgba(201,255,74,.16);background:rgba(201,255,74,.075)}.insights article.primary .winter b,.insights article.primary .winter small{color:#c9ff4a}.insights article.primary .winter span,.insights article.primary .winter em{color:rgba(255,255,255,.62)}
      </style></head><body><div class="page">
      <header><div class="brand">疾线<small>STRIDELAB / POSE REPORT</small></div><div class="date">生成于 ${escapeHtml(generatedAt)}</div></header>
      <main><div class="eyebrow">LOCAL POSE · 2D SIDE-VIEW ANGLES</div><h1>${escapeHtml(title)}</h1><p class="lead">视频时长 ${a.duration.toFixed(2)} 秒 · 本地人体关键点识别 · ${
        frame ? `${escapeHtml(frame.label)} · ${formatPreciseSeconds(frame.time)} s` : "等待识别"
      }</p>
      <section class="hero"><div class="score"><strong>${score ?? "--"}</strong><span>/ 结构分</span></div><div><div class="eyebrow" style="color:#c9ff4a">姿态角度分析</div><h2>${evaluation ? escapeHtml(evaluation.headline) : "等待姿态识别"}</h2><p>${evaluation ? escapeHtml(evaluation.description) : "识别当前帧，或按步态事件提取触地、支撑中期、离地、腾空、摆动五阶段关键帧。"}</p></div></section>
      ${reportMetricsHtml}
      ${frame ? buildPoseDriveChainHtml(frame) : ""}
      ${frame ? buildJiangsuTechniqueCard(frame, state.poseFrames) : ""}
      ${measurementHtml}
      <h2 class="section">动作解读与训练建议</h2><section class="insights">${guidanceHtml}</section>
      ${correctionHtml}
      ${buildBenchmarkReportHtml()}
      <h2 class="section">姿态关键帧数据</h2><div class="table-wrap"><table><thead><tr><th>关键帧</th><th>时刻</th><th>阶段</th><th>阶段专属指标</th><th>结构分</th></tr></thead><tbody>${frameRows}</tbody></table></div>
      <h2 class="section">主要参考文献与模型说明</h2>
      <ol class="refs">
        <li>Blickhan R. The spring-mass model for running and hopping. <em>Journal of Biomechanics</em>. 1989;22(11–12):1217–1227.</li>
        <li>McMahon TA, Cheng GC. The mechanics of running: how does stiffness couple with speed? <em>Journal of Biomechanics</em>. 1990;23(Suppl 1):65–78.</li>
        <li>Weyand PG, Sternlight DB, Bellizzi MJ, Wright S. Faster top running speeds are achieved with greater ground forces not more rapid leg movements. <em>Journal of Applied Physiology</em>. 2000;89(5):1991–1999.</li>
        <li>Hunter JP, Marshall RN, McNair PJ. Relationships between ground reaction force impulse and kinematics of sprint-running acceleration. <em>Journal of Applied Biomechanics</em>. 2005;21(1):31–43.</li>
        <li>Hinrichs RN. Upper extremity function in running. II: Angular momentum considerations. <em>International Journal of Sport Biomechanics</em>. 1987;3(3):242–263.</li>
        <li>Weyand PG, Lin JE, Bundle MW. The biological limits to running speed are imposed from the ground up. <em>Journal of Applied Physiology</em>. 2010;108(4):950–961.</li>
        <li>Morin JB, Edouard P, Samozino P. Technical ability of force application as a determinant factor of sprint performance. <em>Medicine &amp; Science in Sports &amp; Exercise</em>. 2011;43(9):1680–1688.</li>
        <li>Morin JB, Bourdin M, Edouard P, Peyrot N, Samozino P, Lacour JR. Mechanical determinants of 100-m sprint running performance. <em>European Journal of Applied Physiology</em>. 2012;112(11):3921–3930.</li>
        <li>Clark KP, Weyand PG. Are running speeds maximized with simple-spring stance mechanics? <em>Journal of Applied Physiology</em>. 2014;117(6):604–615.</li>
        <li>Mann R, Sprague P. A kinetic analysis of the ground leg during sprint running. <em>Research Quarterly for Exercise and Sport</em>. 1980;51(2):334–348.</li>
        <li>Winter LC. <em>Relax and Win: Championship Performance in Whatever You Do</em>. San Diego: A.S. Barnes &amp; Company; 1981.</li>
        <li>Winter LC. <em>So You Want to Be a Sprinter</em>. Bud Winter Enterprises; 2010 (originally 1956/1973).</li>
        <li>Winter LC. <em>The Rocket Sprint Start</em>. Bud Winter Enterprises; 2012 (originally 1964).</li>
        <li>郑雪峰, 陈辉, 苏炳添, 宋庆全, 束洋, 陈小平. 100 m短跑科学化训练进展与趋势——基于运动生物学和方法学的思考. <em>体育科学</em>. 2022;42(2):3–11.</li>
        <li>李睿. 江苏省优秀短跑运动员的训练手段分析——以姚俊田径短跑组为例[D]. 成都体育学院, 2020.</li>
        <li>Bezodis IN, Kerwin DG, Salo AIT. Lower-limb mechanics during the support phase of maximum-velocity sprint running. <em>Medicine &amp; Science in Sports &amp; Exercise</em>. 2008;40(4):707–715.</li>
        <li>Clark KP, Meng CR, Stearne DJ. “Whip from the hip”: Thigh angular motion, ground contact mechanics, and running speed. <em>Biology Open</em>. 2020.</li>
        <li>Haugen T, Seiler S, Sandbakk Ø, Tønnessen E. The training and development of elite sprint performance: an integration of scientific and best practice literature. <em>Sports Medicine - Open</em>. 2019.</li>
        <li>Čoh M, Hébert-Losier K, Štuhec S, Babić V, Supej M. Kinematics of Usain Bolt’s maximal sprint velocity. <em>Kinesiology</em>. 2018;50(2):172–180. doi:10.26582/k.50.2.10.</li>
      </ol>
      <p class="note">说明：数据由单目侧面视频的二维人体关键点计算。触地、支撑、离地阶段取画面较低脚作为支撑腿；腾空、摆动阶段比较前摆腿与后方腿折叠回收。五个阶段使用不同指标、权重和训练参考区间。结构分仅用于训练复盘，不等同于三维动作捕捉、测力台或医学诊断；骨盆旋转、髋内收等无法由单视角可靠获得的 3D IK 指标未作输出。</p></main>
      <footer><span>疾线 STRIDELAB</span><span>姿态 · 角度 · 训练建议</span></footer></div></body></html>`;
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `疾线姿态分析报告-${cleanFileName(title).replace(/\s+/g, "-")}.html`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("姿态角度与训练建议报告已生成并下载");
  }

  function exportReport() {
    if (state.analysisMode === "gait") {
      exportGaitReport();
      return;
    }
    if (state.analysisMode === "pose") {
      exportPoseReport();
      return;
    }
    const a = state.analysis;
    if (!a) return;
    const title = a.isDemo ? "40 米加速跑 · 第 3 组" : cleanFileName(a.fileName || "短跑视频分析");
    const cadence = a.cadence ? `${a.cadence.toFixed(2)} 步/秒（约 ${Math.round(a.cadence * 60)} 步/分钟）` : "周期信号不足";
    const phaseRows = a.phases
      .map(
        (phase) => `
          <tr>
            <td><span class="swatch" style="background:${phase.color}"></span>${escapeHtml(phase.label)}</td>
            <td>${formatTimer(phase.start)}–${formatTimer(phase.end)} s</td>
            <td>${(phase.end - phase.start).toFixed(2)} s</td>
            <td>${escapeHtml(phase.description)}</td>
          </tr>`,
      )
      .join("");
    const insightHtml = a.insights
      .map(
        (item) => `<article><span>${escapeHtml(item.type)}</span><h3>${escapeHtml(item.title)}</h3><p>${escapeHtml(item.text)}</p>${
          item.winter
            ? `<div style="margin-top:8px;padding:9px 10px;border:1px solid rgba(255,100,63,.2);border-radius:9px;background:#fff4e7;color:#664c3c"><b style="display:block;color:#a84425;font-size:9px">巴德·温特：${escapeHtml(item.winter.title)}</b><span style="display:block;margin-top:3px;font-size:9px;line-height:1.55">${escapeHtml(item.winter.cue)}</span><small style="display:block;margin-top:4px;color:#a45033;font-size:8px">${escapeHtml(item.winter.source)}</small></div>`
            : ""
        }</article>`,
      )
      .join("");
    const correctionHtml = buildCorrectionReportHtml(decorateCorrectionPlan(buildSpeedCorrectionPlan(a), "speed"));
    const generatedAt = new Date().toLocaleString("zh-CN", { hour12: false });
    const html = `<!doctype html>
      <html lang="zh-CN">
      <head>
        <meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
        <title>疾线训练分析报告 · ${escapeHtml(title)}</title>
        <style>
          *{box-sizing:border-box}body{margin:0;background:#f3f1e9;color:#131811;font-family:"Microsoft YaHei","PingFang SC",Arial,sans-serif;line-height:1.65}
          .page{width:min(980px,calc(100% - 36px));margin:34px auto;background:#fbfaf6;border:1px solid rgba(19,24,17,.12);border-radius:24px;overflow:hidden;box-shadow:0 22px 60px rgba(19,24,17,.09)}
          header{display:flex;align-items:center;justify-content:space-between;gap:20px;background:#131811;color:#fff;padding:28px 36px}.brand{font-size:19px;font-weight:900;letter-spacing:.08em}.brand small{display:block;color:#c9ff4a;font-size:9px;letter-spacing:.2em}.date{color:rgba(255,255,255,.52);font-size:11px}
          main{padding:34px 36px 38px}.eyebrow{color:#777c74;font-size:11px;font-weight:700;letter-spacing:.12em}h1{font-size:34px;letter-spacing:-.04em;line-height:1.2;margin:6px 0 8px}.lead{color:#6d736a;margin:0 0 26px}
          .hero{display:grid;grid-template-columns:170px 1fr;gap:24px;align-items:center;padding:24px;border-radius:18px;background:#131811;color:#fff}.score{display:grid;place-items:center;width:140px;height:140px;margin:auto;border-radius:50%;background:conic-gradient(#ff643f 0 ${a.score}%,#31372f ${a.score}% 100%);position:relative}.score:before{content:"";position:absolute;inset:10px;border-radius:50%;background:#131811}.score strong{position:relative;font-size:44px;line-height:1}.score span{position:relative;align-self:end;margin-bottom:29px;color:rgba(255,255,255,.5);font-size:9px}.hero h2{margin:0 0 5px;font-size:23px}.hero p{margin:0;color:rgba(255,255,255,.6);font-size:13px}
          .metrics{display:grid;grid-template-columns:repeat(4,1fr);gap:10px;margin:16px 0 28px}.metric{padding:16px;border:1px solid #dedcd4;border-radius:14px;background:#f7f5ef}.metric span{display:block;color:#747a71;font-size:10px}.metric strong{display:block;margin-top:5px;font-size:25px;line-height:1.1}.metric small{color:#747a71;font-size:10px}
          h2.section{font-size:20px;margin:28px 0 12px}.chart{padding:12px 12px 8px;border:1px solid #dedcd4;border-radius:16px;background:#f7f5ef}table{width:100%;border-collapse:collapse;font-size:12px}th,td{padding:12px 10px;border-bottom:1px solid #e2e0d8;text-align:left}th{color:#777c74;font-size:10px;letter-spacing:.06em}.swatch{display:inline-block;width:8px;height:8px;border-radius:50%;margin-right:7px}
          .insights{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}.insights article{padding:17px;border:1px solid #dedcd4;border-radius:15px;background:#f7f5ef}.insights article:first-child{background:#131811;border-color:#131811;color:#fff}.insights article>span{font-size:9px;font-weight:700;letter-spacing:.1em;color:#777c74}.insights article:first-child>span{color:#c9ff4a}.insights h3{margin:8px 0 5px;font-size:14px}.insights p{margin:0;color:#6d736a;font-size:11px}.insights article:first-child p{color:rgba(255,255,255,.62)}
          .note{margin-top:24px;padding-top:16px;border-top:1px solid #dedcd4;color:#7a8077;font-size:10px}footer{padding:15px 36px;background:#efede5;color:#7a8077;font-size:10px;display:flex;justify-content:space-between}
          @media(max-width:720px){main{padding:24px 20px}.hero{grid-template-columns:1fr}.metrics{grid-template-columns:1fr 1fr}.insights{grid-template-columns:1fr}.table-wrap{overflow-x:auto}header,footer{padding:22px 20px}}
          @media print{body{background:#fff}.page{margin:0;width:100%;border:0;box-shadow:none;border-radius:0}}
        </style>
      </head>
      <body>
        <div class="page">
          <header><div class="brand">疾线<small>STRIDELAB / TRAINING REPORT</small></div><div class="date">生成于 ${escapeHtml(generatedAt)}</div></header>
          <main>
            <div class="eyebrow">SPRINT VIDEO ANALYSIS</div>
            <h1>${escapeHtml(title)}</h1>
            <p class="lead">${a.distance} 米标定 · 视频时长 ${a.duration.toFixed(2)} 秒 · ${
              a.isDemo ? "模拟示例数据" : a.transcodedFromHevc ? "HEVC 本地转码后估算" : "本地视频估算"
            }</p>
            <section class="hero">
              <div class="score"><strong>${a.score}</strong><span>/ 100</span></div>
              <div><div class="eyebrow" style="color:#c9ff4a">训练参考评分</div><h2>${escapeHtml(a.scoreHeadline)}</h2><p>${escapeHtml(a.scoreDescription)}</p></div>
            </section>
            <section class="metrics">
              <div class="metric"><span>峰值速度</span><strong>${a.peak.speed.toFixed(2)}</strong><small>m/s · ${formatTimer(a.peak.t)} s</small></div>
              <div class="metric"><span>平均速度</span><strong>${a.averageSpeed.toFixed(2)}</strong><small>m/s · ${a.completed ? `${a.distance} 米` : `有效位移 ${a.coveredDistance.toFixed(1)} 米`}</small></div>
              <div class="metric"><span>最大加速度</span><strong>${a.maxAccel.value.toFixed(2)}</strong><small>m/s²</small></div>
              <div class="metric"><span>步频估算</span><strong>${a.cadence ? a.cadence.toFixed(2) : "--"}</strong><small>步/秒</small></div>
            </section>
            <h2 class="section">速度曲线</h2>
            <div class="chart">${buildReportChartSvg(a)}</div>
            <h2 class="section">阶段拆解</h2>
            <div class="table-wrap"><table><thead><tr><th>阶段</th><th>时间范围</th><th>用时</th><th>说明</th></tr></thead><tbody>${phaseRows}</tbody></table></div>
            <h2 class="section">训练解读</h2>
            <section class="insights">${insightHtml}</section>
            ${correctionHtml}
            ${buildBenchmarkReportHtml()}
            <p class="note">说明：${a.isDemo ? "本报告使用模拟示例数据，仅用于展示分析流程。" : "本报告由二维视频轨迹、画面周期与手动标定距离估算生成。"} 评分依据本次视频内的速度、加速与保持表现计算，仅作训练参考，不等同于实验室测力、动作捕捉或正式电子计时。</p>
          </main>
          <footer><span>疾线 STRIDELAB</span><span>把 6 秒，拆成每个胜负瞬间</span></footer>
        </div>
      </body>
      </html>`;
    const blob = new Blob([html], { type: "text/html;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `疾线分析报告-${cleanFileName(title).replace(/\s+/g, "-")}.html`;
    document.body.appendChild(link);
    link.click();
    link.remove();
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast("HTML 分析报告已生成并下载");
  }

  /* -----------------------------------------------------------------------
     文件与事件绑定
  ----------------------------------------------------------------------- */

  function revokeObjectUrl() {
    if (state.objectUrl) {
      URL.revokeObjectURL(state.objectUrl);
      state.objectUrl = null;
    }
  }

  function handleFileSelection(file) {
    if (!file) return;
    state.analysisRunId += 1;
    state.poseRunId += 1;
    state.poseBusy = false;
    const runId = state.analysisRunId;
    if (state.ffmpegBusy) terminateFfmpegRuntime();
    analyzeVideoFile(file, runId);
  }

  function bindEvents() {
    let lastNativeFileSignature = "";
    let lastNativeFileTime = 0;
    $$(".native-video-picker").forEach((input) => {
      const handleNativePicked = (event) => {
        const selectedFile = event.currentTarget.files?.[0];
        if (!selectedFile) return;
        const signature = `${selectedFile.name}|${selectedFile.size}|${selectedFile.lastModified}`;
        const now = performance.now();
        if (signature === lastNativeFileSignature && now - lastNativeFileTime < 900) return;
        lastNativeFileSignature = signature;
        lastNativeFileTime = now;
        handleFileSelection(selectedFile);
      };
      input.addEventListener("input", handleNativePicked);
      input.addEventListener("change", handleNativePicked);
      // 下一次打开选择器前清空旧值，同时不在 change 后立即清空，避免安卓 URI 被撤销。
      input.addEventListener("pointerdown", () => {
        input.value = "";
      });
      input.addEventListener("keydown", (event) => {
        if (event.key === "Enter" || event.key === " ") input.value = "";
      });
    });
    $$("label.upload-trigger").forEach((trigger) => {
      trigger.addEventListener("keydown", (event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        event.preventDefault();
        const picker = trigger.querySelector(".native-video-picker");
        if (picker) {
          picker.value = "";
          picker.click();
        } else {
          els.fileInput.value = "";
          els.fileInput.click();
        }
      });
    });

    els.demoButton.addEventListener("click", startDemo);
    els.fileInput.addEventListener("change", () => {
      const selectedFile = els.fileInput.files?.[0];
      handleFileSelection(selectedFile);
    });
    els.backHome.addEventListener("click", (event) => {
      event.preventDefault();
      goLanding();
    });
    els.processingCancelButton.addEventListener("click", () => {
      state.analysisRunId += 1;
      state.poseRunId += 1;
      state.poseBusy = false;
      if (state.ffmpegBusy) terminateFfmpegRuntime();
      els.processingOverlay.hidden = true;
      revokeObjectUrl();
      goLanding();
    });
    els.saveModelButton.addEventListener("click", saveCurrentToModelLibrary);
    els.exportModelsButton.addEventListener("click", exportModelLibrary);
    els.importModelsButton.addEventListener("click", () => {
      els.importModelsInput.value = "";
    });
    els.importModelsButton.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      event.preventDefault();
      els.importModelsInput.value = "";
      els.importModelsInput.click();
    });
    els.importModelsInput.addEventListener("change", () => {
      const file = els.importModelsInput.files?.[0];
      els.importModelsInput.value = "";
      importModelLibraryFile(file);
    });
    els.modelAthleteSelect.addEventListener("change", () => {
      state.selectedModelAthleteId = els.modelAthleteSelect.value || null;
      state.compareBaselineId = null;
      const records = state.selectedModelAthleteId
        ? getAthleteModelRecords(state.selectedModelAthleteId)
        : [];
      state.compareHistory = records.some((record) => record.id !== state.currentModelRecordId);
      renderModelHub();
    });
    els.newAthleteButton.addEventListener("click", () => {
      state.showNewAthleteForm = true;
      renderModelHub();
      window.setTimeout(() => els.newAthleteName.focus(), 0);
    });
    els.cancelAthleteButton.addEventListener("click", () => {
      state.showNewAthleteForm = false;
      els.newAthleteName.value = "";
      els.newAthleteGroup.value = "";
      renderModelHub();
    });
    els.createAthleteButton.addEventListener("click", () => {
      const name = els.newAthleteName.value.trim();
      const group = els.newAthleteGroup.value.trim();
      if (!name) {
        showToast("请输入运动员姓名或代号。", "error");
        els.newAthleteName.focus();
        return;
      }
      const athlete = {
        id: createModelId("athlete"),
        name,
        group,
        createdAt: new Date().toISOString(),
      };
      state.modelLibrary.athletes.push(athlete);
      state.selectedModelAthleteId = athlete.id;
      state.showNewAthleteForm = false;
      state.compareBaselineId = null;
      state.compareHistory = false;
      els.newAthleteName.value = "";
      els.newAthleteGroup.value = "";
      persistModelLibrary();
      renderModelHub();
      showToast(`已创建运动员档案：${name}${group ? ` · ${group}` : ""}`);
    });
    els.compareHistoryToggle.addEventListener("change", () => {
      state.compareHistory = els.compareHistoryToggle.checked;
      renderModelHub();
    });
    els.modelBaselineSelect.addEventListener("change", () => {
      state.compareBaselineId = els.modelBaselineSelect.value || null;
      renderModelHub();
    });
    els.modelRecordNote.addEventListener("input", () => {
      state.modelRecordNoteDraft = els.modelRecordNote.value;
    });
    els.modelHistoryArea.addEventListener("click", (event) => {
      const button = event.target.closest("[data-model-action]");
      if (!button) return;
      const recordId = button.dataset.recordId;
      if (button.dataset.modelAction === "baseline") {
        state.compareBaselineId = recordId;
        state.compareHistory = true;
        renderModelHub();
        showToast("已切换历史对比基准");
      } else if (button.dataset.modelAction === "delete") {
        deleteModelRecord(recordId);
      }
    });
    els.exportButton.addEventListener("click", exportReport);
    els.playButton.addEventListener("click", togglePlayback);
    els.stepBackButton.addEventListener("click", () => stepFrame(-1));
    els.stepForwardButton.addEventListener("click", () => stepFrame(1));
    els.speedControl.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-speed]");
      if (button) setPlaybackRate(Number(button.dataset.speed));
    });
    els.overlayToggle.addEventListener("click", () => setOverlayVisible(!state.overlayVisible));
    els.calibrateToggle.addEventListener("click", () => setCalibrationMode(!state.calibrating));
    els.measureToggle.addEventListener("click", () => setMeasureMode(!state.measureMode));
    els.measurementList.addEventListener("click", (event) => {
      const deleteButton = event.target.closest("[data-delete-segment]");
      if (deleteButton) {
        const id = deleteButton.dataset.deleteSegment;
        state.segments = state.segments.filter((segment) => segment.id !== id);
        if (state.manualScale?.segmentId === id) state.manualScale = null;
        if (state.selectedSegmentId === id) {
          state.selectedSegmentId = state.segments[state.segments.length - 1]?.id || null;
        }
        updateMeasurementViews();
        return;
      }
      const chip = event.target.closest("[data-segment-id]");
      if (chip) {
        state.selectedSegmentId = chip.dataset.segmentId;
        updateMeasurementViews();
      }
    });
    els.measurementList.addEventListener("keydown", (event) => {
      if (event.key !== "Enter" && event.key !== " ") return;
      const chip = event.target.closest("[data-segment-id]");
      if (!chip) return;
      event.preventDefault();
      state.selectedSegmentId = chip.dataset.segmentId;
      updateMeasurementViews();
    });
    els.setScaleButton.addEventListener("click", () => {
      const segment = state.segments.find((item) => item.id === state.selectedSegmentId);
      const meters = clamp(Number(els.scaleLengthInput.value) || 0, 0.01, 1000);
      if (!segment) {
        showToast("请先在视频上绘制并选中一条参照线段。", "error");
        return;
      }
      const pixels = segmentPixelLength(segment);
      state.manualScale = {
        segmentId: segment.id,
        meters,
        pixelsPerMeter: pixels / meters,
      };
      els.scaleLengthInput.value = meters.toFixed(2);
      updateMeasurementViews();
      showToast(`已将选中线段设为比例尺：${pixels.toFixed(1)} px = ${meters.toFixed(2)} m`);
    });
    els.clearSegmentsButton.addEventListener("click", () => {
      if (!state.segments.length) return;
      state.segments = [];
      state.selectedSegmentId = null;
      state.manualScale = null;
      state.drawingSegment = null;
      updateMeasurementViews();
      showToast("已清空全部测量线段");
    });
    els.modeSwitch.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-mode]");
      if (button) setAnalysisMode(button.dataset.mode);
    });
    els.markContactButton.addEventListener("click", () => addGaitEvent("contact"));
    els.markOffButton.addEventListener("click", () => addGaitEvent("off"));
    els.undoEventButton.addEventListener("click", undoGaitEvent);
    els.clearEventsButton.addEventListener("click", clearGaitEvents);
    els.poseFrameButton.addEventListener("click", () => runPoseOperation("frame"));
    els.poseStepsButton.addEventListener("click", () => runPoseOperation("steps"));
    els.poseTrackButton.addEventListener("click", () => setPoseFrameTracking(!state.poseFrameTracking));
    els.zoomOutButton.addEventListener("click", () => setVideoZoom(state.videoZoom / 1.3));
    els.zoomInButton.addEventListener("click", () => setVideoZoom(state.videoZoom * 1.3));
    els.zoomResetButton.addEventListener("click", resetVideoZoom);
    els.videoAspect.addEventListener("wheel", handleVideoWheel, { passive: false });
    els.videoAspect.addEventListener("pointerdown", beginVideoPan);
    els.videoAspect.addEventListener("pointermove", moveVideoPan);
    els.videoAspect.addEventListener("pointerup", endVideoPan);
    els.videoAspect.addEventListener("pointercancel", endVideoPan);
    els.videoAspect.addEventListener("dblclick", (event) => {
      if (state.calibrating || !state.analysis) return;
      if (state.videoZoom > 1.01) resetVideoZoom();
      else setVideoZoom(2.5, event.clientX, event.clientY);
    });

    els.distanceInput.addEventListener("change", () => {
      if (!state.tracking) return;
      const value = clamp(Number(els.distanceInput.value) || 40, 5, 200);
      els.distanceInput.value = value;
      buildAndRenderAnalysis();
      showToast(`标定距离已更新为 ${value} 米`);
    });
    els.distanceInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        event.preventDefault();
        els.distanceInput.blur();
      }
    });

    els.timeline.addEventListener("pointerdown", (event) => {
      if (!state.analysis) return;
      state.timelineDragging = true;
      els.timeline.setPointerCapture?.(event.pointerId);
      pausePlayback();
      updateTimeFromTimeline(event.clientX);
    });
    els.timeline.addEventListener("pointermove", (event) => {
      if (state.timelineDragging) updateTimeFromTimeline(event.clientX);
    });
    const stopTimelineDrag = (event) => {
      state.timelineDragging = false;
      try {
        els.timeline.releasePointerCapture?.(event.pointerId);
      } catch {
        // 忽略未捕获的指针
      }
    };
    els.timeline.addEventListener("pointerup", stopTimelineDrag);
    els.timeline.addEventListener("pointercancel", stopTimelineDrag);
    els.timeline.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        stepFrame(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        stepFrame(1);
      }
    });

    els.overlayCanvas.addEventListener("pointerdown", (event) => handleCalibrationPointer(event, "down"));
    els.overlayCanvas.addEventListener("pointermove", (event) => handleCalibrationPointer(event, "move"));
    els.overlayCanvas.addEventListener("pointerup", (event) => handleCalibrationPointer(event, "up"));
    els.overlayCanvas.addEventListener("pointercancel", (event) => handleCalibrationPointer(event, "up"));
    els.overlayCanvas.addEventListener("pointerdown", (event) => handleMeasurementPointer(event, "down"));
    els.overlayCanvas.addEventListener("pointermove", (event) => handleMeasurementPointer(event, "move"));
    els.overlayCanvas.addEventListener("pointerup", (event) => handleMeasurementPointer(event, "up"));
    els.overlayCanvas.addEventListener("pointercancel", (event) => handleMeasurementPointer(event, "up"));

    els.phaseList.addEventListener("click", (event) => {
      const button = event.target.closest("[data-seek]");
      if (!button) return;
      pausePlayback();
      if (button.dataset.poseId) {
        state.poseSelectedId = button.dataset.poseId;
        renderWorkspace();
      }
      seekTo(Number(button.dataset.seek));
    });
    els.insightGrid.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-seek], button[data-calibrate]");
      if (!button) return;
      if (button.dataset.calibrate === "true") {
        setCalibrationMode(true);
        return;
      }
      if (button.dataset.seek !== "") {
        pausePlayback();
        const targetTime = Number(button.dataset.seek);
        if (state.analysisMode === "pose") {
          const match = state.poseFrames.find((frame) => Math.abs(frame.time - targetTime) < 0.025);
          if (match) {
            state.poseSelectedId = match.id;
            renderWorkspace();
          }
        }
        seekTo(targetTime);
      }
    });
    els.correctionBody.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-seek], button[data-calibrate]");
      if (!button) return;
      if (button.dataset.calibrate === "true") {
        setCalibrationMode(true);
        return;
      }
      if (button.dataset.seek !== "") {
        pausePlayback();
        const targetTime = Number(button.dataset.seek);
        if (state.analysisMode === "pose") {
          const match = state.poseFrames.find((frame) => Math.abs(frame.time - targetTime) < 0.025);
          if (match && !state.poseFrameTracking) {
            state.poseSelectedId = match.id;
            renderWorkspace();
          }
        }
        seekTo(targetTime);
      }
    });
    els.benchmarkRegionTabs.addEventListener("click", (event) => {
      const button = event.target.closest("button[data-benchmark-region]");
      if (!button) return;
      state.benchmarkRegion = button.dataset.benchmarkRegion;
      renderBenchmarkPanel();
    });

    els.chartStage.addEventListener("pointermove", (event) => handleChartPointer(event));
    els.chartStage.addEventListener("pointerleave", hideChartHover);
    els.chartStage.addEventListener("click", (event) => {
      pausePlayback();
      handleChartPointer(event, true);
    });

    els.video.addEventListener("play", () => {
      state.playing = true;
      updatePlayheadUI();
    });
    els.video.addEventListener("pause", () => {
      state.playing = false;
      updatePlayheadUI();
    });
    els.video.addEventListener("ended", () => {
      state.playing = false;
      updatePlayheadUI();
    });
    els.video.addEventListener("timeupdate", () => {
      if (state.source !== "video" || state.timelineDragging) return;
      state.currentTime = els.video.currentTime;
      updatePlayheadUI();
    });

    window.addEventListener("keydown", (event) => {
      if (state.view !== "workspace") return;
      const tag = document.activeElement?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || tag === "select") return;
      if (state.analysisMode === "gait" && !event.ctrlKey && !event.metaKey && !event.altKey) {
        if (event.key.toLowerCase() === "c") {
          event.preventDefault();
          addGaitEvent("contact");
          return;
        }
        if (event.key.toLowerCase() === "f") {
          event.preventDefault();
          addGaitEvent("off");
          return;
        }
        if (event.key === "Backspace" || event.key === "Delete") {
          event.preventDefault();
          undoGaitEvent();
          return;
        }
      }
      if (event.code === "Space") {
        event.preventDefault();
        togglePlayback();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        stepFrame(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        stepFrame(1);
      } else if (event.key === "Escape" && state.calibrating) {
        setCalibrationMode(false);
      }
    });

    window.addEventListener("resize", () => {
      window.clearTimeout(state.resizeTimer);
      state.resizeTimer = window.setTimeout(() => {
        if (state.view === "workspace" && state.analysis) {
          renderChart();
          applyVideoView();
          drawOverlay();
        }
      }, 120);
    });

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) pausePlayback();
    });

    let dragDepth = 0;
    window.addEventListener("dragenter", (event) => {
      if (![...(event.dataTransfer?.types || [])].includes("Files")) return;
      event.preventDefault();
      dragDepth += 1;
      document.body.classList.add("is-dragging");
    });
    window.addEventListener("dragover", (event) => {
      if ([...(event.dataTransfer?.types || [])].includes("Files")) event.preventDefault();
    });
    window.addEventListener("dragleave", (event) => {
      if (![...(event.dataTransfer?.types || [])].includes("Files")) return;
      dragDepth = Math.max(0, dragDepth - 1);
      if (dragDepth === 0) document.body.classList.remove("is-dragging");
    });
    window.addEventListener("drop", (event) => {
      event.preventDefault();
      dragDepth = 0;
      document.body.classList.remove("is-dragging");
      const files = [...(event.dataTransfer?.files || [])];
      const videoFile = files.find(
        (file) => file.type.startsWith("video/") || /\.(mp4|mov|m4v|webm|hevc|h265)$/i.test(file.name),
      );
      if (videoFile) handleFileSelection(videoFile);
      else showToast("拖入的文件不是受支持的视频格式。", "error");
    });
  }

  bindEvents();
  ensureAnimationLoop();
})();
