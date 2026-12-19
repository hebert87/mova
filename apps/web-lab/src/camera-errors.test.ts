import { describe, expect, it } from 'vitest';
import { describeCameraError } from './camera-errors';

// Browsers throw DOMExceptions with a name, so we build the same kind of error here.
function browserError(name: string): DOMException {
  return new DOMException('browser message', name);
}

describe('describeCameraError', () => {
  it('explains how to fix a blocked permission', () => {
    expect(describeCameraError(browserError('NotAllowedError'))).toMatch(/blocked/);
  });

  it('treats SecurityError like a blocked permission', () => {
    expect(describeCameraError(browserError('SecurityError'))).toMatch(/blocked/);
  });

  it('says when there is no camera', () => {
    expect(describeCameraError(browserError('NotFoundError'))).toMatch(/No camera was found/);
  });

  it('says when another app is using the camera', () => {
    expect(describeCameraError(browserError('NotReadableError'))).toMatch(/another app/);
  });

  it('says when the browser has no camera support', () => {
    expect(describeCameraError(browserError('NotSupportedError'))).toMatch(/cannot use a camera/);
  });

  it('falls back to a general message for unknown errors', () => {
    expect(describeCameraError(new Error('boom'))).toMatch(/Something went wrong/);
  });

  it('does not crash when something that is not an Error is thrown', () => {
    expect(describeCameraError('just a string')).toMatch(/Something went wrong/);
    expect(describeCameraError(undefined)).toMatch(/Something went wrong/);
  });
});
