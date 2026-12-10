# Fight choreography and frame-level timing in anime and 2D action animation (for keyframed paper cut-out puppets at 30 fps)

Conversion note used throughout: fighting-game frame data is at 60 fps, so divide by 2 for 30 fps. Anime is drawn against a 24 fps timesheet; 1 frame at 24 fps ≈ 1.25 frames at 30 fps (24 fps "on twos" = 12 drawings/s ≈ a new pose every 2.5 frames at 30 fps; in practice alternate holds of 2 and 3 frames).

## 1. How a fight scene is structured (beat, exchange, escalation, finisher) and how choreography is planned

### Takeaway
Sources agree that readability comes from planning (storyboard/choreography before animation), consistent screen direction, and contrast (calm vs. explosive moments). I found little technique-level writing on anime fight structure itself; most of the "beat/exchange/escalation" scaffolding below is inference drawn from game-attack anatomy and film editing rules.

### Cited Findings
- Detailed choreography needs advance planning that tight TV schedules often do not allow; a film like Sword of the Stranger is cited as a standout for clarity. — [AnimeNation, Ask John](https://animenation.net/blog/?p=27929)
- Ufotable's fights are credited to storyboarding that positions all pieces precisely plus "smart action choreography", which keeps fights readable despite heavy narration. — [Sakugabooru blog, Kimetsu no Yaiba](https://blog.sakugabooru.com/2019/08/15/kimetsu-no-yaiba-the-power-of-ufotables-harmony/)
- Counter-example: a reviewer says about 90% of one fast fight sequence was "almost impossible to track", showing that speed without choreography loses the viewer. — [MyAnimeList stack](https://myanimelist.net/stacks/77623)
- A fight scene is about character, story pressure and cinematic clarity; bold, readable action beats beat intricate choreography. — [Final Draft blog](https://www.finaldraft.com/blog/how-to-write-a-fight-scene-in-a-screenplay)
- An enemy attack in Dark Souls 3 is broken into five phases: Opening Pose, Attack Signal, Attack (active), End Pose, Return. The opening pose silhouette must hint at the incoming attack and convey its weight; the weapon arc during the signal tells the viewer to prepare. — [Game Developer, Anatomy of an Enemy Attack in Dark Souls 3](https://www.gamedeveloper.com/game-platforms/anatomy-of-an-enemy-attack-in-dark-souls-3)
- Many players memorize attack rhythm through sound, so audio is a key readability channel. — [same](https://www.gamedeveloper.com/game-platforms/anatomy-of-an-enemy-attack-in-dark-souls-3)
- Contrast is the main timing principle: dynamic moments get more drawings, calm moments get fewer; evenly spaced motion should be avoided because varied timing creates rhythm. — [Clip Studio, Naoki Yoshibe interview](https://tips.clip-studio.com/en-us/articles/1293)
- If a character winds up and pauses before the strike, events become clearer to the audience. — [Toon Boom Learn, anticipation](https://learn.toonboom.com/modules/animation-principles/topic/anticipation-principle?c=20)

### Inferences
- Practical hierarchy for code: **beat** = one action + reaction (≈ 0.5–1 s); **exchange** = 2–4 beats with alternating initiative (≈ 2–4 s), ending on a hold or a separation (both fighters jump apart, 8–15 frame hold at 30 fps); **escalation** = each exchange faster, closer, bigger effects, longer hitstop on the last hit; **finisher** = longest anticipation in the fight + longest hitstop + impact frame + slow-motion/hold, followed by a quiet hold (1–2 s) before the next story beat.
- Give each fighter a "style" by fixed timing parameters: e.g. a fast fighter with short anticipation (2–3 f), many light hits, quick recovery; a heavy fighter with long anticipation (8–12 f), few hits, long follow-through holds and bigger knockback. Keep the difference consistent across all scenes.
- Action-reaction: the reaction must start exactly on the contact frame (after hitstop), never before (see the "head should not turn before the punch lands" finding in section 2).
- Pauses: after every 2–3 exchanges, a breath (fighters circling, guard up, 15–30 frames) resets the viewer before the next burst; this is the "stillness vs. sudden change" contrast.

### Gaps
- No primary source (book or Japanese animator interview) was found that lays out the beat/exchange/escalation/finisher structure with numbers; the structure above is inference.
- Sakugabooru blog has no article located (in this pass) dedicated to fight choreography technique.

## 2. Key poses and frame counts for strikes, guards, blocks, dodges, grabs and throws

### Takeaway
All sources split a strike into anticipation → active/contact → follow-through → recovery. Light hits: tiny anticipation, 1–3 active frames, short recovery. Heavy hits: long anticipation, a held follow-through, slow recovery. Exact per-move numbers from published fighting-game tables could not be fetched (sites blocked), so the per-move table below is mostly inference anchored on the cited values.

### Cited Findings
- Whiffed jab (fighting game, 60 fps): about 3 frames startup, 1–2 active, ≈4 frames per repetition; connected jab: 3 startup + ≈10 frames freeze. — [Sonic Hurricane, Impact Freeze](https://sonichurricane.com/?p=1043)
- Modern Street Fighter measures Startup including the first active frame; total = Startup + Active + Recovery − 1. Light moves have few startup and active frames; heavy attacks take more. — [gHacks, SF6 frame data explained](https://www.ghacks.net/2023/06/07/street-fighter-6-frame-data-system/)
- Dark Souls 3: hitbox active for only 2–4 frames; Attack Signal + Attack need at least 340 ms; End Pose used as bait at least 240 ms; End Pose followed by Return at least 170 ms; Return is the longest phase. — [Game Developer](https://www.gamedeveloper.com/game-platforms/anatomy-of-an-enemy-attack-in-dark-souls-3)
- Example at 30 fps: anticipation of a punch on frame 15, hit on frame 21 (6 frames from anticipation key to contact). For very violent actions, a strong anticipation and the hit lasting only 2–3 frames. — [Lynda course results, via search](https://www.lynda.com/3D-Animation-tutorials/Breakdowns-intermediate/677100/706955-4.html) (snippet only; not verified on page)
- Common weak-punch mistake: head and fist keyed on the same frames; the head should not turn until the punch has actually landed. — [search summary, Animation Mentor / anticipation articles](https://animationmentor.com/blog/anticipation-the-12-basic-principles-of-animation/) (secondhand)
- Pixel-art melee guidance: boxing stance with fists by the face, hips between feet, knees slightly bent; jab = motion mostly in punching arm, hips slightly open; cross adds a step lunge, head up, back straight; elongate the arm slightly at maximum extension; hold the follow-through slightly longer to suggest weight; after recovery shift stance by 1 px for 1 frame to show overshoot; heavy weapons need slower anticipation and slower recovery; too much anticipation feels like input lag. — [Slynyrd Pixelblog 9, Melee Attacks](https://www.slynyrd.com/blog/2018/9/8/pixelblog-9-melee-attacks)
- An unvetted example game attack: 25 frames total, anticipation 1–4, hit 6–8, recovery 13–25. — [Google Doc example](https://docs.google.com/document/d/1i2zTU-0btjdDaTJMucGcmAPAEwuJm_siPdPVMY1zgGY/export?format=pdf) (unknown author; illustrative)
- Fewer anticipation frames = explosive; more = looming inevitability. — [search summary, cg-wire anticipation](https://blog.cg-wire.com/anticipation-principle)
- Reaction-time math: ~0.25 s ≈ 8 frames at 30 fps; a block taking effect 10 frames after input needs ≥18 frames of anticipation for the viewer/player to react. — [search summary of game-animation sources](https://www.gamedeveloper.com/production/the-12-principles-of-animation-in-video-games) (attribution uncertain)

### Inferences (proposed 30 fps timing table for puppets; derived, not sourced)
Format: anticipation / contact (active) / follow-through hold / recovery, in frames at 30 fps.
- Jab (light punch): 2–3 / 1–2 / 2 / 4–6. Key poses: guard → shoulder slightly back → arm fully extended (stretch arm +5–10%) → back to guard.
- Cross / heavy punch: 5–8 / 2 / 3–4 / 8–10. Hip and shoulder rotate before the arm (lead with the hip, 1–2 frames ahead); rear foot pivots; body leans 10–15° forward.
- Uppercut: 6–8 (crouch, knees bent, fist low behind hip) / 2 / 4–6 (arm vertical, body stretched upward, possibly feet leave ground) / 8–12.
- Elbow: 3–4 / 1–2 / 2–3 / 5–6 (short range; body rotation does the work).
- Knee: 3–5 (grab or pull opponent down) / 2 / 3 / 6–8.
- Front/side kick: 4–6 (chamber knee up) / 2 / 3 / 8–10 (re-chamber then plant foot).
- Roundhouse / spinning kick: 6–10 (torso coils opposite direction) / 2–3 / 4 / 10–12; a 1-frame smear on the leg arc.
- Sweep: 4–6 (drop low) / 2–3 along the ground / 3 / 10–12 (rise back up).
- Flying kick: 8–12 run-up/crouch, 6–10 airborne travel with leg extended (hold the pose, move the whole puppet), 2 contact, land 6–8.
- Dash punch: 3–4 crouch, 3–6 dash (cover the gap in few frames, with speed lines/afterimages), 2 contact, 3–4 overshoot slide, 6–8 recovery.
- Guard: static pose, forearms in front of face/torso; held as long as needed.
- Block: on contact, 1–3 hitstop frames (shorter than on hit), then pushback slide 4–8 frames, small knee bend; recovery 4–6.
- Parry: deflect pose 2–3 frames earlier than the strike's contact, the attacker's arm is pushed off-line, attacker staggers 8–12 frames (opening for counter).
- Sidestep: 2 frames anticipation, 3–4 frames move, 2 settle. Duck: 2–3 frames down, hold while the strike whiffs over the head, 4 up. Backflip: 4–6 crouch, 10–14 airborne rotation (rotate around the hip pivot), 4–6 landing squash.
- Grab: 3–5 reach, 2 contact (hands close), then throw: 6–10 lift/rotate, 2–4 release, opponent airborne, ground impact (see section 5).

### Gaps
- Exact published SF6/GGST startup/active/recovery per move could not be retrieved (Dustloop and SuperCombo returned 403/anti-bot pages).
- The Animator's Survival Kit's own punch/hit frame counts were not accessible; a secondhand claim that "anything under 4 frames doesn't read" is unverified.

## 3. Timing on ones, twos and threes; holds; limited animation; ease vs snap

### Takeaway
TV anime averages threes (≈8 drawings/s at 24 fps) but switches to twos or ones for fast action, and relies on contrast between holds and sudden changes. Timing is an average, not a fixed rule.

### Cited Findings
- TV shows are often "shot on threes": each cel held for three frames; it is more an average than a constant rule; high-action scenes may need twos or ones to convey motion. — [Anime News Network lexicon](https://AnimeNewsNetwork.com/encyclopedia/lexicon.php?id=61)
- "Koma" (コマ) = frame; 3-koma shooting ≈ 8 drawings per second. — [WikiDocs (Korean), search snippet](https://wikidocs.net/461487) (page itself blocked; snippet only)
- Animator Naoki Yoshibe: started a passing shot on fours (6 drawings/s), inserted frames to reach twos (12/s), and animated on ones when the character passed the camera to sell speed; in a 24 fps drop example, the first drawings were on sixes (held 4 frames each — as stated in the source), then twos after impact, ones on the bounce, back to twos where the silhouette changes little, and a final hold. — [Clip Studio Tips, Naoki Yoshibe interview](https://tips.clip-studio.com/en-us/articles/1293)
- Motion far away reads slow and motion passing the camera reads fast even at the same real speed; holds and skipped frames recreate this. — [same](https://tips.clip-studio.com/en-us/articles/1293)
- Limited animation is a deliberate style, not merely a budget shortcut. — [Animation Obsessive, "Don't call it limited animation"](https://animationobsessive.substack.com/p/dont-call-it-limited-animation)
- Bending physics in attack motions can make an attack feel instant and snappy. — [Game Developer](https://www.gamedeveloper.com/game-platforms/anatomy-of-an-enemy-attack-in-dark-souls-3)

### Inferences
- For Remotion puppets: interpolate continuously but **quantize pose updates** ("stepped" timing) to mimic anime: `poseFrame = Math.floor(frame / step) * step` with step = 1 (ones, fastest action, camera pass), 2 (twos, normal fighting), 3 (threes, idle/talking/guard). Camera moves and effects may stay on ones while the puppet is on twos — a typical anime look.
- Snap vs ease: anticipation eases in (slow into the wind-up extreme), then the strike is near-linear or ease-out with very few in-betweens (0–1 breakdown between wind-up and contact), then a slow ease-out into follow-through. Never ease into the contact frame.
- Holds: hold the anticipation extreme 2–4 frames before a heavy strike (the "wind-up pause"), and hold the follow-through 3–6 frames for weight. A complete freeze of more than ~1 s on a puppet looks dead: keep a 1–2 px "moving hold" (breathing, hair/cloth flutter) unless it is a deliberate dramatic still.

### Gaps
- No source gave a frame-precise ratio of ones/twos/threes inside a typical TV fight cut.

## 4. Smears, multiples, speed lines, impact frames, hit-stop, freeze frames, screen shake, cut-on-impact

### Takeaway
Smears: 1–2 frames, few and fast. Impact frames: single or very few high-contrast, usually monochrome frames at the contact moment. Hitstop: in fighting games light/medium/heavy ≈ 8–9 / 11–12 / 13–16 frames at 60 fps (≈ 4–5 / 6 / 7–8 frames at 30 fps), applied to both fighters for melee. Screen shake ≈ 0.15 s, scaled by hit strength.

### Cited Findings
- Smear frames distort the subject over 1–2 frames between key poses; multiples combine several positions into one frame; counts are stylistic. — [Wikipedia, Smear frame](https://en.wikipedia.org/wiki/Smear_frame); [Bloop Animation](https://www.bloopanimation.com/the-art-of-smear-frames/)
- Usually one smear frame is enough; smears should be few and fast. — [Slynyrd](https://www.slynyrd.com/blog/2018/9/8/pixelblog-9-melee-attacks)
- Impact frames: stylized, usually monochromatic shots that accompany an explosion, gunshot or punch; designed around contrast and directionality. — [80.lv](https://80.lv/articles/learn-how-to-add-accents-to-your-animations-with-impact-frames)
- Impact frames: a dynamic 2D style with striking visuals for a split second at key moments; earliest online description on Sakugabooru (2013); popularized in July 2023 TV episodes animated by Vincent Chansard and Sôta Shigetsugu. — [Know Your Meme](https://knowyourmeme.com/memes/cultures/impact-frames)
- Hitstop (impact freeze): most games freeze light ≈9, medium ≈11, hard ≈13 frames (60 fps); old SF2 ≈14 regardless of strength; UMK3 has none; hit and block freeze generally equal; melee freezes both characters, projectiles freeze only the victim (≈12 frames for a fireball). — [Sonic Hurricane](https://sonichurricane.com/?p=1043)
- Another example scale: 8F/12F/16F hit/block stop for light/medium/heavy; KOF XIII lists 7 for lights and 11 for heavies; on counter hits the defender gets a few extra frames of hitstop compared with the attacker. — [search summary of fighting-game glossaries](https://en.wiktionary.org/wiki/Appendix:Glossary_of_fighting_games); [KOF XIII hitstun/blockstun page](https://srk.shib.live/w/The_King_of_Fighters_XIII/Character_States/Hitstun_Blockstun_state) (via search snippet)
- In Smash, hitlag grows with damage dealt instead of button strength. — [SmashWiki, Hitlag](https://www.ssbwiki.com/Hitlag)
- Game-feel guidance: hitstop must scale with the significance of the impact; beyond ~20 frames it starts to feel like a bug; keep light hits to 2–3 frames; freeze both attacker and target (freezing only the target looks like a hiccup); freeze first, then shake; sync the freeze with the impact sound; screen shake via a squared "trauma" value so small hits barely move the camera. — [search summary: molbv "Juice that matters"](https://molbv.github.io/blog/2025-06-24-juice-polish.html); [Mega Cat juice guide](https://megacatstudios.com/blogs/game-development/mega-cat-developer-juice-guide-v1-0-08-23-17) (numbers from blogs, treat as starting points)
- A UE5 hit-feedback recipe: target time dilation 0.05 for 0.07 s (tune to 0.04 s); camera shake 0.15 s, blend in 0.02 s, blend out 0.08 s, pitch frequency 25 Hz; knockback horizontal 600 cm/s (tuned to 300) + upward 150 cm/s; hitstop, shake and knockback fire on the same hit. — [Uhiyama Lab, Making Hits Feel Good in UE5](https://uhiyama-lab.com/en/notes/ue/game-feel-hit-feedback/)
- Slowing the weapon for 2–4 frames at contact gives attacker-side feedback. — [search summary of game combat animation guides](https://tessl.io/registry/skills/github/MengTo/Skills/game-dev-combat-animation) (unverified)
- Stagger can be applied to the background — traditionally called camera shake. — [GDQuest, Juicing up your game attacks](https://www.gdquest.com/library/juicy_attack) (via search snippet)
- Effects add information to motion: fast smoke trails show movement; a cross-shaped flash starts with a large fast move that eases out. — [Clip Studio, Yoshibe](https://tips.clip-studio.com/en-us/articles/1293)

### Inferences (30 fps recipe, derived)
- **Hitstop:** light 2–3 f, medium 4–5 f, heavy 6–8 f, finisher 10–15 f (or a longer stylized freeze/slow-mo). Freeze both puppets; during the freeze, jitter the victim ±2–4 px horizontally every frame (common fighting-game practice, not sourced here) while the attacker holds still.
- **Impact frame(s):** on the contact frame insert 1–2 frames (heavy) or 2–4 alternating frames (finisher: e.g. inverted → flat black/white silhouette → inverted) with radial lines centered on the contact point; then return to normal colors as the hitstop ends. Light hits: no impact frame, just a small hit spark (3–5 frames).
- **Smear/multiples:** 1 frame (light/medium), 1–2 frames (heavy, kicks), placed on the frame just before contact. For puppets: stretch the limb sprite along the motion direction (scaleX 1.3–1.8) or draw 2–3 semi-transparent copies (opacity 0.6/0.35/0.15) along the arc.
- **Speed lines:** during dashes and flying kicks, parallel lines opposite to motion, 4–10 frames; radial/focus lines during the finisher's anticipation hold.
- **Screen shake:** starts at end of hitstop (or on contact), light 3–4 f at 2–4 px, heavy 6–8 f at 8–15 px, finisher 10–15 f at 15–25 px, decaying (amplitude × (1 − t)²), mainly along the hit direction.
- **Cut on impact:** cut to the reaction angle on the contact frame (or the first frame after hitstop), keeping screen direction; a 1-frame white flash can hide the cut.
- **Sound:** impact SFX on the contact frame, aligned to the freeze start.

### Gaps
- No primary source with measured impact-frame durations in specific anime was found; the "1–3 frames" figure seen in search was from an unreliable page (flagged as unverified).

## 5. Hit reactions: knockback, launch, wall/ground hits, sliding back, recovery, block pushback; heavier hits

### Takeaway
Reaction size and duration scale with hit strength (hitstun ∝ knockback); weak hits may barely flinch, heavy hits launch. The reaction direction must follow the attack direction.

### Cited Findings
- In Smash, flinch length tracks hitstun, which follows knockback; medium flinch needs ≥12 frames of hitstun (15 in Ultimate); weak hits may produce no flinch at all. — [SmashWiki, Flinch](https://ssbwiki.com/Flinch)
- Directional hit reactions chosen from the incoming attack's direction make impacts feel stronger; use anticipation, smears and easing on the victim's reaction too; heavy single blows should not be overridden by the next reaction until finished. — [Game Developer, The role of animations in hit effects](https://gamedeveloper.com/programming/the-role-of-animations-in-hit-effects); [GDQuest](https://www.gdquest.com/library/juicy_attack) (via search summaries)
- If pelvis or feet slide unintentionally during a hit, lock the lower-body translation. — [Unreal forums, hit reaction](https://forums.unrealengine.com/t/hit-reaction/273101)
- Knockback example: horizontal 600 cm/s (tuned down to 300) + 150 cm/s upward, normalized direction. — [Uhiyama Lab](https://uhiyama-lab.com/en/notes/ue/game-feel-hit-feedback/)
- Block freeze ≈ hit freeze in most fighting games; pushback starts after the freeze. — [Sonic Hurricane](https://sonichurricane.com/?p=1043)

### Inferences (30 fps, derived)
- **Light hit:** hitstop 2–3 → head/torso snaps back 10–20° in 2 frames → returns in 4–6 frames; feet planted, 0–10 px slide.
- **Medium hit:** hitstop 4–5 → torso bends 25–40°, one step back, slide 20–60 px over 6–8 frames (ease-out) → recover to guard 6–8 frames.
- **Heavy hit / launch:** hitstop 6–8 → body leaves ground, rotates 30–90° (head trailing the hips, limbs dragged behind), parabolic flight 12–20 frames → ground impact: 1-frame squash (scaleY 0.85), bounce 10–20% of fall height for 4–6 frames, dust puff → lie still 10–30 frames → get up 12–20 frames.
- **Wall hit:** body flattens against wall 1 frame, wall crack decal (persistent, per rule 18 of the project "estrago continua"), hold 4–6 frames, slide down the wall 8–12 frames.
- **Sliding back (block or heavy blocked hit):** feet stay in contact with the ground (no walking cycle), dust trail from the front foot, slide distance proportional to strength, ease-out over 6–12 frames.
- Rule: the victim never moves before the contact frame, and heavier hits get longer hitstop + longer stun + farther knockback + bigger shake together (one "strength" parameter driving all of them).

### Gaps
- No published anime-specific numbers for knockback distances or bounce heights were found.

## 6. What makes a fight readable vs confusing

### Takeaway
Keep the axis of action (180° rule) and consistent screen direction for each fighter, clear silhouettes in the opening pose, rhythm with pauses, and contrast between short active frames and clear telegraphs.

### Cited Findings
- The 180° rule keeps spatial relationships consistent; in fast battles a flipped direction makes viewers lose track of who is chasing whom. — [Frame.io blog](https://blog.frame.io/2016/08/01/break-180-degree-rule/); [StudioBinder, screen direction](https://www.studiobinder.com/blog/what-is-screen-direction-in-film/)
- Crossing the line can work if done deliberately (e.g. wide shots from both sides, but close-ups matched to one screen direction); some directors storyboard specifically to preserve clarity in complex choreography. — [Frame.io blog](https://blog.frame.io/2016/08/01/break-180-degree-rule/)
- Opening-pose silhouette must be discernible and hint at the attack; similar poses can be distinguished by animation nuance and SFX/VFX; short active frames make the actual hit moment hard to notice, which is why other cues are needed. — [Game Developer](https://www.gamedeveloper.com/game-platforms/anatomy-of-an-enemy-attack-in-dark-souls-3)
- Too fast with no choreography = untrackable (≈90% of a sequence). — [MyAnimeList](https://myanimelist.net/stacks/77623)

### Inferences
- For 2D puppets: assign fighter A to screen-left facing right and B to screen-right facing left; only swap after a visible crossing (jump over, dodge-through) shown in one shot.
- Give each fighter a distinct color mass/silhouette and an attack-effect color (e.g. warm vs cool) so even smeared frames read.
- Strike lines should be readable in profile: arms/legs extend roughly perpendicular to the camera; avoid strikes pointing straight at the lens unless it is a deliberate foreshortened "camera pass" accent.
- Keep subtitles/text out of the demonstration area (matches project rules 8–9).

### Gaps
- No animation-specific source applying the 180° rule to anime fights was found; findings come from live-action editing.

## 7. Numbers and rules of thumb from animators and fighting-game frame data

### Takeaway
Fighting-game frame data provides the cleanest timing model: startup (anticipation) / active (contact) / recovery, plus hitstop, hitstun, blockstun. Animator rules emphasize contrast, short strikes and long anticipation for big moves.

### Cited Findings
- Startup/Active/Recovery definitions; total = S + A + R − 1 (SF convention). — [gHacks](https://www.ghacks.net/2023/06/07/street-fighter-6-frame-data-system/)
- Jab ≈3 startup + 1–2 active at 60 fps; hitstop light/med/heavy ≈ 9/11/13 (60 fps). — [Sonic Hurricane](https://sonichurricane.com/?p=1043)
- Dark Souls 3 minimum telegraph 340 ms, active 2–4 frames, End Pose ≥170–240 ms. — [Game Developer](https://www.gamedeveloper.com/game-platforms/anatomy-of-an-enemy-attack-in-dark-souls-3)
- Hitstop >20 frames starts to feel like a bug in games (in film-like animation, long freezes are a deliberate stylization instead). — [search summary, game-feel guides](https://molbv.github.io/blog/2025-06-24-juice-polish.html)
- On twos/threes/ones switching and contrast principle. — [Clip Studio, Yoshibe](https://tips.clip-studio.com/en-us/articles/1293); [ANN lexicon](https://AnimeNewsNetwork.com/encyclopedia/lexicon.php?id=61)

### Inferences (data model suggestion for the code library)
- `Move { anticipation, active, followHold, recovery, hitstop, hitstun, knockbackPx, launch: boolean, shakePx, shakeFrames, impactFrames, smearFrames, step (1|2|3) }`, with presets light/medium/heavy/finisher derived from the numbers above (60 fps fighting-game values ÷ 2 for 30 fps, then lengthened for TikTok viewers, since a video viewer has no controller feedback and needs readability; e.g. add 2–4 anticipation frames compared with games).
- Total frame budget per hit at 30 fps: light ≈ 10–14 f, medium ≈ 18–24 f, heavy ≈ 28–40 f, finisher ≈ 45–90 f including holds.
- A 15–20 s fight for a short video: ~2–3 exchanges of 3–4 hits + 1 finisher + reaction hold.

### Gaps
- Primary frame-data sources (Dustloop, SuperCombo, Capcom official) blocked automated fetches; exact per-character tables were not collected. Japanese-language genga/douga timesheet practice (e.g. specific koma counts for impact frames in timesheets) was not found in this pass.
