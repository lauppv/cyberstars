```message
Omar: This button is for emergencies. I press it, and Dusty has to answer at once. I pressed it ten times today. It answered four times.
Ines: And the button is new! I changed it yesterday.
```

A button that works sometimes is worse than one that never works. With a broken one you
know where you are.

Don't guess. Look for a pattern. Press the button and watch the board at the same time.
When does Dusty hear you, and when doesn't it? Do it at least ten times. There is
something else on the board that tells you the answer before you press.

### Who is holding up the round?

This program was written with the clock, almost everywhere. There are two jobs, each with
its `if`. You know the one rule for that: nobody may hold up the round.

How do you find the one who does? Read `loop()` from top to bottom with a pencil, and
write next to every line how long it takes. Most lines take a few millionths of a second.
One of them doesn't.

Waiting hides in more places than `delay`:

- `delay(...)`, of course
- a `while` that waits for something, like a button to be let go
- `pulseIn`, when no echo comes
- a lot of text on a slow serial line

### A job that does half

The job you are looking for does too much in one go: it does something, waits, and does
the opposite. With the clock, a job does only **the next step**, and comes back later for
the one after it. Here is a lamp that does this. Each time its moment comes, it asks how it
is now, and turns that over:

```cpp run led
#define LED 13

unsigned long last = 0;

void setup() {
  pinMode(LED, OUTPUT);
}

void loop() {
  if (millis() - last >= 150) {
    last = millis();
    digitalWrite(LED, !digitalRead(LED));
  }
}
```

You can read a pin that you write to yourself. `digitalRead(LED)` tells you if the light is
on. That saves you a variable.

---

## Mission: Hear Every Press

Here is the program. The LED should be one second on and one second off. And every press
of the button, even a very short one, must be answered with `I hear you`. Fix it.

**Expected result**

The light blinks as before, and Dusty answers every time, at once.

```found-in
Some buttons must work at any moment, whatever the machine is doing.
- factory: The big red button on a machine has to stop it at any moment.
- train: The emergency brake of a train works even if every computer is busy.
- bus: When you press "stop", the bus must hear it, also while the doors are closing.
```
