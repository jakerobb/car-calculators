# Keep speed and gearing working when an RPM field is blank

Clearing the **Maximum RPM** field, and then changing anything else that re-renders the car, makes the whole
speed-and-gearing calculator disappear. On jakerobb.dev that leaves an empty space where the calculator was, until the
page is reloaded.

How it happens:

1. [`NumericInput`](../../src/shared/numeric-input/index.tsx) calls `onChange(parseFloat(val))` on every keystroke
   that matches its pattern, including an empty field (`NaN`) and partial numbers (`6` on the way to `6500`). It
   doesn't apply its `min` and `max`: those only go to the `<input>`.
2. [`CalculationRange`](../../src/speed-and-gearing/calculation-range.tsx) writes that straight into
   `carSpec.maximumRpm` and recomputes.
3. [`computeMphTable`](../../src/speed-and-gearing/lib/car-spec.ts#L97-L121) builds no rows when the minimum RPM is
   already on a row (700 with a 100 rpm interval, say) and the maximum is below it or `NaN`. Then
   `table[table.length - 1].rpm` ([line 114](../../src/speed-and-gearing/lib/car-spec.ts#L114)) throws
   `TypeError: Cannot read properties of undefined (reading 'rpm')`.
4. In the change handler, that throw is only logged. But [`Car`](../../src/speed-and-gearing/car.tsx#L18) calls
   `useState(carSpec.compute(preferences))`, which runs `compute` on every render, not just the first. So the next
   render of the car throws during rendering. There's no error boundary, so React unmounts the whole root.

Reproduced against `npm run dev` (`?speed-and-gearing`): clear Maximum RPM, then type in **RPM interval**. The page
goes blank apart from the dev page's links. The console shows the `TypeError`, first from `onChange` in
`calculation-range.tsx` and then from `Car` while rendering.

Retyping the maximum (`6`, `65`, `650`, `6500`) throws on each of the first three keystrokes as well. That's harmless
only because nothing else happens to re-render the car in between.

## Fix

- Make `computeMphTable` cope with a range that gives no rows (blank, or a maximum below the minimum), rather than
  reading a row that isn't there. Make the table and graph show that case sensibly, such as a "set a valid RPM range"
  message.
- Stop `NumericInput` from pushing values the calculators can't use: don't call `onChange` for a blank field, and clamp
  to `min`/`max`, or report the clamped value on blur. It's shared by all three calculators and the tire inputs, so
  this protects them all. Check that the blank-then-blur display still matches what the model holds.
- Make `Car`'s state initializer lazy (`useState(() => carSpec.compute(preferences))`), so `compute` runs once, not on
  every render.
- Consider an error boundary in [`remote.tsx`](../../src/remote.tsx) that shows a short message instead of leaving an
  empty space on jakerobb.dev, if a calculator ever throws again.

## Check

- A unit test in [`car-spec.test.ts`](../../src/speed-and-gearing/lib/car-spec.test.ts): `compute` with
  `maximumRpm` of `NaN`, and with a maximum below the minimum, doesn't throw.
- In `npm run dev`, clearing Maximum RPM and then changing the RPM interval leaves the calculator on the page, and the
  console shows no errors while typing a new maximum.
