```message
Omar: The big day! In one hour the whole world looks at Dusty. They want to see its light, read its words and watch it drive. No pressure.
Ines: A little pressure. And there are rocks in front of Dusty and right behind it.
```

You have everything you need for this. Let's look back at what Dusty can do now:

- `pinMode(pin, OUTPUT)` makes a pin send. Every pin starts as a listener.
- `digitalWrite(pin, HIGH)` and `LOW` put electricity on it or take it away.
- `delay(ms)` waits, and the light stays as it is while the chip waits.
- `setup()` runs once, for things that happen one time. `loop()` runs forever.
- `Serial.begin(9600)` turns the radio on. `print` stays on the line, `println` ends it.
- A variable outside the functions keeps its value from one round to the next.
- A function of your own hides the work with the pin and makes the program easy to read.
- `forward()`, `backward()` and `stop()` start and stop the wheels, and the wheels keep
  doing what the last one said, through every `delay()`.

### Before you write

Programs go wrong less often when you plan them first. Read the mission, then answer
these questions on paper:

1. What happens only once? That part goes in `setup()`.
2. What happens again and again? That part goes in `loop()`.
3. What has to be remembered between two rounds?
4. How long is one round in all? Draw the light's pattern and add up the waits.

Then write one piece, run it, and only when it works write the next one. Two small
steps are faster than one big step that doesn't work.

---

## Mission: I Landed

When Dusty wakes up, it sends two lines, once:

```text
Dusty has landed
Battery: 94%
```

Then it sends a signal every **two seconds**, without end. Each signal is three flashes of
100 milliseconds, with 100 milliseconds of dark between them, and then dark until the two
seconds are over. At the start of each signal, together with the first flash, Dusty sends
its number, from 1:

```text
Signal 1
Signal 2
```

Use 9600 baud.

And the drive, for the cameras: when signal 1 starts, Dusty drives forward. When signal 3
starts, it drives backward. When signal 5 starts, it stops, back where it landed, and stays
there. The wheel functions from the first lessons are at the bottom of your program.

**Expected result**

Two lines once, then three quick flashes and a new numbered line every two seconds. Dusty
drives out for two signals, comes back for two, and stops between the two rocks.

```found-in
A machine that says hello when it starts is easier to trust, and easier to fix.
- car: A car lights all its warning lights when it starts, so you see that they work.
- washing-machine: A washing machine shows its program and beeps before it begins.
- radio: Weather balloons send a numbered message every second on their way up.
```
