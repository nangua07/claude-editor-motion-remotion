# Reference analysis and implementation notes

## Technical source

1280×720, H.264 video, AAC audio, 30 fps; source container duration 30.058 s. Reconstruction uses 902 frames (30.067 s), the nearest whole-frame duration.

## Visual language

Warm paper background (#f6f3e9), near-black ink (#302b27), hand-drawn rectangular panels and rounded corners. Pastel mint (#92c5b9), yellow (#f2d56e), lavender (#ded4ed), and salmon (#d47764) separate controls, tracks and character. Handwritten Chinese labels use bundled LXGW WenKai Lite as an approximation of the reference lettering. Fine seeded grain unifies the vector UI and raster illustration plates.

## Composition

The title bar spans the upper edge. A material/transition/text bin sits on the left, a tall phone near the center, and an adjustment inspector on the right. The lower portion is a multitrack timeline with thumbnail strips, purple audio waveform, text strip, transition badges, red playhead and yellow keyframe markers. An animated red assistant moves above the timeline, extending its arm toward active controls.

## Beat map

| Seconds     | Reference action                  | Recreation                                                                      |
| ----------- | --------------------------------- | ------------------------------------------------------------------------------- |
| 0–2.8       | Empty editor becomes visible      | Panel fade-in and assistant arrival                                             |
| 2.8–5       | Four illustration clips dropped   | Staggered thumbnail strips and extended arm                                     |
| 5–6         | Music waveform added              | Waveform expands across the audio track                                         |
| 6–11        | Cut, spin and page-turn effects   | Camera enlargement, effect tab, transition badges and callouts                  |
| 11–15       | Text overlay, correction and undo | Text tab, yellow title strip, correction callout and Ctrl+Z keycap              |
| 15–19       | Flash and saturation sliders      | Extended arm, animated sliders, boosted picture saturation                      |
| 19–25.3     | Zoom impact, beat markers, speed  | Inspector movement, progressive keyframe markers and render badge               |
| 25.3–30.067 | Phone output and taped note       | Editor fades, enlarged phone cycles plates, assistant celebrates, Opus 5.5 note |

## Transitions and limitations

Reference uses quick hand-drawn action cuts, pan/zoom emphasis, page-peel and glitch motifs. This version recreates the layout, action order, relative pacing, UI state changes and callouts. It approximates camera poses and decorative transitions. The four phone illustrations are static plates with frame-driven scale/sparkle treatment, rather than full redraws of the original character animation. Audio is retained from the reference. These differences are documented so this recreation is not mistaken for an exact, independently redrawn copy.

## Verification

Run `npm run lint`, render representative frames across the timeline and render the complete composition. Inspect Chinese font rendering, asset framing, title legibility, final phone composition, and video/audio stream metadata. Public repository and exact recording binding are verified separately after push; credentials are never stored here.
