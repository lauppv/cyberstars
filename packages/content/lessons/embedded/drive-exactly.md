```message
Omar: There's a stone exactly two metres ahead that I'd love to have under the camera. Last week your seconds were fine. Today the same program stops too early.
Ines: The battery is getting old. The motors don't turn as fast as they did.
```

An old battery, a cold motor, a bit of dust in the gears: many things make Dusty slower, and
then two metres take longer. With the clock you can't win. But the wheels don't care how
long it takes. Two metres are 49 pulses, today, tomorrow and next year.

So stop by the wheels, not by the clock. "Drive for 2.2 seconds" becomes "drive until I
have counted 49".

### It rolls on

Try it with a high speed, and you'll see that Dusty goes a bit too far. You know why:
when you turn the power off, the rover rolls on. At full power that is about 16
centimetres, four pulses that you didn't want.

What can you do? There are two good ideas:

- **Stop earlier.** If you know that it rolls 10 centimetres, stop 10 centimetres before
  the end. This works only if the speed is always the same.
- **Slow down before the end.** Drive fast for most of the way, then slowly for the last
  few pulses. A slow rover hardly rolls. This works on every ground, and it is how you'd
  park a car.

```signal
caption: The power on a speed pin: fast first, then slow for the last bit
SPEED: (HIGH 700us, LOW 324us) x3, (HIGH 300us, LOW 724us) x3, LOW 2ms
```

### Start from zero

If you want to drive more than once, the counters have to go back to 0 before each drive.
Best put this in the function too: set to zero, start, wait for the pulses, stop. From
outside it's one line, and the old pulses can't get in the way.

```cpp run motors wheelCounters
volatile int pulses = 0;

void count() {
  pulses++;
}

void turnWheel(int howMany) {
  pulses = 0;
  analogWrite(5, 90);
  while (pulses < howMany) {
  }
  analogWrite(5, 0);
  delay(800);
}

void setup() {
  attachInterrupt(digitalPinToInterrupt(2), count, RISING);
  pinMode(4, OUTPUT);
  pinMode(5, OUTPUT);
  digitalWrite(4, HIGH);
  turnWheel(10);
  turnWheel(5);
  turnWheel(5);
}

void loop() {
}
```

One more thought: what if a wheel is blocked? Then the pulses never come, and this `while`
waits forever. You know the cure, a limit. Today you may leave it out.

---

## Mission: Under the Camera

Drive **two metres** straight ahead and stop, not more than **8 centimetres** away from
the right place. Count the pulses. The clock doesn't help here.

**Expected result**

Dusty drives, slows down, and stops two metres ahead.

```found-in
Slow down before the end, and you arrive where you want.
- construction: A lift slows down so that its floor and your floor are at the same height.
- train: A train stops with its doors exactly at the marks on the platform.
- printer: The head of a printer slows down before the edge of the paper.
```
