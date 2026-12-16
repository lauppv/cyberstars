```message
Omar: The driving is perfect now. But the turns still go by the clock. When the battery is low, Dusty turns slower, and 90 degrees become 80. After four turns I don't know where it's looking.
```

Can wheels count degrees? They can only count centimetres. But when Dusty turns on the
spot, its wheels roll too. And how far they roll depends on how far it turns.

### A turn is a way

Draw it from above. Dusty turns round its middle. Each side is 44 centimetres away from
the middle, so each side rolls along a circle with a radius of 44 centimetres.

The whole circle is 2 _ 3.14 _ 44 = 276 centimetres long. If Dusty turns all the way
round, each wheel rolls 276 centimetres. And for a quarter turn it rolls a quarter of
that, 69 centimetres.

69 / 4.08 = **17 pulses**. That's a quarter turn.

```text
whole turn      276 cm     68 pulses
half a turn     138 cm     34 pulses
quarter turn     69 cm     17 pulses
```

Now the speed doesn't matter, and the battery doesn't either.

### Again, it rolls on

With a power of 100 Dusty rolls on for a bit more than one pulse after you turn the power
off. On a turn, one pulse is 5 degrees. So if you wait for the full 17, it turns too far.
Wait for 15 or 16 and let it roll the rest, or turn more slowly.

How do you know which it is? Let Dusty tell you. Count on after the stop, wait until it
stands still, and print the number:

```cpp run motors wheelCounters
volatile int pulses = 0;

void count() {
  pulses++;
}

void setup() {
  Serial.begin(9600);
  attachInterrupt(digitalPinToInterrupt(2), count, RISING);
  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }

  digitalWrite(7, HIGH);      // half a turn to the left
  analogWrite(5, 100);
  analogWrite(6, 100);
  while (pulses < 34) {
  }
  analogWrite(5, 0);
  analogWrite(6, 0);
  Serial.print("Stopped at ");
  Serial.println(pulses);
  delay(1000);
  Serial.print("Really turned ");
  Serial.println(pulses);
}

void loop() {
}
```

---

## Mission: The Letter U

Let Dusty drive the shape of a U, turned on its side:

1. one metre forward
2. a quarter turn to the right
3. one metre forward
4. a quarter turn to the right

Stop after each step for a moment. Use the wheels for all of it, not the clock.

**Expected result**

Dusty ends one metre ahead and one metre to the right of its start, and it looks back.

```found-in
Measuring a turn by the wheels is cheap, and many machines do it.
- robot: A robot vacuum knows its angle from the difference between its two wheels.
- tractor: A tractor without a driver compares the wheels of both sides in a curve.
- forklift: A forklift that drives by itself turns by its wheels when it can't see a mark.
```
