# Claude 剪视频过程 — Remotion recreation

A 30.067-second, 1280×720 / 30 fps recreation of the hand-drawn editing animation associated with Motion Face recording `e3ee409a-50f7-4b4a-af27-288226e47a57`.

## Run

Requires Node.js 22.13+ and npm.

```sh
npm ci
npm run dev
```

Open the Studio URL printed in the terminal and select **ClaudeEditor**.

## Render

```sh
npm run render
npm run still -- --frame=420
npm run lint
```

The MP4 is written to `out/claude-editor.mp4`; the still is written to `out/preview.png`. The first render downloads Remotion's bundled Chrome Headless Shell. All media and the font are local; rendering has no dependency on a signed video URL.

## Source structure

- `src/EditorFilm.tsx`: editable React/SVG scene, media bin, phone, inspector sliders, waveform timeline, articulated assistant, camera, overlays and closing note.
- `src/Root.tsx`: composition registration, duration and canvas configuration.
- `public/*.png`: four static illustration plates cropped from the user-supplied reference. The complete reference video is not bundled or replayed.
- `public/soundtrack.m4a`: audio extracted from the supplied reference, retained for timing.
- `public/handwriting.ttf`: LXGW WenKai Lite, distributed under the included SIL Open Font License.
- `docs/reference-analysis.md`: visual breakdown, timing and known differences.

All animation is driven by Remotion frame time, with clamped interpolation and deterministic decorative motion. UI, typography, timeline and assistant are reconstructed in code. Illustration plates retain the reference artwork; the assistant is an independent SVG approximation. This is a close structural recreation, not a pixel-identical reconstruction of every hand-drawn stroke or every illustration pose.

Some generated internals (thumbnail repeats, waveform bars and decorative sparkles) are controlled by their parent component rather than independent Studio layers. The title and closing note expose Studio selection; all component values can be edited in source.

## Reference and asset provenance

Reference page: https://motionface.cc/?recording=e3ee409a-50f7-4b4a-af27-288226e47a57

The reference artwork and audio remain the property of their original rightsholders; this repository does not claim ownership or grant a new license for them. The reference was supplied by the user for this recreation. Signed URLs, API binding credentials and GitHub credentials are intentionally excluded.

## Verified preview

![Rendered editor frame](preview/editor.jpg)

[Download or view the rendered recreation](preview/claude-editor.mp4).

Validation: ESLint and TypeScript passed. Full H.264/AAC render completed, 1280×720, 30 fps, 902 video frames. Video timeline duration is 30.067 seconds; MP4 container duration is 30.080 seconds because of AAC packet boundaries. Representative frames were inspected for asset framing, Chinese lettering, slider state and closing layout.
