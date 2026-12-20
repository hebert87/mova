/**
 * Turns on the webcam and shows it in the given <video> element.
 * Resolves once the video is playing and knows its real width and height.
 * Returns the stream so the caller can turn the camera off later.
 */
export async function startCamera(video: HTMLVideoElement): Promise<MediaStream> {
  // 1. Some browsers (or pages not on https/localhost) have no camera API.
  if (!navigator.mediaDevices?.getUserMedia) {
    // Same kind of error a browser would throw, so describeCameraError can recognize it.
    throw new DOMException('This browser cannot access a camera.', 'NotSupportedError');
  }

  // 2. Ask for the front camera. This is when the browser shows the permission popup.
  const stream = await navigator.mediaDevices.getUserMedia({
    video: { facingMode: 'user', width: { ideal: 1280 }, height: { ideal: 720 } },
    audio: false,
  });

  // 3. Plug the camera stream into the <video> element.
  video.srcObject = stream;

  // 4. Wait until the video knows its size (before this, width and height are 0).
  //    An event can't be awaited, so we wrap it in a Promise.
  await new Promise<void>((resolve) => {
    video.addEventListener('loadedmetadata', () => resolve(), { once: true });
  });

  // 5. Start showing frames.
  await video.play();

  // 6. Hand the stream back so it can be stopped later.
  return stream;
}

/**
 * Turns the camera off (the camera light goes out) and clears the <video>.
 */
export function stopCamera(stream: MediaStream, video: HTMLVideoElement): void {
  // A stream can hold several tracks (video, audio). Stopping each one releases the hardware.
  for (const track of stream.getTracks()) {
    track.stop();
  }
  video.srcObject = null;
}
