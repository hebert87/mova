# Mova — AI Fitness Coach

Mova uses on-device pose estimation to count reps, analyze exercise form and suggest recovery routines. The first supported exercise is the bodyweight squat.

> Work in progress. See the roadmap below.

## Repository layout

| Path                 | What it is                                                                             |
| -------------------- | -------------------------------------------------------------------------------------- |
| `packages/pose-core` | Platform-independent TypeScript: landmark types, geometry, rep counting and form rules |
| `apps/web-lab`       | Browser prototype: webcam + MediaPipe + skeleton overlay                               |
| `docs/adr`           | Architecture Decision Records                                                          |

## Requirements

- Node.js (version pinned in `.nvmrc`)
