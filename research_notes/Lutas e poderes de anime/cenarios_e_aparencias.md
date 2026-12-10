# Anime fight settings and action character design (paper cut-out characters in a 3D world, 9:16, 30 fps)

Scope note: this covers techniques only, not copies of specific designs. Web sources on this topic are mostly animation-school study guides, blogs, trope wikis and a few interviews. Hard numbers are rare. Every number that is not cited is placed under "Inferences" as a rule of thumb to tune by eye.

## Q1. Fight settings: arenas, scale, destruction, lighting, parallax, continuity

### Takeaway
Fight backgrounds do three jobs. They set the place, they make power legible through scale and damage, and they steer the eye with light and color. Anime handles the moments in between with speed-line or "pan" backgrounds and single contrasted impact frames. Depth comes from atmospheric perspective: lower contrast, lower saturation, a cooler and lighter tone, and softer edges with distance. Destruction must persist as an explicit state so continuity holds between shots.

### Cited Findings
**Color scripts and lighting**
- A color script is a sequential outline of how color, lighting and emotional beats are mapped across a production. — [Creative Bloq / Dan Da Dan coverage via search summary](https://www.creativebloq.com/art/digital-art/how-colour-sets-the-tone-of-bizarre-anime-adaptation-dan-da-dan) (the article body could not be fetched, so the claim comes from the search snippet)
- On Dan Da Dan, the fight sequence that intercuts with a character's backstory went through the most color-script iterations. When color "dyes" the whole scene, the artist uses lighting to balance it so the viewer still knows where the character stands. — [Creative Bloq](https://www.creativebloq.com/art/digital-art/how-colour-sets-the-tone-of-bizarre-anime-adaptation-dan-da-dan) (search snippet)
- Jujutsu Kaisen color scripts include a fight that strips color almost entirely, leaving only red, against otherwise lush palettes. — [Gizmodo](https://gizmodo.com/jujutsu-kaisen-jjk-anime-mappa-crunchyroll-culling-game-color-scripts-2000720652)
- An analysis of anime rendering credits enhanced color design, local exposure and bloom with the "hazy yet vivid" anime look. — [80.lv, anime scenes in UE5](https://80.lv/articles/anime-art-analysis-how-to-create-vibrant-scenes-in-unreal-engine-5)
- A standard character-lighting setup is three-point: key, fill and rim. Minor lights are added to fix dark areas or emphasize features. — [80.lv, shape language and readability](https://80.lv/articles/character-design-shape-language-and-readability/)

**Speed and power backgrounds, impact frames**
- Japanese animation typically puts speed lines on the background and keeps the character in focus. Western animation usually puts the lines on the character. — [TV Tropes, Speed Lines](https://www.tvtropes.org/pmwiki/pmwiki.php/Main/SpeedLines)
- Some background motion lines stand for camera movement rather than for the motion of anything in frame. — [Japanese with Anime, motion lines](https://www.japanesewithanime.com/2020/03/motion-lines.html?m=1)
- Speed lines should follow the motion path: a curved punch gets curved lines and a spin gets radiating lines. They lose punch when overused. — [Energy Edits lesson](https://energy-edits.pages.dev/lessons/intermediate/energy-effects) (low-authority tutorial)
- An impact frame is a single, highly contrasted or distorted frame inserted at the moment of contact. It is often monochrome or stylized. — [Demon Slayer visual grammar](https://jbsiraudin.github.io/blog/demon-slayer-visual-grammar); [80.lv, impact frames](https://80.lv/articles/learn-how-to-add-accents-to-your-animations-with-impact-frames)
- Distortion effects applied to the background art during action, and camera moves combined with background animation, are praised in One Piece fight breakdowns. — [fullfrontal.moe](https://fullfrontal.moe/?p=1023)

**Destruction and debris**
- Effects (FX) animation is a separate department for non-character elements such as fire, water and explosions. Explosive debris drawn as cubic, blocky chunks is a known style associated with animator Yutaka Nakamura. — [Sakuga Design Club glossary (search snippet)](https://skool.com/sakuga-design-club-8919/sakuga-glossary). The page returned 404 on fetch. The glossary snippet labels this technique "daini genga", which conflicts with the usual meaning of that term (second key animation, a production stage). Treat the label as unreliable.
- For Demon Slayer: Infinity Castle, ufotable staff worked closely with the 3D department so that 2D key frames and 3D effects matched. — [Gizmodo](https://gizmodo.com/demon-slayer-infinity-castle-anime-ufotable-trilogy-akaza-tanjiro-2000703501)
- One article says dust and debris are keyed to land a few frames after contact. That source looks low quality and possibly AI-generated, so this is unverified. — [Fiction Horizon](https://fictionhorizon.com/25-anime-fights-with-perfect-animation-timing/)

**Atmospheric perspective and parallax**
- Distant objects read paler, less detailed and usually bluer. Contrast against the background drops with distance. — [Wikipedia, Aerial perspective](https://en.wikipedia.org/wiki/Aerial_perspective)
- The foreground has the most value contrast. Values get progressively compressed with distance while their relationships stay intact. Saturation drops and temperature cools with distance. Changes should step down gradually across the middle ground, not jump. Haze and fog strengthen the effect, and thin, high-altitude air weakens it. — [Draw Paint Academy](https://drawpaintacademy.com/atmospheric-perspective/); [LibreTexts, Atmospheric Perspective](https://human.libretexts.org/Courses/Coalinga_College/Drawing_Perspectives/05%3A_Atmospheric_Perspective); [Eclectic Light](https://eclecticlight.co/2015/04/23/making-space-4-aerial-perspective/)

**9:16 safe zone**
- TikTok publishes no official pixel margins. Community figures for 1080x1920 are roughly 108 px blocked at the top, 320 px at the bottom, 60 px on the left and 120 px on the right, leaving about a 900x1492 safe area. Another tool reports a 240 px top. — [Adaptly safe zones 2026](https://adaptlypost.com/en/blog/social-media-safe-zones-2026-complete-guide); [RightBlogger](https://rightblogger.com/blog/tiktok-safe-zone-template)
- Remotion ships TikTok and Reels interface overlay PNGs measured from iOS captures, for previewing the safe area. — [Remotion social safe zones](https://www.remotion.dev/elements/overlays/social-safe-zones/)

### Inferences
- **Arena kit, each built as a persistent place in the series world** (fits project rule 18):
  - City rooftop: water tanks, antennas and railings give scale cues.
  - Street: cars, poles and shop signs are breakable props.
  - Training ground: posts, logs and a dojo wall.
  - Wasteland: flat ground that shows craters, plus rock spires for parallax.
  - Futuristic lab: glass, screens and emissive strips that cast colored rim light.
  - Sky: a cloud layer at two or three depths.
  - Abstract "power space": a flat color field or gradient, radial or parallel speed lines, and a single accent color.
- **Show scale with known-size objects.** A door, a car or a person shows how big a crater or wave is. A crater should be visibly larger than the character, about 2 to 5 times body height for a big hit. In 9:16, use vertical structures (buildings, pillars, cliffs) because the frame is tall. Tilt-up and tilt-down camera moves reveal the height of the damage.
- **Destruction layers, from cheap to costly:**
  1. A cracked-ground decal (radial cracks from the impact point).
  2. A dust ring that expands and fades over about 10 to 20 frames at 30 fps.
  3. Cubic debris chunks on ballistic arcs with gravity, spinning, and landing and bouncing once.
  4. Smoke that lingers for 1 to 3 seconds.
  5. Building collapse as pre-fractured pieces.
  With flat cut-out characters, make the debris flat paper chunks too, so the style matches.
- **Impact frame at 30 fps:** 1 to 2 frames of inverted or two-tone color (black/white or black/accent), optionally with a 2 to 4 frame camera shake after it. Use it only on the 1 to 3 biggest hits per video, because overuse dulls it. Note: rapid flashing can trigger photosensitive viewers. Avoid more than 3 full-screen flashes per second, a common accessibility guideline (not sourced in this research).
- **Lighting and color script per fight:**
  - Pick one dominant time of day per fight: golden hour gives warm key light and long shadows, dusk gives a purple-orange sky, and night uses colored practical lights.
  - Give each fighter a rim light in their own signature color, so they separate from the background even when values are close.
  - At the climax, desaturate the background and keep saturation only on the fighters, their aura and one accent color (cf. the "only red remains" technique).
- **Atmospheric perspective in three.js:**
  - Use linear or exponential fog tinted toward the sky color.
  - Use 3 to 5 depth layers (foreground props, fighters, midground, far buildings, sky).
  - Keep full value range only in the fighter plane. Compress each farther layer's contrast and saturation further, roughly 15 to 25% per layer, as a starting point to tune.
- **Parallax:** foreground elements passing close to the camera at high speed sell speed and depth. With paper cut-outs, flat layers at different Z depths give natural parallax as the camera moves.
- **Destruction continuity:** store damage as world state (crater positions, broken walls, debris piles) keyed to a shot or time index. Every later shot reads that state, so damage never "heals" between cuts. This matches the project's `estado.parte` pattern, extended to state within a single fight.
- **Safe zone:** keep fighters and the clash point between about 10% and 62% of frame height (project rule 8). Craters and debris can spill into the bottom 30%, which sits behind the TikTok caption, because they are context and not information.

### Gaps
- No primary source gave numeric atmospheric-perspective falloff values, debris timing in frames or dust lifetimes. The values above are inferred starting points.
- The full articles behind the Dan Da Dan and Creative Bloq shape-language pieces could not be fetched (body truncated), so only snippets were used.
- No authoritative source covered how anime productions track destruction continuity. The continuity advice is inferred from general practice.

## Q2. Character design for action: silhouette, palette, hair, accessories, secondary motion, power-ups, damage

### Takeaway
An action character must read as a solid black shape at thumbnail size. Shape language (circle, square, triangle) carries personality. Rivals should differ in hue, value and silhouette. Hair and accessories are both identity markers and motion carriers. They follow the body with a progressive delay of about 2 to 4 frames per level at 24 fps, which is about 2 to 5 frames at 30 fps. Power-ups usually keep the silhouette and change color: hair, glowing eyes and an aura that tints the surroundings.

### Cited Findings
**Silhouette and shape language**
- Silhouette test: fill the character solid black. If it is not immediately identifiable, the design needs work. — [Fiveable, character silhouettes](https://fiveable.me/2d-animation/unit-13/creating-character-silhouettes-shapes/study-guide/1oo2tSb8S1byAuIV); [Walt Disney Family Museum silhouette PDF](https://www.waltdisney.org/sites/default/files/2020-05/T%26T_Silhouette-final2.pdf)
- One course exercise shrinks the black silhouette to about one inch and checks whether it is still identifiable, or has others describe the character from the silhouette alone. — [Skillshare, shape language class](https://www.skillshare.com/classes/design/Build-a-Fantasy-Character-with-Shape-Language/1847675962) (per search summary)
- Circles suggest friendliness and triangles suggest aggression or danger. Basic shapes come first, then the check that they match the traits. — [StudioBinder](https://www.studiobinder.com/blog/what-is-character-design/); [Binus](https://binus.ac.id/bandung/dkv/2025/11/04/designing-characters-with-personality-from-sketch-to-screen)
- Negative space, such as gaps between arm and body or cutouts in clothing, sharpens a silhouette. Costume should not override the basic silhouette. — [Adobe, character design](https://www.adobe.com/uk/products/firefly/discover/character-design.html); [Final Major Project research](https://sites.google.com/view/finalmajorprojectrowan/research/character-design)
- Lock the big shapes first while zoomed out, then refine. "Having detail everywhere is as good as having no detail at all." Excess detail on fast-moving characters becomes noise. Leave low-detail "resting spots" such as the arms and calves. — [80.lv, shape language and readability](https://80.lv/articles/character-design-shape-language-and-readability/)

**Hair**
- Build hair from layered basic shapes (triangles, leaf forms) rather than individual strands or very jagged clumps. — [Skillshare blog, anime character design](https://www.skillshare.com/en/blog/become-a-character-design-anime-artist-a-complete-guide/)
- A single stubborn lock or a long plait that swings when the character turns makes the figure recognizable even from behind. — [Adobe, anime character design](https://www.adobe.com/uk/products/firefly/discover/anime-character-design.html)
- Interviews with anime character designers:
  - One designer used near-white hair plus a single red ribbon so a character can be told apart by silhouette alone. — [EpicStream interview](https://epicstream.com/article/lycoris-recoil-character-designer-explains-chisato-and-takina-cuteness-interview)
  - Another described keeping hair thickness consistent in silhouette as a real difficulty. — [HackMD interview transcript](https://hackmd.io/@felza127/86interview3)

**Color and rivals**
- Complementary pairs (red/green, yellow/purple) give high contrast for rivals. Some rival pairs borrow each other's main color as an accent to tie them together. — [TV Tropes, Red-Green Contrast](https://tvtropes.org/pmwiki/pmwiki.php/Main/RedGreenContrast); [TV Tropes, Yellow-Purple Contrast](https://www.tvtropes.org/pmwiki/pmwiki.php/Main/YellowPurpleContrast); [TV Tropes, Secondary Color Nemesis](https://tvtropes.org/pmwiki/pmwiki.php/Main/SecondaryColorNemesis)
- A rival's palette can make the hero's color pop more, as with a gold/white opposite making a blue character's blue stand out. — [Fantasy Animation, Megamind](https://www.fantasy-animation.org/current-posts/the-bluest-of-them-all-exploring-the-visual-design-of-megamind)
- Test palettes against neutral backgrounds to confirm contrast. Complementary schemes read as high-tension, and analogous ones as calmer. — [Fiveable, color theory for characters](https://fiveable.me/2d-animation/unit-13/color-theory-palette-selection-characters/study-guide/jp4NelxIvqyToCzf)

**Secondary motion, follow-through, frame delays**
- Secondary action is voluntary (a head flick). Overlapping action is mostly involuntary (cape, hair). — [Medium, Frame by Frame](https://medium.com/frame-by-frame/anticipation-follow-through-overlapping-action-and-secondary-action-f80069aba725)
- Animate the primary motion first, with the torso as the central axis, then add trailing parts. Loose cloth flutters and settles gradually after the body stops. Hair continues after a landing and emphasizes its force. — [CG Wire](https://blog.cg-wire.com/follow-through-overlapping-action)
- Hair is animated root to tip with progressive delay, and loose clothing with a slight delay. These motions are driven by weight, wind and gravity. Overlap also appears in anticipation, not only in the settle. — [Fiveable, overlapping action](https://fiveable.me/2d-animation/unit-7/implementing-overlapping-action-complex-animations/study-guide/nWr8UAhVRkGwCVAp); [Wikipedia, Follow through and overlapping action](https://en.wikipedia.org/wiki/Follow_through_and_overlapping_action)
- Rule-of-thumb timing:
  - Offset each level of the hierarchy (root, primary, secondary, tertiary) by about 2 to 4 frames at 24 fps.
  - Head to hair tips takes 2 to 4 frames, depending on hair length.
  - At 60 fps, use about 1 to 2 frames per level, judging by perceived delay rather than absolute frames.
  — [skills.sh / playbooks animation-principles skill (search summary; page 404 on fetch)](https://www.skills.sh/dylantarre/animation-principles/follow-through-overlapping). Heuristic, not a standard.
- In a joint chain, the first joint's rotation curve lags the base by a couple of frames. Remaining joints are copies of that curve shifted further in time. — [Animation Mentor blog](https://www.animationmentor.com/?p=96605); Spine's Offset tool does the same for tails — [Esoteric Software, Spine Tips #2](https://eu.esotericsoftware.com/blog/Offsetting-Spine-Tips-2)

**Power-up forms**
- A common trope signals a higher power level with a full hair and clothing color change, glowing eyes or hair, or an aura, short of a full new costume. — [TV Tropes, Power-Up Full Color Change](https://tvtropes.org/pmwiki/pmwiki.php/Main/PowerUpFullColorChange); [TV Tropes, Power Dyes Your Hair](https://Tvtropes.org/pmwiki/pmwiki.php/Main/PowerDyesYourHair)
- Auras signal intensity, can escalate with power level, and can tint the world around the character. — [TV Tropes, Battle Aura](https://tvtropes.org/pmwiki/pmwiki.php/Main/BattleAura)
- Transformations range from full overhauls to minimal changes that put function first. A golden hair change was partly a production shortcut, since it saved inking time. — [TV Tropes, Super Mode](https://tvtropes.org/pmwiki/pmwiki.php/Main/Supermode); [Sportskeeda](https://sportskeeda.com/anime/anime-transformations-completely-changed-character-s-design-almost-nothing-all)

### Inferences
**Silhouette rules for 9:16 at phone size**
- In a vertical frame, the character is often 20 to 40% of frame height in wide fight shots, which is only a few hundred pixels.
- Run the black-fill test at a height of about 150 to 200 px, roughly a phone thumbnail.
- Each fighter needs 1 to 2 silhouette "hooks" that break the body outline: a hair spike or lock, a scarf tail, a coat flare or a large gauntlet.
- Keep the gap between arms and torso open in fight poses (negative space).
- Paper cut-outs have no volume shading, so the outline and flat color carry 100% of the read. Keep a dark outline or paper edge of about 2 to 4 px at 1080 width, so fighters separate from busy backgrounds.

**Rival contrast**
- Give the two fighters opposite hue families (warm vs. cool, or complementary).
- They should also differ clearly in value: one mostly light, one mostly dark. Check by desaturating the frame: they must still separate in grayscale. As a starting point, aim for a lightness difference of at least about 30 to 40 L* points (CIELAB) between their main body colors. This threshold is a rule of thumb, not sourced.
- Give them different shape language: round/square hero vs. angular villain, or the reverse to subvert expectations.
- Optionally borrow one accent from the rival.
- Keep each character's palette to about 3 main colors plus 1 accent, so it reads at small size.

**Hair in action (paper rig)**
- Split the hair into 3 to 5 large clumps, each a separate paper piece on a short bone chain of 2 to 3 segments.
- Each segment lags its parent by about 2 to 3 frames at 30 fps, which scales the cited 2 to 4 frames at 24 fps by 30/24.
- Settle: 1 to 2 overshoots, then rest, over about 8 to 15 frames after the body stops.
- During a power-up, add an upward "wind" force so the hair rises and floats.

**Accessory follow-through, approximate delays at 30 fps (starting points to tune)**

| Item | Behavior | Delay behind parent per segment | Settle after body stops |
|---|---|---|---|
| Earrings, pendants | Pendulums | 1 to 2 frames | 6 to 10 frames |
| Headband tails, ribbons | Light chains, 3 to 4 segments | 2 frames | Long tails flutter, overlapping in waves |
| Scarves, belt ends | Medium chains, 4 to 6 segments | 2 to 3 frames | 10 to 20 frames |
| Capes, long coat tails | Heavy | 3 to 5 frames | 15 to 30 frames, with slower overshoot |

- Gloves, gauntlets, visors, goggles and cybernetic parts are rigid. Give them no lag, only a 1-frame "jiggle" or a light glint on impacts.
- A spring-damper (stiffness/damping) per segment can drive these automatically, instead of hand-keyed offsets. Heavier means lower stiffness and more damping.

**Power-up recipe (keep the silhouette, change the light)**
- Hair color shifts to a bright, high-value or saturated hue, sometimes with an emissive look.
- Eyes glow: an iris in the aura color plus a small bloom.
- Aura: a flame-like outline 10 to 30% larger than the silhouette, looping at about 6 to 12 frames per cycle. The aura also tints the ground and background through a colored point light (cf. "tints the world").
- Marks: lines on the face and arms, appearing in 6 to 10 frames.
- Optional costume changes: a torn sleeve, a flared coat.
- Give the aura a color distinct from the rival's aura, so a clash reads as two colors meeting.
- Stage it as a build: anticipation crouch → 1 to 2 frame flash → new form held for about 1 second, so the change reads before the next action.

**Damage states, tasteful for a general audience**
- Use 3 to 4 states: clean → dust smudges → torn edges on sleeves and coat hem, with small scratch marks and a bandage → heavily worn but never graphic.
- No blood pools or gore. Use dirt, torn fabric edges, small band-aids and bruise tints at low opacity.
- Like the world damage, store damage as character state, so it persists across shots and is restored only if the story heals it.
- The paper cut-out style suits this: swap in a "torn" texture for a cloth piece or add a jagged paper edge.

### Gaps
- No primary source (book or studio document) found online gives frame-exact secondary-motion delays. The 2 to 4 frame figures are heuristic tutorials, and the 30 fps conversions and accessory table are inferences.
- No source gave a numeric color-contrast threshold for rival characters. The L* figure is a working rule.
- Designer interviews only mention silhouette in passing. No interviews were found that discuss spiky hair or quantitative readability testing.
- No authoritative source covered tasteful damage-state design for general audiences. The guidance is inferred.
