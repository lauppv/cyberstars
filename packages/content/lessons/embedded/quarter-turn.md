```message
Omar: Trying five times is fine on Earth. On Mars every try costs battery. Can't we work out the time before we drive?
```

We can. You only need one measurement, and then the numbers do the rest.

### One number to measure

When both sides have a power of 100, one forward and one back, Ines measured that Dusty
turns **46 degrees in one second**. So:

- 1 second gives 46 degrees
- 2 seconds give 92 degrees
- half a second gives 23 degrees

The angle grows with the time, always in the same way. If you know the angle you want,
you divide it by 46, and you have the seconds. For an eighth of a turn, 45 degrees:

45 / 46 = 0.98 seconds, so `delay(980)`.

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

  digitalWrite(LEFT_DIR, LOW);      // an eighth of a turn to the left
  digitalWrite(RIGHT_DIR, HIGH);
  analogWrite(LEFT_SPEED, 100);
  analogWrite(RIGHT_SPEED, 100);
  delay(980);
  analogWrite(LEFT_SPEED, 0);
  analogWrite(RIGHT_SPEED, 0);
}

void loop() {
}
```

The rule works only for a power of 100. With another power you need another number, and
you have to measure again.

### Driving works the same way

At full power Dusty drives **0.9 metres in one second**. And at other powers? Half the
power gives half the speed. So with a power of 100 it drives 0.9 \* 100 / 255, which is
about 0.35 metres in a second. How long does it take for one metre, then? 1 / 0.35 is a
bit less than three seconds.

### One thing after the other

When you join two moves, put a short stop between them, two or three tenths of a second.
Dusty doesn't stop turning at once. If it starts to drive while it still turns a little,
it goes off in a wrong direction. The further it drives, the bigger the mistake gets.

---

## Mission: Turn, Then Drive

Turn Dusty exactly **90 degrees to the right**, on the spot. Then drive **one metre** in
the new direction, and stop. Choose the powers yourself, and work out the times on paper.

**Expected result**

Dusty looks to the right and stands one metre to the right of its start.

```found-in
Knowing the speed and the time gives you the way. Sailors used this long before GPS.
- ship: Captains worked out their place from the speed, the time and the compass.
- printer: A 3D printer counts small steps of its motors to know where its head is.
- plane: If GPS is lost, a plane can still work out about where it is in this way.
```
