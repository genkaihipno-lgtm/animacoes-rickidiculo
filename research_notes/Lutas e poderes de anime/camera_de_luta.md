# Camera work for anime-style fight scenes (2D cut-out puppets in a three.js world, Remotion 30 fps, 1080x1920)

Note on evidence: published sources give very few exact numbers for anime camera work (FOV, frames per move). Where a number is sourced it is cited. Numbers in "Inferences" are working defaults derived from the cited material plus general practice. They are labeled as such, so the report writer can present them as starting points, not as industry standards.

## 1. Shot types and moves in anime fights (durations, lens/FOV)

### Takeaway
Anime fights rely on a small set of camera instructions written on the timesheet: FIX (no move), PAN/Follow (background slides while the character stays put), T.U./T.B. (push-in or pull-out, usually done as a 2D scale), plus shake on impact and very short cuts of "a handful of frames". Fast action is compressed toward frame center so the eye does not have to travel. Mixed angles (low, wide top-down, mid) inside one sequence give the sense of speed. No source gave standard FOV values per shot type.

### Cited Findings
- Production vocabulary: **FIX** is a cut with no camera work at all, where only the character moves. **Follow (フォロー)** means the camera tracks a moving character, so the character stays in place on screen while the background streams past. **PAN** strictly means horizontal movement, but in anime any parallel slide of the frame is labeled PAN. **ツケPAN (follow-pan)** pans to keep the subject in frame without the camera travelling. **T.U./T.B.** (track up / track back) push toward or pull away, and anime usually does not tell them apart from zoom: in cel work they are done by scaling the composite. **DTU/DTB** scale one element inside a cut for a lens-zoom-like 3D effect. — [Bilibili storyboard primer (Chinese)](https://www.bilibili.com/opus/1045145931767349267); [Scrapbox anime technique glossary (Japanese)](https://scrapbox.io/maxcaffydotwork/%F0%9F%91%A9%E2%80%8D%F0%9F%8E%A4Anime:_%E3%82%A2%E3%83%8B%E3%83%A1%E9%96%A2%E9%80%A3_%2F_%E3%83%86%E3%82%AF%E3%83%8B%E3%83%83%E3%82%AF); [Scrapbox anime terms memo](https://scrapbox.io/unuun/%E3%82%A2%E3%83%8B%E3%83%A1%E7%94%A8%E8%AA%9Ememo(%E3%82%A2%E3%83%AB%E3%83%95%E3%82%A1%E3%83%99%E3%83%83%E3%83%88)) (fan glossaries, informal)
- The timesheet (X-sheet) records how many frames each drawing is shown. It is where camera moves and holds are written. — same glossary sources
- Demon Slayer (Ufotable) shot analysis: action is "compressed at the center of the frame so that the eye doesn't have to move too much", and this is planned at storyboard stage. The analyzed shot runs ~8 s with 5 attacks, which is about 1 attack every 1.6 s (~48 frames at 30 fps). — [jbsiraudin, Demon Slayer visual grammar](https://jbsiraudin.github.io/blog/demon-slayer-visual-grammar)
- On each impact the "camera is bumped in the direction of the strike", which adds artificial motion blur to impact frames. — [jbsiraudin](https://jbsiraudin.github.io/blog/demon-slayer-visual-grammar)
- Yutaka Nakamura (Bones) cut-by-cut, My Hero Academia #68: the background animation "flows into the camera" during a dash over a freeway, and a ramp rises and passes over the top of the frame. The camera tracks a flyer with buildings rushing past. Cuts 3-6 each last "a handful of frames". Between cuts the camera tilts up from debris at ground level to a smeared close-up, then pulls out and up to reveal the clash. Water streaks follow the direction of force. Impact frames are placed wherever they fit. — [Artist Unknown, cut-by-cut analysis](https://artistunknown.info/?p=612)
- Same analysis, a critique: one flying cut lacks a sense of scale because foreground reference points are weak and buildings and sky share a palette. — [Artist Unknown](https://artistunknown.info/?p=612)
- Nakamura's signature traits are described as camera-shaking blurs, bending and stretching high-speed objects, and a mix of low angles, wide top-down and mid shots in one scene for a sense of speed. He is also credited with popularizing impact frames in fight choreography. — [Wikipedia, Yutaka Nakamura](https://en.wikipedia.org/wiki/Yutaka_Nakamura); [World Tree blog](https://world-tree-concept-marlow.squarespace.com/blog/yutaka-nakamura-keeps-it-moving)
- Animation scholarship (Lamarre, *The Anime Machine*) frames anime action around compositing of layers and an emphasis on movement into depth ("hyper-cinematism"), not only character animation. — [Animétudes, "On animetism"](https://animetudes.com/2020/04/08/on-animetism-or-the-importance-of-sakuga-to-theory/)
- For a long time anime was limited to camera moves that could be drawn by hand, so the few camera moves stand out more. — [Anime News Network Answerman](https://www.animenewsnetwork.com/answerman/2018-01-31/.127150)
- Live-action fight staging uses wider lenses for establishing shots and tight insert shots for hits. — [ShotDeck community](https://community.shotdeck.com/?p=5520)

### Inferences
Working defaults for code at 30 fps, derived from the material above. No sources give these exact values.
- **Wide establishing:** 45-75 frames (1.5-2.5 s). FOV 50-60° (three.js vertical FOV). Both fighters, ground and the "where" (rule 11 of the project) visible. A slow T.B. or slow lateral drift of 2-5% of the frame across the shot.
- **Eye close-up / stare-down:** 20-40 frames. Narrow FOV 20-30° placed farther back (flattens the face, anime look). Optionally a 5-10% slow push.
- **Low-angle power shot:** camera 0.3-0.6 m off the ground, pitched up 15-30°, FOV 35-50°. Hold 30-45 frames. Use it for transformations and "power-up" beats.
- **Dutch angle:** roll 8-20°. Use it for unease or a hit landing. Ease in over 6-10 frames, or cut straight to it.
- **Whip pan:** 4-8 frames of yaw at 600-1200°/s, with heavy motion blur and speed lines. Cut mid-blur to the new shot (a hidden cut).
- **Crash zoom / punch-in:** FOV change of 30-50% (e.g. 50°→25°) or a dolly push over 3-6 frames, ease-out (expo/back). Hold 6-12 frames.
- **Dash tracking (Follow):** keep the character locked at about 40-50% of frame width and slide the background/world. Add speed lines parallel to motion. 15-30 frames.
- **Orbit (360 or partial):** 90-180° over 30-60 frames for a clash or a "hero reveal". A full 360° in 60-90 frames. Orbit around the midpoint of the two fighters. With billboards, keep the orbit under ~60° from the puppets' facing direction, or swap to drawn side/back views (see section 2).
- **POV / over-the-shoulder:** 15-30 frames. The OTS puppet is blurred or darkened and fills 20-30% of the frame side.
- **Impact cut rhythm:** consistent with the "handful of frames" cuts, impact inserts of 3-8 frames, alternating with 12-24 frame readable shots so a child audience can follow.

### Gaps
- No primary source (storyboard or timesheet) with lens mm or FOV values for anime fight cuts. Anime 2D camera is mostly scale and pan, so "lens" is often meaningless there. The FOV defaults above come from 3D practice, not from anime sources.
- No source gave frame counts for whip pans or crash zooms in anime. The values are inferred.

## 2. Combining 2D characters with a 3D camera (Arc System Works, Ufotable, Spider-Verse, multiplane), with the camera on ones and characters on twos

### Takeaway
The proven recipe is limited (stepped) character animation, a camera that moves smoothly, and shake at a higher frame rate than the characters. Arc System Works keeps keyframe-only "limited" animation inside a free 3D camera, and cheats perspective per cut (background scaled separately from the character). Spider-Verse showed that twos must be posed for the camera, and that secondary simulations stay on ones. Multiplane parallax (layers moving at different speeds) is the traditional basis.

### Cited Findings
- Guilty Gear Xrd (GDC 2015, "GuiltyGearXrd's Art Style: The X Factor Between 2D and 3D", Junya C. Motomura): a 2D fighting game rebuilt in full 3D while keeping the 2D look. Animation was kept to keyframes only, like hand-drawn limited animation, instead of smooth interpolation. — [GDC Vault](https://gdcvault.com/play/1022031/GuiltyGearXrd-s-Art-Style-The); [Arc System Works](https://www.arcsystemworks.com/?p=812); [Game Watch (Japanese)](https://game.watch.impress.co.jp/docs/news/20150307_691725.html)
- Xrd: the 3D setup frees the camera. During special attacks and finishes it moves through 3D space to show the action from more dramatic angles. Characters have their own light sources so faces stay readable. — [Game Watch](https://game.watch.impress.co.jp/docs/news/20150307_691725.html); [Engadget](https://www.engadget.com/2014-06-11-why-guilty-gear-xrd-sign-ditches-pixels-for-polygons.html)
- Xrd's supers shift the camera to a low three-quarter angle, and the camera changes position dramatically during launchers and supers. — [Kill Screen](https://killscreen.com/good-lord-guilty-gear-xrd-pretty-and-impenetrable); [Fighters Generation](https://fightersgeneration.com/games/ggxrd-sign.html)
- Xrd -REVELATOR-: a single per-character camera FOV sometimes framed too little background or not the intended composition. The team placed bones in a box-shaped background model and stretched or shrank the background per cut, so the character and background effectively use different perspective in the same frame. — [CGWorld (Japanese), REVELATOR feature](https://cgworld.jp/feature/201607-cgw215t2-guilty-4.html) (summarized from search excerpt; full page body could not be retrieved)
- Xrd's PC build exposes the camera as FOV plus XYZ position and rotation parameters (community cheat table). — [Dustloop forums](https://www.forums.dustloop.com/forums/topic/12826-ggxrds-pc-ver-camera-controls-cheat-engine/)
- Demon Slayer: character action is ~12 fps (mostly on twos), with exceptions on ones (a body rotation of 4 drawings in 4 frames with drawn blur, and slow-motion parts). Camera shake runs at 24 fps, which smooths the 12 fps action. Smooth camera moves frame 2D characters in 3D environments. — [jbsiraudin](https://jbsiraudin.github.io/blog/demon-slayer-visual-grammar)
- Spider-Verse: Miles is animated on twos and Peter on ones, as a character choice. When you pose on every second frame "you can tell". Hair and cloth had to simulate on ones or they jump. Whether a character is on twos was decided together with "how that would solve for the camera", and the team worked to make twos work with complex photographic camera moves. — [CG Spectrum](https://www.cgspectrum.com/blog/spider-man-into-the-spider-verse-how-they-got-that-mind-blowing-look); [Creative Bloq](https://creativebloq.com/features/how-into-the-spider-verse-got-its-mind-blowing-look); [Cartoon Brew](https://www.cartoonbrew.com/?p=167321)
- "On twos" isn't strictly every other frame. It is a fluid scale around 12 drawings per second. — [Marila Jane, Spider-Verse techniques](https://marilajane.substack.com/p/into-the-spider-verse-animation-techniques)
- A Blender recreation of the Spider-Verse camera mixes frame rates between camera and character. — [BlenderNation](https://www.blendernation.com/2019/08/17/blender-breakdown-recreating-into-the-spiderverses-camera/)
- Parallax: artwork is split into layers that move at different speeds during a pan to create depth. Long pan backgrounds were painted as seamless strips. Anime images are built from layers composited together. — [BINUS DKV](https://binus.ac.id/bandung/dkv/?p=973); [Cartoon Research](https://cartoonresearch.com/?p=57731); [Project MUSE, Mobile Worldviews](https://muse.jhu.edu/article/488600)
- Disney/Princeton "Multiperspective Panoramas for Cel Animation": a single painted background can serve a 3D camera move by baking multiple perspectives into one panorama. — [Disney Animation publication](https://disneyanimation.com/publications/multiperspective-panoramas-for-cel-animation/); [Wood et al. 1997](https://cs.brown.edu/~jhughes/papers/Wood-MPF-1997/main.htm)

### Inferences
- In Remotion at 30 fps: compute puppet poses with `poseFrame = Math.floor(frame / 2) * 2` (twos; use 3 for "on threes" holds in calm beats). Evaluate the camera at the real `frame` (on ones). Evaluate shake on ones too. That matches the Demon Slayer split (characters 12, camera 24) scaled to 30 fps (15/30).
- Switch puppets to ones for the fastest 4-8 frames of a strike or spin (as Ufotable does) and for slow-motion.
- Secondary elements (capes, hair, particles, dust, auras) run on ones (Spider-Verse rule).
- Billboarded cut-outs break if the camera orbits too far. Use Xrd-style cheats: per-shot puppet scale, swapping to pre-drawn 3/4 or side views at angle thresholds (e.g. every 45°), and scaling or stretching the background separately per cut instead of chasing true perspective.
- Parallax depth in three.js: place at least 3-4 depth layers (foreground debris, fighters, mid buildings, sky). In a lateral Follow, foreground should move about 1.5-3x faster than the fighters and the sky barely at all. This also fixes the "no scale reference" problem noted in the Nakamura critique.

### Gaps
- The full text of the Xrd talk and handout could not be fetched (the ggxrd.com PDF refused the connection), so exact FOV values or how many frames each key pose is held in Xrd are not confirmed.
- No source stated directly how Spider-Verse handled the camera relative to characters on twos, beyond "solving for the camera".

## 3. Screen direction and the 180-degree rule in fights

### Takeaway
No anime-specific source on the 180° rule was found. The cited material supports keeping action readable (center-compressed framing, direction-of-force cues such as camera bumps toward the strike and streaks in the force direction). Breaks are best done visibly (orbit or a cut through the axis on an impact).

### Cited Findings
- The camera bump goes in the direction of the strike, and water streaks follow the direction of force. Both reinforce screen direction on impact. — [jbsiraudin](https://jbsiraudin.github.io/blog/demon-slayer-visual-grammar); [Artist Unknown](https://artistunknown.info/?p=612)
- Foreground and background separation (a bridge splitting the frame) keeps two areas of action readable in one cut. — [Artist Unknown](https://artistunknown.info/?p=612)

### Inferences
These are standard film grammar, not sourced here.
- Fix the axis line between the two fighters. Hero attacks left→right (or the "home" direction) and the rival right→left. All cuts stay on one side.
- Legal ways to cross the axis: (a) a visible orbit move across the line, (b) a cut to a neutral shot exactly on the axis (head-on POV or top-down), (c) a fighter physically crossing the frame in-shot.
- Deliberate breaks: when the balance of power flips (the underdog now attacks in the "hero" direction), or a disorienting hit (combine with dutch angle and shake).
- In a vertical frame, the main axis can be vertical (up = stronger or airborne, down = falling or losing). Keep it consistent.

### Gaps
- No source specific to anime or fight games on the 180° rule was retrieved in this pass.

## 4. Flying and aerial combat camera

### Takeaway
Sources show the anime pattern: a camera tracking a flyer with the world rushing past, tilt-ups from ground to sky to reveal the clash, and a warning that aerial cuts lose scale without foreground references.

### Cited Findings
- The camera tracks a figure flying through the sky with buildings rushing past at high speed. Between cuts the camera tilts up from ground debris to a close-up, then pulls out and up to reveal a mid-air clash. — [Artist Unknown](https://artistunknown.info/?p=612)
- An aerial cut lacks scale when foreground reference points are weak and structures and sky share a palette. — [Artist Unknown](https://artistunknown.info/?p=612)

### Inferences
- Follow a flyer by keeping them at a fixed screen point (e.g. 45% height) and moving the world. Lead space goes in the direction of flight (the flyer sits in the back third).
- Bank: roll the camera 10-25° into turns, lagging the flyer by 4-8 frames (spring or critically damped follow) so it reads as momentum.
- High-speed chase: alternate side tracking (parallax buildings) and behind-the-shoulder chase (radial speed lines toward a vanishing point). Insert clouds, birds or debris passing very close to the lens for scale.
- Portrait framing suits vertical flight (takeoffs, dives, falling). Use vertical tilts and cranes rather than horizontal pans.

### Gaps
- No primary source on aerial anime camera numbers (roll angles, lag) was found.

## 5. Framing for vertical 9:16 (fighters, reveals, safe areas)

### Takeaway
There is no official TikTok safe zone. Third-party figures vary widely: bottom 320-660 px, right 120-140 px, top 108-240 px, left ~60 px. The project's own rule (text between 10% and 62% height, i.e. 192-1190 px of 1920) is more conservative than most and fits. Central compression of action (as Ufotable does) suits the narrow frame.

### Cited Findings
- Safe-zone margins for 1080x1920 vary by source. One gives 108 px top, 320 px bottom, 60 px left, 120 px right. Another 480 px bottom. Another 660 px bottom. Right column 120-140 px (like/comment/share). Top 108-240 px. A one-line caption takes ~80 px, multi-line with hashtags 250+ px. TikTok does not publish a fixed zone. — [Zeely](https://zeely.ai/blog/tiktok-safe-zones/); [Kapwing](https://www.kapwing.com/video-editor/tiktok/safe-zone); [Reap](https://reap.video/blog/short-form-video-safe-zones); [Adaptly 2026 guide](https://adaptlypost.com/blog/social-media-safe-zones-2026-complete-guide)
- Remotion ships a "social safe zones" overlay element for previewing UI coverage. — [Remotion](https://www.remotion.dev/elements/overlays/social-safe-zones/)
- Keeping action at frame center reduces eye travel in fast sequences. — [jbsiraudin](https://jbsiraudin.github.io/blog/demon-slayer-visual-grammar)

### Inferences
- Fighters: stack them vertically or diagonally (one higher or nearer, one lower or farther) instead of side by side. Side-by-side at 1080 px wide forces a wide shot where the puppets are small.
- Key action band: roughly 20-60% height (384-1150 px). Faces in close-ups at 25-45%. Nothing important in the right 140 px or the bottom 30%.
- Big attack reveal: start tight on the charge (hands or eyes), then do a T.B. or crane up over 20-40 frames so the attack's full height fills the frame. Vertical is good for tall beams, pillars and falls. For horizontal beams, rotate the composition into a diagonal.
- Subtitles never over the demonstration (project rule 9): when the hit lands in the 20-45% band, move the subtitle to around 50-62% for that beat, or the reverse.

### Gaps
- No source specific to action and fight framing in 9:16 (beyond generic safe-zone guides) was found.

## 6. Camera shake (trauma and decay), punch-in, slow-motion ramps, freeze frames, and impact frames

### Takeaway
The standard code model is Eiserloh's (GDC 2016). Each hit adds to a trauma value in 0-1. Trauma decays linearly. The shake amount is trauma² (or ³). The shake drives smooth noise on rotation and position up to max angle and offset. For freeze (hitstop), fighting games use roughly 7-16 frames at 60 fps depending on hit strength. In anime, the shake on impact is directional (toward the strike) and runs on ones while characters run on twos.

### Cited Findings
- Squirrel Eiserloh, "Math for Game Programmers: Juicing Your Cameras With Math" (GDC 2016) covers framing, smoothed motion, camera shake and split-screen. — [GDC Vault](https://gdcvault.com/play/1023146/Math-for-Game-Programmers-Juicing); [Game Developer](https://gamedeveloper.com/programming/video-sprucing-up-cameras-with-math)
- Trauma model: hits add to trauma (0-1), trauma decays every frame, shake = trauma² (exponent 2-3) mapped through smooth noise (Perlin/OpenSimplex) to offsets and rotation scaled by maxOffset and maxAngle. Squaring keeps light hits subtle and heavy hits dramatic. — [KidsCanCode Godot recipe](https://kidscancode.org/godot_recipes/3.x/2d/screen_shake/); [drhayes gist](https://gist.github.com/drhayes/b4877057c0e289871625d08e31c3a13e); [Bevy 2D screen shake example](https://bevy.org/examples/camera/2d-screen-shake/); [WikiDocs (Korean)](https://wikidocs.net/461506)
- Bevy's official example uses trauma in 0-1, per-second decay, max angle and max translation caps, exponent 2.0 and noise for smoothness. Exact constants could not be fetched (source page returned 410). — [Bevy](https://bevy.org/examples/camera/2d-screen-shake/)
- A three.js implementation inspired by the same GDC talk exists. — [three.js forum](https://discourse.threejs.org/t/camera-shake-or-much-damage-such-wow/8963)
- Rotation noise combined with position noise is the most convincing combination (Cinemachine docs). — [Unity Cinemachine noise profiles](https://docs.unity3d.com/Packages/com.unity.cinemachine@3.0/manual/CinemachineNoiseProfiles.html)
- Hitstop (freeze on hit, at 60 fps): one forum summary says light ~9, medium ~11, heavy ~13 frames in most games, and SF2 used ~14 for all. Capcom's own example gives 8/12/16 F. KOF XIII gives 7 (light) and 11 (heavy). Defenders often get extra frames on counter-hit. A general game-design article gives lower action-game ranges (2-4 light, 5-8 medium). — [Capcom SF Seminar](https://game.capcom.com/cfn/sfv/column/131545?lang=en); [SRK wiki KOF XIII](https://srk.shib.live/w/The_King_of_Fighters_XIII/Character_States/Hitstun_Blockstun_state); [Dustloop glossary](https://www.dustloop.com/w/Template:FrameDataGlossary-BBTag); [SSB wiki Hitlag](https://www.ssbwiki.com/Hitlag)
- Anime: the camera is bumped toward the strike on impact, shake runs at 24 fps against 12 fps characters, and slow-motion parts are animated on ones. — [jbsiraudin](https://jbsiraudin.github.io/blog/demon-slayer-visual-grammar)

### Inferences
Working defaults for Remotion at 30 fps. Halve the 60 fps hitstop numbers.
- **Trauma:** add 0.2 (light), 0.4 (medium), 0.7-1.0 (finisher), clamped to 1. Decay 1.5-2.5 per second (≈0.05-0.08 per frame), so a full hit fades in ~0.4-0.7 s (12-20 frames). shake = trauma².
- **Maxima at 1080 px wide:** translation 20-40 px (or the 3D equivalent, ~1-3% of frame), roll 3-6°. Noise frequency 15-25 Hz. Use seeded noise (Remotion `random(seed)` or simplex keyed on `frame`) so renders are deterministic.
- **Directional bump:** first 2-3 frames are a push of 15-30 px along the strike vector, then a spring back. Noise shake sits on top.
- **Hitstop / freeze:** 3-4 frames (light), 5-6 (medium), 7-8 (heavy), at 30 fps. Freeze the puppets but keep the camera alive (small punch-in plus shake), which is the "camera on ones" principle.
- **Impact frames:** 1-3 frames of inverted/high-contrast or black-and-white flat silhouette, placed on the first hitstop frame(s). Then the punch-in.
- **Punch-in on hit:** FOV −10 to −20% (or scale 1.05-1.15) over 2-3 frames ease-out, hold through hitstop, ease back over 8-15 frames.
- **Slow-motion ramp:** ramp time-scale 1→0.2-0.3 over 4-6 frames before contact, hold 15-30 frames of output, ramp back to 1 over 6-10 frames (or snap back on the hit). Switch puppets to ones during the slow part (as Ufotable does).
- **Freeze-frame for a big finisher:** 15-30 frames with a slow 2-5% push, plus a color flash. Use it at most once per scene.
- **Order on one hit (example, 30 fps):** frame 0 contact + impact frame (1-2 f) → hitstop 4-6 f with punch-in and directional bump → release with trauma shake decaying ~15 f → camera eases back ~10 f.
- Reduce shake while subtitles are on screen, or apply shake only to the 3D scene layer and not to the subtitle overlay, so text stays readable (rules 8 and 9).

### Gaps
- Eiserloh's exact recommended values (decay rate, maxima) were not retrieved from the talk itself. Only secondary implementations were available.
- No source gave anime-specific impact frame counts or slow-motion ramp curves.
