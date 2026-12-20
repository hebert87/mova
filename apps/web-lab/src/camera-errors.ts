/**
 * Turns an error from starting the camera into a message the user can act on.
 *
 * Browsers report camera failures as errors with a `name` (for example
 * "NotAllowedError"), so we decide based on the name, not the message text,
 * which differs between browsers.
 */
export function describeCameraError(error: unknown): string {
  const name = error instanceof Error ? error.name : undefined;

  switch (name) {
    case 'NotAllowedError':
    case 'SecurityError':
      return 'Camera access was blocked. Allow it from the camera icon in the address bar, then try again.';
    case 'NotFoundError':
      return 'No camera was found. Connect a camera and try again.';
    case 'NotReadableError':
    case 'AbortError':
      return 'Your camera is being used by another app (Zoom, FaceTime…). Close it and try again.';
    case 'NotSupportedError':
      return 'This browser cannot use a camera. Try a recent version of Chrome, Safari or Firefox.';
    default:
      return 'Something went wrong starting the camera. Please try again.';
  }
}
