```message
Ines: Last night a dust storm cut the signal for a while. Now the light blinks again, but I can't tell how much I missed. Could Dusty number its heartbeats?
Omar: And the counting can do a job too. The next rock is four seconds of driving ahead. Dusty could drive on, count, and stop in time.
```

If every heartbeat has a number, a gap is easy to find. After 41 comes 57? Then 15 of
them got lost in the storm.

So Dusty has to count. That sounds easy, but there is a trap in it. Run this:

```cpp run
void setup() {
  Serial.begin(9600);
}

void loop() {
  int photo = 0;
  photo = photo + 1;
  Serial.print("Photo ");
  Serial.println(photo);
  delay(1000);
}
```

Photo 1, Photo 1, Photo 1. Why doesn't it count?

### Where a variable lives

`photo` is made **inside** `loop()`. When `loop()` ends, everything made inside it is
thrown away. A moment later `loop()` starts again and makes a new `photo`, and the new one
is 0. Dusty counts to one, forgets, and counts to one again.

A variable made **outside** all functions lives as long as the program runs. `loop()` can
end a thousand times, and the value is still there. In C this is a **global** variable.

```cpp run
int photo = 0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  photo = photo + 1;
  Serial.print("Photo ");
  Serial.println(photo);
  delay(1000);
}
```

The only change is where the first line sits. Now `int photo = 0;` runs once, at the
start, and after that each round of `loop()` finds the number the last round left there.

On a computer you may have heard that global variables are bad. On a small chip they are
normal. `loop()` ends all the time, so whatever it must remember has to live outside it:
a count, the last reading, which way the rover was going.

And when the count decides something, forgetting is worse than a wrong number. A Dusty that
must stop at 5, but starts again from 1 every round, never gets to 5. It never stops.

You can also write `photo++`, which means the same as `photo = photo + 1`.

---

## Mission: Numbered Heartbeats

`setup()` already calls `forward()`, so Dusty drives off at the start. Make its light flash
once a second, and number every flash. As soon as the light goes on, send the line for it,
starting from 1:

```text
Beat 1
Beat 2
Beat 3
```

The light stays on for 200 milliseconds in each beat. Use 9600 baud.

When beat 5 starts, Dusty stops with `stop()`, in front of the rock. The light and the
numbers go on. The wheel functions from the first lessons are at the bottom of your
program.

**Expected result**

A short flash every second, and with each one a new line with the next number. Dusty drives
for four beats, stops at "Beat 5" and stays there.

```found-in
Counting is one of the first jobs any machine gets.
- car: A car counts every turn of its wheels to know how far it has ever driven.
- printer: A printer counts its pages, so it knows when it needs a check.
- washing-machine: A washing machine counts the turns of its drum.
```
