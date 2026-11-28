# Walkthrough video shortlist

Researched 29 November 2026. These are stock visual references, not Bianca's projects. Metadata and suitability are based on publisher pages; full clips have not been visually screened or downloaded. Check the entire clip before final selection.

| Source | Creator | Published dimensions / duration | Proposed use |
|---|---|---|---|
| [Industrial factory walkthrough](https://www.pexels.com/video/black-and-white-interior-factory-walkthrough-31813741/) | Burak Bahadır Büyükkılınç | 1920×1080, 15s, 60fps | Best landscape candidate: forward movement through an industrial space. Preview for identifiable people and composition. |
| [Brick archway passage](https://www.pexels.com/video/elegant-brick-archway-passage-walkthrough-35190645/) | Samar Layek | 2160×3840, 9s, 60fps | Portrait mobile walkthrough, repeating forms and depth. |
| [Modern kitchen walkthrough](https://www.pexels.com/video/modern-kitchen-walkthrough-with-open-cabinets-40664902/) | osman battal | 1080×1920, 25s, 59.94fps | Mobile material and interior detail study. |
| [Sketch and drawing tools](https://www.pexels.com/video/sketch-and-drawing-tools-on-a-workshop-table-5846596/) | Tima Miroshnichenko | 1920×1080, 23s, 25fps | Supporting process footage; not a walkthrough. |
| [Mid-century interior](https://www.pexels.com/video/elegant-mid-century-modern-interior-design-34771073/) | Anh Nguyen | 2160×3840, 7s, 25fps | Supporting material/light reference; not confirmed walkthrough motion. |
| [Stone wall interior](https://www.pexels.com/video/modern-interior-design-featuring-stone-wall-40807352/) | Alef Morais | 2160×3840, 6s, 29.97fps | Short supporting texture shot; not confirmed walkthrough motion. |

## Reuse

[Pexels license](https://www.pexels.com/license/) permits free website use and editing. Do not present stock footage as Bianca's work or imply endorsement. Check any additional rights for people, brands and architecture. Record the download date, creator and license alongside each final asset.

## Integration

Download the chosen original through the publisher. Review first and select a smooth 6–15 second segment. Keep the master outside Git and export a web MP4 (H.264, no audio, faststart), preferably below 8MB. Add it as `assets/walkthrough.mp4` and set `walkthrough: 'assets/walkthrough.mp4'` in `data/profile.js`. The site then replaces the interactive geometry with a user-controlled video, without autoplay. Use the 16:9 factory shot for desktop or a dedicated portrait version for mobile; avoid upscaling.

For a future scroll-scrub sequence, use a short GOP/keyframe interval, a poster fallback, reduced-motion support and a manual play alternative. The current slider controls original CSS geometry; it does not claim to play or scrub an unavailable clip.
