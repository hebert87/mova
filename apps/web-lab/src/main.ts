import { isVisible } from '@mova/pose-core';
import { startCamera, stopCamera } from './camera';
import { describeCameraError } from './camera-errors';
import { createPoseDetector, type PoseDetector } from './pose-detector';
import { clearSkeleton, drawSkeleton, matchCanvasToVideo } from './skeleton-overlay';

/** Finds an element by id and fails loudly if the HTML is missing it. */
function getElement<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id);
  if (!element) throw new Error(`Missing element #${id} in index.html`);
  return element as T;
}

const startButton = getElement<HTMLButtonElement>('start-camera');
const stopButton = getElement<HTMLButtonElement>('stop-camera');
const stage = getElement<HTMLDivElement>('stage');
const video = getElement<HTMLVideoElement>('camera-video');
const canvas = getElement<HTMLCanvasElement>('skeleton-canvas');
const status = getElement<HTMLParagraphElement>('status');

// The running camera stream, or null while the camera is off.
let stream: MediaStream | null = null;
// Loaded once on the first Start, then reused (the model download is slow).
let detector: PoseDetector | null = null;
// Id of the next scheduled frame, so Stop can cancel the loop.
let frameId: number | null = null;
// The video time we last analyzed, so we never analyze the same frame twice.
let lastVideoTime = -1;

startButton.addEventListener('click', async () => {
  // Disable the button so a double-click can't ask for the camera twice.
  startButton.disabled = true;
  status.textContent = 'Starting camera…';

  try {
    stream = await startCamera(video);
    // Safe now: startCamera waited for loadedmetadata, so the video knows its size.
    matchCanvasToVideo(canvas, video);
    stage.hidden = false;
    stopButton.disabled = false;
  } catch (error) {
    // Keep the full error in the console for debugging; show the user a clear message.
    console.error(error);
    status.textContent = describeCameraError(error);
    startButton.disabled = false;
    return;
  }

  if (!detector) {
    status.textContent = 'Loading pose model…';
    try {
      detector = await createPoseDetector();
    } catch (error) {
      console.error(error);
      status.textContent =
        'Could not load the pose model. Check your internet connection and try again.';
      return;
    }
  }

  // The user may have clicked Stop while the model was loading.
  if (!stream) return;

  status.textContent = 'Looking for a body…';
  frameId = requestAnimationFrame(onFrame);
});

stopButton.addEventListener('click', () => {
  if (!stream) return;

  if (frameId !== null) cancelAnimationFrame(frameId);
  frameId = null;
  lastVideoTime = -1;

  stopCamera(stream, video);
  stream = null;

  clearSkeleton(canvas);
  stage.hidden = true;
  stopButton.disabled = true;
  startButton.disabled = false;
  status.textContent = 'Camera is off.';
});

/** Runs once per screen refresh while the camera is on. */
function onFrame(): void {
  if (!stream || !detector) return;

  // The screen often refreshes faster than the camera sends new frames.
  if (video.currentTime !== lastVideoTime) {
    lastVideoTime = video.currentTime;
    const points = detector.detect(video, performance.now());

    if (points) {
      drawSkeleton(canvas, points);
      const visibleCount = points.filter((point) => isVisible(point)).length;
      status.textContent = `Body found — ${points.length} points (${visibleCount} clearly visible)`;
    } else {
      clearSkeleton(canvas);
      status.textContent = 'No body found. Step back so your whole body is in view.';
    }
  }

  frameId = requestAnimationFrame(onFrame);
}
