```message
Ines: I told Dusty: look 40 degrees to the right, but wait until I press the button. I had a phone call. When I pressed the button, it turned right past 40 and went on and on. I had to jump away.
```

Dusty wasn't angry. But in a way it was impatient, and that's what you taught it.

### What did it do while it waited?

Its goal was 40 degrees. It stood at 0. So the error was 40. The motors were off, so nothing
could change that. And the sum? It did its work, as always. 40, and again 40, and again 40.
After a few seconds it was huge.

Then came the button. The motors got everything that had piled up. Dusty flew past the goal.
The error was now on the other side, so the sum went down. But slowly, step by step, from a
very high mountain. Until it was small again, Dusty kept turning.

It's like a rubber band. If you pull it and can't let go, it doesn't forget. Engineers call
this **windup**.

```cpp run
float sum = 0;

void setup() {
  Serial.begin(9600);
  for (int i = 0; i < 1000; i++) {
    sum = sum + 40 * 0.02;
  }
  Serial.print("After 20 seconds of waiting: ");
  Serial.println(sum);

  int rounds = 0;
  while (sum > 0) {
    sum = sum - 10 * 0.02;
    rounds++;
  }
  Serial.print("Rounds until it is gone: ");
  Serial.println(rounds);
}

void loop() {
}
```

An error of 10 on the other side needs 4,000 rounds, 80 seconds, to take it all away again.

### The sum needs walls

How big does the sum ever have to be? Just big enough to hold against a hill. You know this
from the last lesson, and it wasn't a big number. So it may grow up to there, and not further.

There's a function that keeps a number between two walls. You have used it since your first
drive.

And there's a second good idea: if the motors are off, don't add up anything at all. Both are
right.

---

## Mission: Let Go of the Rubber Band

This program waits for the button. Then it turns to 40 degrees and stays there. If the button
comes at once, all is fine. If it comes late, Dusty turns far too much. Find the place where
the sum grows without end, and stop it.

**Expected result**

However long Ines is on the phone, Dusty turns to 40 degrees and stays there.

```found-in
Windup happens wherever a machine wants something and can't have it yet.
- heater: A heater with an open window adds up for hours, and later the room gets too hot.
- car: Cruise control forgets its sum when you step on the brake.
```
