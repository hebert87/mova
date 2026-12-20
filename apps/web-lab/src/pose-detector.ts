import { FilesetResolver, PoseLandmarker } from '@mediapipe/tasks-vision';
import type { Landmark } from '@mova/pose-core';

// MediaPipe's engine (WebAssembly). The version in the URL matches package.json,
// so the engine and the JavaScript code always fit together.
const WASM_URL = 'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@1.5.0/wasm';

// The "lite" model (~5.8 MB) is the fastest of Google's three pose models.
// Only these files are downloaded; the video itself never leaves the device.
const MODEL_URL =
  'https://storage.googleapis.com/mediapipe-models/pose_landmarker/pose_landmarker_lite/float16/1/pose_landmarker_lite.task';

/** Finds body points in video frames. The rest of the app only sees this, not MediaPipe. */
export interface PoseDetector {
  /** Returns the 33 points of one person, or null if nobody is in the frame. */
  detect(video: HTMLVideoElement, timestampMs: number): Landmark[] | null;
  /** Frees the memory the model uses. */
  close(): void;
}

/** Downloads the engine and the model, then returns a ready detector. Slow the first time. */
export async function createPoseDetector(): Promise<PoseDetector> {
  const vision = await FilesetResolver.forVisionTasks(WASM_URL);
  const landmarker = await PoseLandmarker.createFromOptions(vision, {
    baseOptions: { modelAssetPath: MODEL_URL, delegate: 'GPU' },
    runningMode: 'VIDEO',
    numPoses: 1,
  });

  return {
    detect(video, timestampMs) {
      const result = landmarker.detectForVideo(video, timestampMs);
      // landmarks has one list of points per person found. We only track one person.
      return result.landmarks[0] ?? null;
    },
    close() {
      landmarker.close();
    },
  };
}
