import { describe, expect, it } from 'vitest';
import { POSE_LANDMARK_COUNT, PoseLandmark } from './landmarks';
import { SKELETON_BONES, SKELETON_JOINTS } from './skeleton';

describe('SKELETON_BONES', () => {
  it('only uses point indexes that MediaPipe actually returns', () => {
    for (const [from, to] of SKELETON_BONES) {
      expect(from).toBeGreaterThanOrEqual(0);
      expect(from).toBeLessThan(POSE_LANDMARK_COUNT);
      expect(to).toBeGreaterThanOrEqual(0);
      expect(to).toBeLessThan(POSE_LANDMARK_COUNT);
    }
  });

  it('never connects a point to itself', () => {
    for (const [from, to] of SKELETON_BONES) {
      expect(from).not.toBe(to);
    }
  });

  it('includes the leg bones a squat depends on', () => {
    expect(SKELETON_BONES).toContainEqual([PoseLandmark.LEFT_HIP, PoseLandmark.LEFT_KNEE]);
    expect(SKELETON_BONES).toContainEqual([PoseLandmark.LEFT_KNEE, PoseLandmark.LEFT_ANKLE]);
    expect(SKELETON_BONES).toContainEqual([PoseLandmark.RIGHT_HIP, PoseLandmark.RIGHT_KNEE]);
    expect(SKELETON_BONES).toContainEqual([PoseLandmark.RIGHT_KNEE, PoseLandmark.RIGHT_ANKLE]);
  });
});

describe('SKELETON_JOINTS', () => {
  it('lists each joint once', () => {
    expect(new Set(SKELETON_JOINTS).size).toBe(SKELETON_JOINTS.length);
  });
});
