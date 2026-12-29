# The glass look

Every page is a full-bleed sky with glass cards over it. On Home it replaces the wordmark and the three equal dials of
spec §7.1, and the dial-to-ring morph of §4.3; on Recovery, Sleep and Strain it replaces the score dial. What the other
pages show, and in what order, is unchanged from the spec.

## Home

1. **Recovery** straight on the sky: 72 px number, how it compares with the person's usual (`lib/scene.ts`), one pill.
2. **Sleep and Strain** as two equal tiles: 40 px number, 8 px bar, one line. Ticks on the Strain bar mark the target.
3. The person's own sections, in the order they set.

Usual is the mean Recovery of the days before, and is left out under 7 scored days.

## Recovery, Sleep and Strain

`DetailShell` takes a `scene`: the hero stands on the sky, everything else on the same sheet as Home (`SceneSheet`),
in one column. The number replaces the dial.

- **Recovery**: the hero, then what shaped it, the last 7 days, the insight, behaviors, HRV Status, trends. Inputs are
  ordered by the points they moved the score. The tick is the usual value, 2.5 spreads reach the track's ends, and the
  colour says up or down, never the side of the tick. Sleep's usual is the mean of the last 60 scored nights, which is
  what the score measures it against.
- **Sleep**: the hero with hours slept of hours needed, then the stages, the time in each with the heart rate they
  light, tonight's plan, and the details. Nothing sits behind a tab.
- **Strain**: the hero, where the day stands against its target (`StrainTarget`), the last 7 days, the insight, then
  activities, time in zones, heart rate and the rest. A day past 100% is drawn to scale in the last 7 days.
- "Plan tonight" moves down the same page, so it has a plain down arrow and not the circled one.

## Every other page

- `DetailShell` and `PageShell` use the `calm` sky when they are given none: slate blue, no sun and no ridges. A detail
  page with a hero (a dial, the Pulse Age orb, one number) keeps it on the sky and puts its cards on the sheet; a page
  that starts with a card has no sheet.
- An activity stays on `calm`: its hero holds two numbers and would run under the sun. Sign-in, onboarding, errors and
  the admin pages use `calm` too.
- The Pulse Age orb takes its dark core from the sky, not from black.

## Arrows

A 24 px circled arrow (`OpenMark`) means tapping opens something: a page, or a note such as a detected activity's.
Everything that opens carries it; nothing else does. Buttons that act in place (add, dismiss, choose) and the info
"i" keep their own icon. The exceptions, on purpose: links that leave Pulse
keep the up-right arrow, the coach's suggested questions keep a plain chevron (they send a message), and segmented
controls, filters, day switchers and downloads carry none.

## Light

`recoveryScene()` picks the sky: green from 67, yellow from 50, amber from 34, red below. With no score the sky is
neutral and has no sun. Sleep has one sky, `night`, with a moon. Strain has `day`, blue with a high sun. The sun sits lower as Recovery falls. The score is always written, so colour never carries it alone.

- Colours are `--scene-*` in `globals.css`, set on `:root` by `:has([data-scene])`, for dark and light. The page
  ground and the browser bar take the same stops, so a pinned header shows no seam.
- `[data-glass]` changes the card tokens inside a page only. Sheets and dialogs are portaled and stay opaque.
- Only Home's pill, the two tiles and one 240 px strip blur what is behind them. Lower cards are translucent
  over a flat tint, which looks the same and costs nothing on scroll.
- Chart labels use the text colour here (`--chart-label`): series colours are too faint on glass. The coloured text
  tokens (`--warning-text`, `--strain-text` and the like) are lighter on dark glass and darker on light glass.
- Reduced transparency, or no `backdrop-filter`, gives opaque cards.

## Type and space

Sentence case at 14/20 for labels, in place of small caps, on every page. A page title is 16/24. Spacing steps are multiples of 4, mostly 8 and 16.
Text meets 4.5:1 (3:1 for large text) in every sky and both themes, measured on the rendered pages at 360 px. Zones with no time in them are
dimmed on purpose and are left out of that.
