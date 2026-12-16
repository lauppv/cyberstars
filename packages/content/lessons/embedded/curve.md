```message
Omar: There is a beautiful rock to the right of Dusty. I'd like to see it from all sides, in one smooth curve, without stopping. Like a camera in a film.
```

Until now you drove in straight lines and turned on the spot. It works, but it is slow,
and the pictures shake. A curve is smoother. You have already seen one, with the two
pulses on the scope. Now let's make the curve we **want**.

### The inner side has a shorter way

Think of two friends who walk side by side round a fountain. The one near the water has a
short way. The one outside has a longer way. To stay together, the friend outside must
walk faster.

Dusty's two sides are the two friends. In a curve to the right, the right side is the
inner one. Both sides go forward, the left one a bit faster.

How much faster? It depends on the two ways. Dusty's sides are 0.88 metres apart, so each
one is 0.44 metres from the middle. If the middle of Dusty goes round in a circle with a
radius of 2 metres:

- the outer side goes round a circle of 2 + 0.44 = 2.44 metres
- the inner side goes round a circle of 2 - 0.44 = 1.56 metres

The inner way is 1.56 / 2.44 = 0.64 of the outer one. So the inner side gets 0.64 of the
power. If the outer side has 200, the inner one needs 128. Here is that curve, to the
left:

```cpp run motors
void setup() {
  pinMode(4, OUTPUT);
  pinMode(5, OUTPUT);
  pinMode(6, OUTPUT);
  pinMode(7, OUTPUT);
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);

  analogWrite(5, 128);   // left: the inner side
  analogWrite(6, 200);   // right: the outer side
  delay(5000);
  analogWrite(5, 0);
  analogWrite(6, 0);
}

void loop() {
}
```

Equal powers give a straight line. The more different they are, the smaller the circle.
When the inner side stands still, Dusty turns round that side.

### How long?

You can work that out too. Half a circle is 3.14 times the radius. The speed of Dusty's
middle is the average of the two sides. Full power is 0.9 metres in a second. Or do it
the other way: run it, look where Dusty ends, and change the time. Both are honest work.

---

## Mission: Half a Circle

The rock stands 1.5 metres to the right of Dusty. Drive **half a circle** round it, with
the rock in the middle, and stop on the other side, three metres to the right of the
start. Don't touch it, and don't stop on the way.

**Expected result**

Dusty goes round the rock in one smooth curve and ends on the other side of it, looking
back.

```found-in
In a curve, the inner and the outer wheels never turn at the same speed.
- car: A part between a car's wheels lets the outer one turn faster than the inner one.
- train: Train wheels are not flat, so the outer one rolls a longer way in a curve.
- tractor: A tractor turns by slowing down the wheel on one side.
```
