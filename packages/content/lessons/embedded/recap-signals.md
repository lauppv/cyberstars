```message
Omar: I want to take pictures of a square metre from all four sides. Dusty has to drive round it and come back to exactly where it started.
Ines: And I hold my hand on the emergency button. Just in case.
```

When a rover drives round a square and comes home, all the small mistakes come home with
it. A turn that is three degrees wrong, four times, is twelve degrees at the end. That's
why engineers like this test. Try to get better each time.

What you need from this part:

- `attachInterrupt(digitalPinToInterrupt(pin), function, RISING)` for pins 2 and 3.
- The function that answers is very short, and the variables it changes are `volatile`.
- One pulse is 4.08 centimetres. A metre is between 24 and 25 of them.
- A quarter turn on the spot is 17 pulses for each side.
- After you turn the power off, Dusty rolls on. Slow down, or stop a bit earlier.
- A pin change interrupt lets any pin call: `PCICR`, `PCMSK0` and an `ISR`.

### The stop must win

Think about this before you write. The button is pressed in the middle of a `while` that
waits for pulses. The wheels stop, so no more pulses come. Where is your program now? It
still waits. That isn't bad. But if one more pulse comes because Dusty rolls on, the `while`
may end, and the program goes on with the next step. It starts the wheels again!

So stopping the wheels isn't enough. The program has to **remember** that it was stopped,
and ask about it before it starts them. Put this question where nobody can go round it: in
`drive` itself.

### Measure, then change

Run it and look at the map from above. Where does Dusty end? If it looks too far to the
right, it turns too much. Change one number and run it again. Never two at once, or you
won't know which one helped.

---

## Mission: Round the Square

1. Drive round a square, with sides of **one metre**, always turning to the **right**. Use
   the wheels, not the clock. At the end Dusty stands at its start and looks the way it
   looked at the beginning.
2. If somebody presses the button, the wheels stop at once and stay off for good.

**Expected result**

Dusty drives a square and comes home. With a press it stops wherever it is, and never
starts again.

```found-in
Coming back to the start is the hardest test for anything that moves.
- robot: A robot vacuum has to find its way back to its charger every day.
- drone: A drone flies home by itself when the battery is low.
- tractor: A tractor without a driver drives line after line, and they must not cross.
```
