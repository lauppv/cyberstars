```message
Ines: The light blinks, very nice. But the button still waits 20 milliseconds for the bouncing. It's only a moment, I know. Can we get rid of this last little nap too?
Omar: And give me back my switch from the twin: one press and Dusty drives, the next press and it stops. Now with the light blinking all the time.
```

You cured the bouncing with patience: see a change, wait, read again. While Dusty waits,
everything waits. With one button that is fine. With ten buttons and two motors it isn't.

### Ignore the noise

Here is another way to look at it. When the pin changes after a long quiet time, that is
real: somebody pressed it. The wild jumps come only **after** that, for a few
milliseconds. So:

1. The pin changed, and the last change was long ago? Believe it. Remember the time.
2. The pin changed, but the last change was just now? That's only the shaking. Look away.

Think of a doorbell. It rings, you go and open. If it rings again in the same second, you
don't think that a second visitor has come.

In code you need to remember two things: the state you believe in, and when you last
changed your mind. Here it is with a number in place of a button. The program believes a
change only if a whole second has passed since the last one:

```cpp run
int believed = 0;
unsigned long changedAt = 0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  int seen = random(0, 2);
  if (seen != believed && millis() - changedAt >= 1000) {
    believed = seen;
    changedAt = millis();
    Serial.print("Now I believe ");
    Serial.println(believed);
  }
}
```

`random(0, 2)` jumps between 0 and 1 all the time, much worse than any button. And still
the output is calm.

For the button, 20 milliseconds are enough. And inside the `if`, when you have just
changed your mind, you can ask: is the new state LOW? Then a press has begun, and this is
the moment to count it, and to switch the wheels. A `bool` remembers if Dusty drives, as
in the switch you built for the twin: turn it over with `!`, then drive or stop.

### Everything has its place

Your program has two jobs now, the light and the button. None of them knows about the
other one. Put each in its own function, `blink()` and `button()`, and `loop()` is only
two lines long. You could read it aloud to somebody who has never seen code.

---

## Mission: Blink and Count

Your program has the `drive()` function from Part 3 ready. Two jobs at the same time:

- The LED blinks: half a second on, half a second off.
- Every press of the button is counted and sent: `Presses: 1`, `Presses: 2`, and so on.
  At the start Dusty stands still. The first press starts it with `drive(150, 150)`, the
  next one stops it with `drive(0, 0)`, and so on.

The button bounces when it is pressed and when it is let go.

**Expected result**

Press as often as you like. No press is lost, none is counted twice, and the light never
misses its beat. Press: Dusty drives. Press again, even very shortly: it stops in front of
the rock.

```found-in
A good machine hears you while it is busy.
- tv: The TV plays a film and still hears every press of the remote.
- gamepad: A game draws a new picture, plays music and feels your fingers, all together.
- keyboard: You can type while the computer is printing.
```
