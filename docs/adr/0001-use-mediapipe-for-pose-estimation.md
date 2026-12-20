# ADR 0001: Use MediaPipe Pose Landmarker for pose estimation

- **Status:** Accepted
- **Date:** 2026-12-19

## Context

I want Mova to do more than count reps: it should track the person's form while they work out and give real-time feedback on whether they are doing the exercise correctly. This will help people have more effective workouts.

The app needs to find points on the person's body, such as the hips, knees, ankles and feet. To judge form accurately, it needs the right points, especially the feet (heels and toes), and it needs to count reps based on accurate movement.

For cost and privacy reasons, I decided to keep the video on the user's device: in the browser now, and on phones later. My plan is to eventually run the app on phones as well.

## Options considered

- **MediaPipe Pose Landmarker:** tracks 33 points, including the feet (heels and toes), which I felt was important for tracking proper form. It is slower than MoveNet.
- **MoveNet:** tracks only 17 points and not the feet. It would be good for counting reps but not for form feedback. It is faster than MediaPipe.
- **OpenPose:** tracks 25+ points but needs a powerful computer or a server, which is a constraint for me right now. Its license also doesn't allow commercial use.
- **YOLO pose:** tracks 17 points, mostly runs on servers, and its license is restrictive.
- **Apple Vision / Google ML Kit:** track about 17–33 points, but Apple Vision only runs on iPhone and ML Kit only on Android. Neither runs in the browser, and I am running the app on my computer first for testing.

## Decision

I decided to use MediaPipe Pose Landmarker. It tracks 33 points, including the heels and toes, which I felt was important for tracking proper form. It runs in the browser, and I can use the same tool on phones later.

## Consequences

**Good:**

- No server costs for processing video.
- Keeping the video in the browser makes the app private by design.
- The heel points allow a "heels lifting" form check.
- The same tool works in the browser and on phones.

**Bad:**

- It is slower than MoveNet.
- The model file must download before tracking can start.
- We depend on Google's library and its updates.
