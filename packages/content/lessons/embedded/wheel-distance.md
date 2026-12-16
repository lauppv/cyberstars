```message
Omar: 46 pulses. Thank you. And how many is that in things I can measure with a ruler?
```

You know the trick with the rulers by now. You need to know what **one** pulse is worth,
and the rest is multiplication.

### From a wheel to a way

When a wheel turns once, it rolls as far as the way round it. Put a piece of string round
a plate, then lay it out on the table, and you see how far the plate would roll.

Dusty's wheels are 26 centimetres high. The way round is 3.14 times that, 81.7
centimetres. One turn gives 20 pulses, so:

> one pulse = 81.7 / 20 = 4.08 centimetres

That's the number to remember. 10 pulses are 40.8 centimetres, and a metre is between 24
and 25 pulses.

```cpp run
float centimetres(int pulses) {
  return pulses * 4.08;
}

void setup() {
  Serial.begin(9600);
  for (int p = 0; p <= 50; p += 10) {
    Serial.print(p);
    Serial.print(" pulses: ");
    Serial.print(centimetres(p), 1);
    Serial.println(" cm");
  }
}

void loop() {
}
```

Your ruler has marks only every 4 centimetres. So Dusty can't know its way more exactly
than that. More slots on the disc would make it better.

### Which wheel is right?

In a curve the left side says 187 centimetres and the right side says 94. Which one is the
way of the rover? Neither. Dusty's middle is between them, and so is its way: take the
**average** of both sides.

Always count both. If a wire comes loose, you'll notice it, because one side suddenly says
zero.

And if a wheel slips? On a steep hill or in soft sand it turns and gets nowhere. The disc
counts all the same, and your map shows a way that Dusty never went. On flat ground this
is no problem. On hills, don't believe the number too much.

Another thing: the disc doesn't know where it turns to. Forward or back, it gives the same
pulses. If Dusty drives one metre forward and one back, it counts two metres. That is true
for its wheels, but not for your map.

---

## Mission: Kilometre Zero

Here Dusty drives a curve for three seconds, and then it stops. Twice a second, send how
far it has come since the start, in centimetres. Only the number, one on each line. Use the
average of both sides.

The drive must not stop for the messages, and the messages go on when Dusty stands.

**Expected result**

The numbers grow while Dusty drives, and then they stay at the same value, about 140.

```found-in
Wheels that count are the oldest way to measure a road.
- car: The number of kilometres in a car comes from the turns of its wheels.
- robot: A robot vacuum counts the turns of its wheels to draw its map of your home.
- printer: A printer counts small steps to know how far it has moved the paper.
```
