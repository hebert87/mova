/**
 * One body point found by a pose model.
 *
 * x and y are fractions of the image size (0 = left/top, 1 = right/bottom),
 * so they work at any video resolution. z is depth (smaller = closer to the camera).
 * visibility is how sure the model is that the point is actually visible (0 to 1).
 *
 * This type has no browser or MediaPipe code in it, so the phone app can reuse it later.
 */
export interface Landmark {
  x: number;
  y: number;
  z: number;
  visibility: number;
}

/**
 * Position of each body part in the list of 33 points MediaPipe returns.
 * "Left" means the person's left, not the left side of the screen.
 */
export const PoseLandmark = {
  NOSE: 0,
  LEFT_SHOULDER: 11,
  RIGHT_SHOULDER: 12,
  LEFT_ELBOW: 13,
  RIGHT_ELBOW: 14,
  LEFT_WRIST: 15,
  RIGHT_WRIST: 16,
  LEFT_HIP: 23,
  RIGHT_HIP: 24,
  LEFT_KNEE: 25,
  RIGHT_KNEE: 26,
  LEFT_ANKLE: 27,
  RIGHT_ANKLE: 28,
  LEFT_HEEL: 29,
  RIGHT_HEEL: 30,
  LEFT_FOOT_INDEX: 31,
  RIGHT_FOOT_INDEX: 32,
} as const;

/** MediaPipe always returns exactly this many points per person. */
export const POSE_LANDMARK_COUNT = 33;

/** Below this visibility we treat a point as not reliably seen. */
export const DEFAULT_MIN_VISIBILITY = 0.5;

/** True if the point exists and the model is confident enough that it is visible. */
export function isVisible(
  landmark: Landmark | undefined,
  minVisibility: number = DEFAULT_MIN_VISIBILITY,
): boolean {
  return landmark !== undefined && landmark.visibility >= minVisibility;
}
