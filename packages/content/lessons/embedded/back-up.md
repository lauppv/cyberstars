```message
Omar: Beautiful! Now please bring it back. I want Dusty to take a photo of a stone in front of it and then return to the same place.
```

Forward you can do already. To go back, do you turn the whole rover round? You don't have
to. Dusty can simply drive backwards, like a car that leaves a parking place.

### The direction pin

To drive back you change only one thing: the direction pins go `LOW`. The speed pins work
as before, HIGH to go and LOW to stop.

This example rocks Dusty a little to the front and to the back, the way you would free a
car that is stuck in the sand:

```cpp run motors
#define LEFT_DIR 4
#define LEFT_SPEED 5
#define RIGHT_DIR 7
#define RIGHT_SPEED 6

void go(int direction) {
  digitalWrite(LEFT_DIR, direction);
  digitalWrite(RIGHT_DIR, direction);
  digitalWrite(LEFT_SPEED, HIGH);
  digitalWrite(RIGHT_SPEED, HIGH);
}

void halt() {
  digitalWrite(LEFT_SPEED, LOW);
  digitalWrite(RIGHT_SPEED, LOW);
}

void setup() {
  pinMode(LEFT_DIR, OUTPUT);
  pinMode(LEFT_SPEED, OUTPUT);
  pinMode(RIGHT_DIR, OUTPUT);
  pinMode(RIGHT_SPEED, OUTPUT);
}

void loop() {
  go(HIGH);
  delay(400);
  halt();
  delay(300);
  go(LOW);
  delay(400);
  halt();
  delay(300);
}
```

### Why the short stop?

Between "forward" and "back" the program stops for a moment. What if it didn't? The
wheels turn fast one way, and at once they are told to turn the other way. It is like
putting a car in reverse on the motorway. The motor pulls a lot of electricity, the gears
take a hard hit, and sooner or later something breaks. Dusty is far from any workshop, so
we give the wheels time to stop.

Even a stop takes time. When you set the speed to LOW, Dusty rolls on for a moment, as a
bicycle does. A few tenths of a second are enough.

### The same time, the same way

If Dusty drives forward for some time, how long must it drive back to come home? At the
same speed, the same time. This is not exact in the real world, where one wheel may slip
in the sand. Later in the course you'll measure the way with the wheels themselves. For
now, time is good enough.

---

## Mission: Photo and Back

Drive forward at full speed for **one and a half seconds**, stop for **half a second** so
that the photo is sharp, and drive back to the place where you started. Then stay there.

**Expected result**

Dusty goes a bit more than a metre forward, waits, and comes back.

```found-in
Going one way and then the other is all that many machines do.
- door: A sliding door opens, waits, and closes again.
- washing-machine: A washing machine stops for a moment before the drum turns back.
- construction: A lift goes up, stops, and comes down with the same motor.
```
