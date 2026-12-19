```message
Ines: Parking the twin with one step for each press works well. But when I go one step too far, I can't come back! Could a short press be a step forward, and a long press a step back?
Omar: One button and two wishes. Is that possible?
```

One button, two meanings. Your phone does this too: a short press turns the screen off, a
long one opens a menu. To do it, Dusty has to know how **long** the button was held.

### Counting small steps

You can't ask the button how long it was pressed. But you can count. Close your eyes
while somebody holds the button, say "one, two, three" at the same pace until they let
go, and the number tells you the time.

The chip can do it with very small steps. While the button is held, it waits 10
milliseconds, adds 10 to a number, and looks again:

```cpp
int held = 0;
while (digitalRead(BUTTON) == LOW) {
  delay(10);
  held = held + 10;
}
```

When the `while` ends, the button is free again, and `held` is the time in milliseconds.
It can be wrong by a few of them, and for a finger that is more than good enough.

Here is the same idea used for something else. Press the button, and the light stays on
for as long as you held it:

```cpp run button led 20s
#define BUTTON 12
#define LED 13

void setup() {
  pinMode(BUTTON, INPUT_PULLUP);
  pinMode(LED, OUTPUT);
}

void loop() {
  int held = 0;
  while (digitalRead(BUTTON) == LOW) {
    delay(10);
    held = held + 10;
  }
  if (held > 30) {
    digitalWrite(LED, HIGH);
    delay(held);
    digitalWrite(LED, LOW);
  }
}
```

Why `held > 30`? The button bounces. A jump of the metal looks like a press of 10
milliseconds, so anything that short is not a real finger, and we throw it away. With
steps of 10 milliseconds, you get the debouncing almost for free.

### Where is the border?

How long is long? There is no right answer, you have to choose one. Half a second is
common. Most people press for 100 or 200 milliseconds when they don't think about it, and
for a second or more when they want a long press. 500 is safely between the two.

You can know the answer only when the button is let go. Before that, a short press and a
long press look the same.

---

## Mission: Two Wishes, One Button

When the button is let go, Dusty takes one step:

- a step forward if the button was held for less than half a second
- a step back if it was held longer

A step forward is `forward()`, half a second of waiting, and `stop()`. A step back is the
same with `backward()`. The wheel functions are at the bottom of your program.

The button bounces, and the bouncing must not move Dusty. A rock lies ahead, so every
step forward that you didn't ask for brings Dusty nearer to it.

**Expected result**

Each press gives one step, in the right direction, when you let go.

```found-in
When there is room for only one button, how long you press starts to matter.
- phone: A long press on the side button opens the menu to turn the phone off.
- watch: A short press on a sports watch marks a round, a long one ends the run.
- bike: A bike light changes its mode with a short press and goes off with a long one.
```
