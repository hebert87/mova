import { SKELETON_BONES, SKELETON_JOINTS, isVisible, type Landmark } from '@mova/pose-core';

const BONE_COLOR = '#4ade80';
const JOINT_COLOR = '#ffffff';
const BONE_WIDTH = 4;
const JOINT_RADIUS = 6;

/**
 * Makes the canvas's drawing size match the video's real pixel size.
 * Call after the video has loaded (startCamera waits for that), otherwise the size is 0.
 */
export function matchCanvasToVideo(canvas: HTMLCanvasElement, video: HTMLVideoElement): void {
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
}

/** Erases everything drawn on the canvas. */
export function clearSkeleton(canvas: HTMLCanvasElement): void {
  canvas.getContext('2d')?.clearRect(0, 0, canvas.width, canvas.height);
}

/**
 * Draws the skeleton for one frame. Only clearly visible points are drawn,
 * so we never show a joint the model is only guessing.
 */
export function drawSkeleton(canvas: HTMLCanvasElement, points: Landmark[]): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // Points are fractions (0 to 1) of the image, so multiply by the canvas size to get pixels.
  const toPixels = (point: Landmark) => ({ x: point.x * canvas.width, y: point.y * canvas.height });

  ctx.strokeStyle = BONE_COLOR;
  ctx.lineWidth = BONE_WIDTH;
  ctx.lineCap = 'round';
  for (const [fromIndex, toIndex] of SKELETON_BONES) {
    const from = points[fromIndex];
    const to = points[toIndex];
    if (!from || !to || !isVisible(from) || !isVisible(to)) continue;

    const a = toPixels(from);
    const b = toPixels(to);
    ctx.beginPath();
    ctx.moveTo(a.x, a.y);
    ctx.lineTo(b.x, b.y);
    ctx.stroke();
  }

  ctx.fillStyle = JOINT_COLOR;
  for (const index of SKELETON_JOINTS) {
    const point = points[index];
    if (!point || !isVisible(point)) continue;

    const p = toPixels(point);
    ctx.beginPath();
    ctx.arc(p.x, p.y, JOINT_RADIUS, 0, Math.PI * 2);
    ctx.fill();
  }
}
