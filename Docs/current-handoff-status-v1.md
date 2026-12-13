# Gym Current Handoff Status v1

## Source of truth for development

Use the files under `Current/`:

- `Current/student-main-classroom-desktop/index.html`
- `Current/student-main-classroom-mobile/index.html`
- `Current/student-practice-rooms-desktop/index.html`
- `Current/student-practice-rooms-mobile/index.html`
- `Current/teacher-cockpit-desktop/index.html`

Do not use files from Downloads.
Use `Checkpoints/` only for rollback/history.

## Current status

### Student Main Classroom Desktop
Current includes:
- Main Room desktop state
- Demonstration split
- Demonstration + Carousel
- Demonstration + Timer
- Demonstration + Carousel + Timer centered in the gutter
- General activity timer positioned upper-left
- Practice Room transfer screen
- Room consent
- Waiting-return screen

### Student Main Classroom Mobile
Current includes:
- Main Room mobile v9/v10 behavior
- Volunteer popup flow
- Practice Room entry bridge
- Room consent
- Yes → transfer screen
- Not now / timeout → waiting-return

### Student Practice Rooms Desktop
Current includes:
- Duo room
- Room consent
- Practice Room transfer
- Waiting-return with room countdown
- Camera/mic off confirmation
- Leave room / report routing
- Partner-left → Solo after acknowledgement
- Dialogue / Intensive / Operation Grandma / Carousel activity states
- Bottom room controls stay visible and clickable throughout a live Practice Room, including after long inactivity; they no longer idle-hide. Placement and styling are unchanged. Mobile auto-hide and the full-screen transition layouts are unchanged.

### Student Practice Rooms Mobile
Current includes:
- Mobile Duo room
- Room consent
- Practice Room transfer
- Waiting-return with room countdown
- Camera/mic off + leave → waiting-return with countdown
- Partner-left → Solo after acknowledgement
- Report screen polish
- Dialogue / Intensive / Operation Grandma / Carousel activity states

### Teacher Cockpit Desktop
Current includes:
- Teacher Cockpit desktop
- Activity controls
- Room preview / helper-related states
- Instructor Notification:
  - assigning in progress
  - all students placed successfully

## Fallback review states (review only, C1 · C2 · T1 · T2 · T3)

**None of this is approved behavior.** These are review-only screens built to discuss layout and copy. They are simulated interactions: there is no media recovery and no failure detection. Source: Gym Fallback Flows and Copy Review (07 Dec 2026).

Status at a glance:

| Item | Status |
| --- | --- |
| Screens and placements for C1, C2, T1, T2, T3 | Review only |
| C1 copy and every "before exit" message | Draft copy from the document, not final |
| C1 short line on short phone screens (mobile Practice Rooms at 375×667): "Connection unstable" · "Check your internet." | **Proposed copy**, shortened from the document's C1 title and body; not in the document |
| Every "after exit" message, both T3 notices, the T3 transition variant | Placeholder copy written for this review; the document has no copy for them |
| Exit timing (how long "before" shows, or whether it shows at all) | **Unresolved** |
| Buttons on any exit message | **Unresolved** (none are shown) |
| Destinations after any exit | **Unresolved** |
| Rejoin after any exit | **Unresolved** |
| Normal successful return ("Great set.") | Unchanged |

Copy notes:
- Technical exits do not use the Ending recap or the voluntary "You've left Gym" wording.
- T3 has two variants, because a failure can happen during a Practice Room activity or during a transition between rooms. Both show the heading "Returning to the main room" while the return is in progress:
  - Failure during a Practice Room activity: "A technical issue interrupted this activity." After arrival: "You're back in the main room" / "A technical issue interrupted your practice room activity."
  - Failure during a transition: "A technical issue interrupted the move between rooms." After arrival: "You're back in the main room" / "A technical issue interrupted the move between rooms."
  - The document's second sentence ("We're taking you back...") is dropped because it repeats the headline.
- "Great set." stays on the normal successful return only.

Pattern reuse:
- Warnings (C1, T3 after arrival) reuse the existing notice in each room: the mic notice in the Main Room, the tip toast on desktop Practice Rooms, and the Instructions card on mobile Practice Rooms. They are non-blocking: the live room controls stay visible and usable under them (checked by hit-testing every dock button).
- On mobile Practice Rooms, C1 appears at once, including while the room controls are showing; it never waits for the controls to auto-hide. It sits in one fixed slot directly above the controls. While C1 is shown, the room reserves that slot plus the controls' height, so both videos shrink once and the faces are rescaled to fit above it. The notice does not move with the animation. The teacher card and exercise name in the introduction follow the line between the videos, and the name stays 8px below the header capsule. Checked at 375×667 and 390×844, in the introduction and during a turn, with the controls held open: the notice overlaps neither face, the activity strip, the teacher card, the exercise name, the Instructions capsule nor the controls. Side effect: in the 375×667 introduction, the teacher card now covers up to about 33px of the faces (before: up to 14px). The people are dimmed during the introduction. Taps pass through the notice.
- At 375×667, C1 shows one line: the proposed short copy "Connection unstable" · "Check your internet." At 390×844 it shows the document's full draft title and body.
- "Before exit" messages reuse the Leave dialog (desktop) and the bottom sheet (mobile), with no buttons. They cannot be dismissed and do not advance on their own.
- "After exit" messages reuse the left-Gym cover in the Main Room, and the waiting surface (desktop) or Time's-up cover (mobile) in Practice Rooms.
- T3 in progress reuses the "Returning to Main Room" layout.

How T1 reaches a student in a Practice Room:
- T1 closes the whole session, for everyone. A student who is in a Practice Room when it happens sees the same "before" message in that room, over the activity, at the same time as their partner. Nobody is routed through the Main Room first just to show the close.
- It reuses the room's own "before exit" pattern: the milky Leave card on desktop, the bottom sheet on mobile. It has no buttons. **Debug · advance to after exit** moves it to the room's "after exit" cover with the T1 past-tense placeholder. While either T1 message is shown, the activity and the room clock stop where they are, so the preview cannot move on to Done, Time's up or another room state behind the close. In the prototype they continue after **Clear fallback** (desktop: the room clock continues and the sequence can be restarted). Other states are unchanged.
- Unresolved: whether T1 can start while students are in Practice Rooms at all (the document describes the silent retries on the session video), and whether "We couldn't restore video playback" reads correctly there, where no session video is playing. Button, destination, acknowledgement and rejoin are open, as for every exit.

Review controls:
- The "Fallback" controls sit outside the product viewport and are prototype review controls, not student-facing UI. They are hidden in presentation mode: `?mode=presentation` or the Presentation button on desktop Practice Rooms, the default view or the Presentation button on the desktop Main Room, the Presentation button on both transition prototypes, and `?device` on a phone-width screen for the mobile Main Room. The mobile Practice Rooms prototype has no presentation mode.
- **Debug · advance to after exit** moves the current "before exit" preview to its "after exit" preview (C2, T1, T2). It is a review shortcut only. It does not represent a student-facing button or an automatic exit delay, both of which remain unresolved.
- The T1 controls can play both silent recovery attempts and then the close, a recovery on the retry, or a recovery on the next video. The recovery steps appear only in the state note, never in the room. Their pacing is prototype-only.

Review paths (from `Current/`; the desktop Main Room also needs `?mode=debug` to show its controls):

| State | Desktop | Mobile |
| --- | --- | --- |
| C1 · Main Room | `student-main-classroom-desktop/Mainclassroom- Student view-playground.html?mode=debug&fallback=c1` | `student-main-classroom-mobile/index.mobile-v2-exploration.html?fallback=c1` |
| C1 · Practice Room | `student-practice-rooms-desktop/index.html?fallback=c1` | `student-practice-rooms-mobile/index.mobile-v2-exploration.html?fallback=c1` |
| C2 · before / after exit | Main Room or Practice Rooms, `?fallback=c2-before` / `c2-after` | Main Room or Practice Rooms, `?fallback=c2-before` / `c2-after` |
| T1 · silent recovery, then close | Main Room `?fallback=t1-run` (or the T1 controls) | Main Room `?fallback=t1-run` |
| T1 · session close / after | Main Room `?fallback=t1-before` / `t1-after` | same |
| T1 · session close / after, student in a Practice Room | `student-practice-rooms-desktop/index.html?fallback=t1-before` / `t1-after` | `student-practice-rooms-mobile/index.mobile-v2-exploration.html?fallback=t1-before` / `t1-after` |
| T2 · before / after exit | Main Room `?fallback=t2-before` / `t2-after` | same |
| T3 · returning, failed during activity | `student-transition-screens-desktop/index.html#practice-return-tech` | `student-transition-screens-mobile/index.html?screen=practice-return-tech` |
| T3 · returning, failed during transition | `student-transition-screens-desktop/index.html#practice-return-tech-transition` | `student-transition-screens-mobile/index.html?screen=practice-return-tech-transition` |
| T3 · after arrival, failed during activity | Main Room `?fallback=t3-after` | Main Room `?fallback=t3-after` |
| T3 · after arrival, failed during transition | Main Room `?fallback=t3-after-transition` | Main Room `?fallback=t3-after-transition` |

Open decisions (not assumed in the prototypes):
- **Unresolved for every exit flow (C2, T1, T2): exit timing, buttons, destinations and rejoin.**
- C1: notice format, how long it stays, whether it can be dismissed, the threshold between C1 and C2, and approval of the proposed short line for short phone screens.
- C2: whether a message shows before the disconnect at all, how long before, buttons and destination after the exit, rejoin, and what the Practice Room partner sees.
- T1: the silent retry limits and timeouts, the button and destination, whether students must acknowledge, rejoin, whether T1 can start while students are in Practice Rooms, and whether the "video playback" wording fits there.
- T2: exit timing, buttons, destination, rejoin, and support contact.
- T3: notice or popup in the Main Room, how long the in-progress screen holds, what happens if the return itself fails, what the partner sees, and final wording for both the activity and transition variants.
- All exits: final past-tense copy, and whether the "before" message and the "after" screen are both needed.

## Known simulation / not production logic

These prototypes are still standalone HTML simulations.

Not yet production/back-end logic:
- Real student pairing
- Real room assignment
- Real media routing
- Real camera/mic permissions
- Real Teacher Cockpit → Student event dispatch
- Real volunteer pool/random draw
- Real timer synchronization across clients
- Real TIP recording/playback integration

## Remaining product/dev gaps to audit

1. Practice Rooms activity timing:
   - Intensive Exercise = 75 seconds
   - Dialogues = 80 seconds
   - Carousel = 60 seconds

2. Teacher → Student event contract:
   - send to rooms
   - consent yes/no/timeout
   - students assigned
   - instructor notification
   - room start/end
   - return to main room

3. Final copy pass:
   - consent copy
   - waiting-return copy
   - partner-left copy
   - report copy

4. Final visual polish:
   - Carousel final artwork
   - timer consistency
   - brand identity pass
