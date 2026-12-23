# Portfolio redesign plan

Six research agents each studied a different kind of site, wrote a proposal, read the other five, and voted.

**Idea:** every project is introduced by a small working model of its hardest decision. A rule decides, visibly.

| Question | Votes | Decision |
|---|---|---|
| Colour | 4 orange, 2 one colour per project | Cool paper `#E9EBEF`, ink `#15171F`, filament orange `#FF4F17`. Orange only marks what is active or just changed, always under ink text. |
| Work | 6 for visible figures | Giant project names with an always-visible figure. No sticky sheets or hover-only previews. |
| 3D-print metaphor | 6 against using it site-wide | Layers appear only on the TheLayerUp screenshot. |
| Type | 6 for Archivo | Condensed for display, wide for labels. Width is never animated. |
| Motion | 6 for one introduction | The hero ladder builds once. Work figures play once when seen. Everything after that is visitor-driven. |
| Page changes | Added later, at the owner's request | The project name travels between the home page, its case study and the next project. The header holds still. |
| Stats strip | 6 to drop | ~99% sits beside AssessQ. "6 production apps" is gone because the site never lists them. |

Order: hero, work, experience, writing, skills, contact.

## Figures

| Figure | Home | Case page |
|---|---|---|
| AssessQ difficulty ladder | Playable, in the hero | Playable |
| TheLayerUp payment race | Two buttons | Adds the guard switch, closed tab and webhook replay |
| Agent fan-out | Plays once | Switch between sequential and parallel |
| MCP request path | Plays once | Three requests to try |

Each is labelled as a demo. Rules come from `src/lib/content.ts` and the AssessQ documentation: five levels, start at 3, 75% or more moves up, 40% or less moves down, anything between stays, ten questions at most. Moving one level at a time and stopping at the ends of the scale are demo simplifications.

## Rules to keep

- No green, pills, bullets, bento, glow, numbered eyebrows, fade-ups or looping animation.
- Everything reads without JavaScript. Reduced motion shows finished states.
- Public styles live under `.public`, so `/mindpalace` and `/backstage` keep theirs.
- No new dependencies.
