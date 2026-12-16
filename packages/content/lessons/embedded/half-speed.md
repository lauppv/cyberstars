```message
Ines: Full speed, stop, full speed, stop... My poor screws! Can't it drive like a normal person?
```

So far you had two speeds: everything and nothing. With `digitalWrite` a pin can only be
HIGH or LOW, so how could there be anything between? There is another function for this,
and it gives you 256 speeds.

### analogWrite

`analogWrite(pin, power)` takes a number from 0 to 255:

- 0 is off, the same as LOW
- 255 is full power, the same as HIGH
- 128 is about half

Why 255 and not 100? Because the number is kept in one byte, and 255 is the biggest
number that fits in it. You have seen that box already: `uint8_t`.

Dusty drives here at three speeds, one second each. Watch how far it gets with each one:

```cpp run motors
#define LEFT_DIR 4
#define LEFT_SPEED 5
#define RIGHT_DIR 7
#define RIGHT_SPEED 6

void power(int value) {
  analogWrite(LEFT_SPEED, value);
  analogWrite(RIGHT_SPEED, value);
}

void setup() {
  pinMode(LEFT_DIR, OUTPUT);
  pinMode(LEFT_SPEED, OUTPUT);
  pinMode(RIGHT_DIR, OUTPUT);
  pinMode(RIGHT_SPEED, OUTPUT);
  digitalWrite(LEFT_DIR, HIGH);
  digitalWrite(RIGHT_DIR, HIGH);

  power(60);
  delay(1000);
  power(130);
  delay(1000);
  power(255);
  delay(1000);
  power(0);
}

void loop() {
}
```

### From percent to 255

People think in percent, the chip thinks in 255. To get from one to the other, take the
percent, multiply by 255, and divide by 100. For 20% that is 20 \* 255 / 100 = 51.

You can let the chip do it. But be careful with the order. In C, `20 / 100` is 0, because
whole numbers throw away everything after the point. Multiply first, divide last.

### Not every pin can do it

`analogWrite` works only on some pins: 3, 5, 6, 9, 10 and 11. On a real board they have a
small wave next to the number, `~5`. On the others you get only on or off. That is why
Ines joined the two speed pins to 5 and 6, and not to any pins she liked.

How can a pin that knows only HIGH and LOW give half of its power? That is the secret of
the next lesson.

---

## Mission: A Gentle Drive

Drive straight ahead at **40%** of full power for **three seconds**. Then stop.

**Expected result**

Dusty rolls forward calmly, about one metre in three seconds, and stops.

```found-in
Most motors and lamps are not only on or off. They have every step between.
- fan: The fan in a computer turns slowly when the computer is cool, and fast when it is hot.
- lamp: A lamp with a dimmer gives little light in the evening and more when you read.
- phone: Your phone's screen gets darker at night in the same way.
```
