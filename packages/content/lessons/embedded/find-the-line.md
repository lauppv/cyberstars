```message
Ines: The last mission left us a road. Well, it's a dark line on the ground, from the landing place to the station. If Dusty finds it, it only has to follow it.
```

Under Dusty's nose there's a new sensor. It looks straight down, at a spot as small as a
coin.

```wiring
A3 <- OUT
```

How does it see a line? It has a small lamp and a light sensor next to each other. The lamp
shines at the ground, and the light sensor measures what comes back. Bright sand sends a lot
of light back. A dark line swallows it.

You read it with `analogRead`, like the light sensor. This one gives a **small** number on
sand and a **big** one on the dark line. Somewhere between them is your border.

### Which border?

Don't guess, measure. Put the sensor on the sand and write down the number. Put it on the
line and write it down too. The border goes in the middle.

```cpp
Serial.println(analogRead(A3));
```

Ines did it in the workshop. On sand she read about 82, and on the line about 942, each with a
bit of noise. So the border is around 512, and it's far away from both. The noise can't reach
it.

### Look often

The line is **10 centimetres** wide. Dusty drives 35 centimetres in a second with a power of 100. So the sensor is over the line for less than a third of a second. If your program only
looks every half second, it can drive right over the line and never know.

This happens to real robots. Look as often as you can, and don't put any `delay` in the way.

And when you've seen it, stop at once. Dusty rolls on for about 6 centimetres. So the sensor
still ends up over the line, if you don't lose any time.

---

## Mission: There It Is

Drive forward with a power of **100**. When the sensor sees the dark line, stop, and stay
there. Then send `Found it` once.

You don't know how far away the line is.

**Expected result**

Dusty drives over the sand, and stops with its nose on the line.

```found-in
A lamp and a light sensor next to each other: you find this pair everywhere.
- printer: A printer sees with it whether there is paper in the tray.
- robot: A robot vacuum cleaner looks down with it, so it doesn't fall down the stairs.
- washing-machine: A washing machine sees through the water with it, and knows how dirty it is.
```
