import { describe, expect, it } from 'vitest';
import { isVisible, type Landmark } from './landmarks';

function point(visibility: number): Landmark {
  return { x: 0.5, y: 0.5, z: 0, visibility };
}

describe('isVisible', () => {
  it('is true when visibility is at or above the default threshold', () => {
    expect(isVisible(point(0.9))).toBe(true);
    expect(isVisible(point(0.5))).toBe(true);
  });

  it('is false when visibility is below the default threshold', () => {
    expect(isVisible(point(0.49))).toBe(false);
  });

  it('is false when the point is missing', () => {
    expect(isVisible(undefined)).toBe(false);
  });

  it('uses a custom threshold when one is given', () => {
    expect(isVisible(point(0.7), 0.8)).toBe(false);
    expect(isVisible(point(0.7), 0.6)).toBe(true);
  });
});
