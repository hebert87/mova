import { PoseLandmark as P } from './landmarks';

/** A line of the skeleton: the indexes of the two points it connects. */
export type Bone = readonly [from: number, to: number];

/**
 * Which body points are joined by a line when drawing the skeleton.
 * Face points are left out: they don't matter for exercise form.
 */
export const SKELETON_BONES: readonly Bone[] = [
  // Torso
  [P.LEFT_SHOULDER, P.RIGHT_SHOULDER],
  [P.LEFT_SHOULDER, P.LEFT_HIP],
  [P.RIGHT_SHOULDER, P.RIGHT_HIP],
  [P.LEFT_HIP, P.RIGHT_HIP],
  // Arms
  [P.LEFT_SHOULDER, P.LEFT_ELBOW],
  [P.LEFT_ELBOW, P.LEFT_WRIST],
  [P.RIGHT_SHOULDER, P.RIGHT_ELBOW],
  [P.RIGHT_ELBOW, P.RIGHT_WRIST],
  // Legs
  [P.LEFT_HIP, P.LEFT_KNEE],
  [P.LEFT_KNEE, P.LEFT_ANKLE],
  [P.RIGHT_HIP, P.RIGHT_KNEE],
  [P.RIGHT_KNEE, P.RIGHT_ANKLE],
  // Feet
  [P.LEFT_ANKLE, P.LEFT_HEEL],
  [P.LEFT_HEEL, P.LEFT_FOOT_INDEX],
  [P.LEFT_ANKLE, P.LEFT_FOOT_INDEX],
  [P.RIGHT_ANKLE, P.RIGHT_HEEL],
  [P.RIGHT_HEEL, P.RIGHT_FOOT_INDEX],
  [P.RIGHT_ANKLE, P.RIGHT_FOOT_INDEX],
];

/** Every point used by the skeleton, each listed once. */
export const SKELETON_JOINTS: readonly number[] = [...new Set(SKELETON_BONES.flat())];
