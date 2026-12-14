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

**None of this is approved behavior.** These are review-only screens built to discuss layout and copy. They are simulated interactions: there is no media recovery and no failure detection. Source: Gym Fallbacks Flow and Copy (copy and buttons).

Each flow now has one message. There is no separate "before exit" message and "after exit" screen any more: the exit message itself is the last thing the student sees, with the button from the spec.

Copy and buttons (from the spec):

| Flow | Where it shows | Message | Button |
| --- | --- | --- | --- |
| C1 · Unstable connection (student stays in the session) | All four rooms | **Your connection is a bit shaky** / We've lowered the video quality to keep you in the session. If it doesn't improve, try a different network. | **Got it** (dismisses it) |
| C2 · Disconnected | All four rooms | **We lost you there** / Your connection kept dropping, so we've had to take you out of this session. | **Back to homepage** |
| T1 · Whole session closes | Both Main Rooms and both Practice Rooms | **Sorry, we had to end this session** / A problem on our side stopped the video, and we couldn't restore it. You can find the upcoming session in the Hub. | None in the spec; **Back to homepage** added after review |
| T2 · One student's session closes | Both Main Rooms | **We had to close your session** / Sorry about that. A technical problem cut your session short. | **Rejoin session** (only if rejoining is allowed) |
| T3 · Sent back to the main room | Both transition prototypes (Returning layout) | **Taking you back to the main room** / We lost the connection to your practice room. You'll be back with the group in a moment. | None (the spec's Got it was removed after review) |

Status at a glance:

| Item | Status |
| --- | --- |
| Screens and placements for C1, C2, T1, T2, T3 | Review only |
| Copy and buttons | From the spec |
| C1 on short phone screens (mobile Practice Rooms at 375×667): title, "If it doesn't improve, try a different network." and Got it | **Shortened**: the first sentence of the body is dropped to keep the notice short over the lower video |
| Got it | 44px tall tap area on mobile, with no visual change; thin yellow stroke on desktop |
| Back to homepage (C2 and T1) | The homepage is not part of the prototype; pressing it only reports that in the state note |
| Rejoin session (T2) | Shown, marked "if allowed"; in the prototype it returns the student to the live Main Room |
| T1 button | None in the spec; Back to homepage added after review in all four rooms |
| Normal successful return ("Great set.") | Unchanged |

Copy notes:
- Technical exits do not use the Ending recap or the voluntary "You've left Gym" wording.
- T3 has one message, whether the failure happened during a Practice Room activity or during a move between rooms. The older transition-variant link opens the same screen. There is no separate notice after the student arrives in the Main Room.
- "Great set." stays on the normal successful return only.

Pattern reuse:
- C1 reuses the existing notice in each room, with Got it added: the mic notice in the Main Room, the tip toast on desktop Practice Rooms, and the Instructions card on mobile Practice Rooms. It is non-blocking: the live room controls stay visible and usable under it.
- On mobile Practice Rooms, C1 appears at once, including while the room controls are showing; it never waits for the controls to auto-hide. It floats over the lower video, 8px above the controls; nothing in the room moves or shrinks to make space. Got it sits on the title row. Checked at 375×667 and 390×844, in the introduction and during a turn, with the controls held open: the notice overlaps neither the activity strip, the teacher card, the exercise name, the Instructions capsule, the controls nor the top video. It covers the bottom of the lower video (56px tall at 375×667, 73px at 390×844); at 375×667 during a turn that reaches the lower person's mouth and chin. Taps pass through the notice except on Got it.
- On the mobile Main Room the control dock never hides: it no longer fades after idle (only the header's close button still does), and it stays visible above the charcoal ground in C2, T1 and T2, where it takes no taps.
- On mobile, Got it has a 44px tall tap area without changing its look (Practice Rooms and Main Room). On desktop it has a thin yellow stroke (Practice Rooms and Main Room).
- C2, T1 and T2 reuse the Leave dialog with the spec's button (T1: Back to homepage, added after review): the milky Leave card on desktop (Main Room and Practice Rooms), and a centred popup with the Leave sheet's cream surface on mobile (Main Room and Practice Rooms). In all four rooms the popup sits on the room's own charcoal ground (the room's Neutral 800 to charcoal gradient), which replaces the room, because the student is no longer connected and cannot see the video or their partner. On mobile the phone status bar stays above it. They cannot be dismissed by tapping outside.
- T3 reuses the "Returning to Main Room" layout, with no button.

How T1 reaches a student in a Practice Room:
- T1 closes the whole session, for everyone. A student who is in a Practice Room when it happens sees the T1 message in that room, over the activity, at the same time as their partner. Nobody is routed through the Main Room first just to show the close.
- It reuses the room's own exit pattern: the milky Leave card on desktop and the popup on mobile, both on the charcoal ground and with Back to homepage.
- While C2 or T1 is shown in a Practice Room, the activity and the room clock stop where they are, so the preview cannot move on to Done, Time's up or another room state behind the message. In the prototype they continue after **Clear fallback** (desktop: the room clock continues and the sequence can be restarted). Under C1 everything keeps running.
- Unresolved: whether T1 can start while students are in Practice Rooms at all (the spec describes the silent retries on the session video).

Review controls:
- The "Fallback" controls sit outside the product viewport and are prototype review controls, not student-facing UI. They are hidden in presentation mode: `?mode=presentation` or the Presentation button on desktop Practice Rooms, the default view or the Presentation button on the desktop Main Room, the Presentation button on both transition prototypes, and `?device` on a phone-width screen for the mobile Main Room. The mobile Practice Rooms prototype has no presentation mode.
- The T1 controls can play both silent recovery attempts and then the close, a recovery on the retry, or a recovery on the next video. The recovery steps appear only in the state note, never in the room. Their pacing is prototype-only.
- The earlier debug control that moved a "before exit" preview to an "after exit" screen is gone, along with the after-exit screens.

Review paths (from `Current/`; the desktop Main Room also needs `?mode=debug` to show its controls). Older links with `-before` / `-after` (for example `?fallback=c2-before`) open the same single state; the old `t3-after` links now open the normal Main Room.

| State | Desktop | Mobile |
| --- | --- | --- |
| C1 · Main Room | `student-main-classroom-desktop/Mainclassroom- Student view-playground.html?mode=debug&fallback=c1` | `student-main-classroom-mobile/index.mobile-v2-exploration.html?fallback=c1` |
| C1 · Practice Room | `student-practice-rooms-desktop/index.html?fallback=c1` | `student-practice-rooms-mobile/index.mobile-v2-exploration.html?fallback=c1` |
| C2 | Main Room or Practice Rooms, `?fallback=c2` | Main Room or Practice Rooms, `?fallback=c2` |
| T1 · silent recovery, then close | Main Room `?fallback=t1-run` (or the T1 controls) | Main Room `?fallback=t1-run` |
| T1 · session ends | Main Room `?fallback=t1` | same |
| T1 · session ends, student in a Practice Room | `student-practice-rooms-desktop/index.html?fallback=t1` | `student-practice-rooms-mobile/index.mobile-v2-exploration.html?fallback=t1` |
| T2 | Main Room `?fallback=t2` | same |
| T3 | `student-transition-screens-desktop/index.html#practice-return-tech` | `student-transition-screens-mobile/index.html?screen=practice-return-tech` |

Open decisions (not assumed in the prototypes):
- C1: how long the notice stays if it is not dismissed, and the threshold between C1 and C2.
- C2: what the Practice Room partner sees when this student drops.
- T1: the silent retry limits and timeouts; whether T1 can start while students are in Practice Rooms; confirm Back to homepage, which was added after review (the spec gives no button).
- T2: when rejoining is allowed.
- T3: what happens if the return itself fails.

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
