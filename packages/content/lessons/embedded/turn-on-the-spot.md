```message
Omar: There is a wall of rocks on the right and one on the left. Dusty has to turn round between them, and there is no room for a circle.
```

In the last lesson one side was faster than the other, and Dusty drove in a circle. The
bigger the difference, the smaller the circle. How small can it get?

### The two sides work against each other

Make one side go forward and the other one **back**, with the same power. The left side
pulls the rover forward, the right side pulls it back, and neither wins. So Dusty goes
nowhere. It only turns, with its middle always in the same place. A tank does the same.
A car can't, its front wheels would have to slide.

- left forward, right back: it turns to the right
- left back, right forward: it turns to the left

An easy way to remember it: Dusty turns **away** from the side that pushes forward.

```cpp run motors
#define LEFT_DIR 4
#define LEFT_SPEED 5
#define RIGHT_DIR 7
#define RIGHT_SPEED 6

void setup() {
  pinMode(LEFT_DIR, OUTPUT);
  pinMode(LEFT_SPEED, OUTPUT);
  pinMode(RIGHT_DIR, OUTPUT);
  pinMode(RIGHT_SPEED, OUTPUT);

  digitalWrite(LEFT_DIR, LOW);
  digitalWrite(RIGHT_DIR, HIGH);
  analogWrite(LEFT_SPEED, 100);
  analogWrite(RIGHT_SPEED, 100);
  delay(1000);
  analogWrite(LEFT_SPEED, 0);
  analogWrite(RIGHT_SPEED, 0);
}

void loop() {
}
```

Dusty looks a little to the left now, a bit more than one eighth of a full turn.

### How long do you have to wait?

Nobody can tell you by heart. It depends on the power, on the size of the rover, and even
on the ground. So do what engineers do: try, look, and change the number. Run it with one
second. Too little? Try two. Too much? Something between. Each try tells you more, and
after four or five you are there.

Use a power that isn't too high. A slow turn is easier to stop at the right moment.

---

## Mission: The Other Way

Turn Dusty **half a turn**, so that it looks back to where it came from. You may turn to
the left or to the right, as you like. Dusty must not leave its place, the rocks are
close.

It doesn't have to be perfect. Ten degrees more or less are fine.

**Expected result**

Dusty turns on the spot, looks the other way, and stops.

```found-in
Anything with two driven sides can turn on the spot.
- robot: A robot vacuum turns like this in the corner of a room.
- construction: Diggers on metal tracks turn with one track forward and one back.
- tractor: Some small tractors for gardens turn round each tree without a circle.
```
