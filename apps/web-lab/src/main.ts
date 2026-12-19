import { startCamera, stopCamera } from './camera';
import { describeCameraError } from './camera-errors';

/** Finds an element by id and fails loudly if the HTML is missing it. */
function getElement<T extends HTMLElement>(id: string): T {
  const element = document.getElementById(id);
  if (!element) throw new Error(`Missing element #${id} in index.html`);
  return element as T;
}

const startButton = getElement<HTMLButtonElement>('start-camera');
const stopButton = getElement<HTMLButtonElement>('stop-camera');
const video = getElement<HTMLVideoElement>('camera-video');
const status = getElement<HTMLParagraphElement>('status');

// The running camera stream, or null while the camera is off.
let stream: MediaStream | null = null;

startButton.addEventListener('click', async () => {
  // Disable the button so a double-click can't ask for the camera twice.
  startButton.disabled = true;
  status.textContent = 'Starting camera…';

  try {
    stream = await startCamera(video);
    video.hidden = false;
    stopButton.disabled = false;
    status.textContent = 'Camera is on.';
  } catch (error) {
    // Keep the full error in the console for debugging; show the user a clear message.
    console.error(error);
    status.textContent = describeCameraError(error);
    startButton.disabled = false;
  }
});

stopButton.addEventListener('click', () => {
  if (!stream) return;

  stopCamera(stream, video);
  stream = null;

  video.hidden = true;
  stopButton.disabled = true;
  startButton.disabled = false;
  status.textContent = 'Camera is off.';
});
