```message
Omar: Today is strange. With a rock in front, everything works. But on free ground Dusty refuses to move. It says that there is a rock at -478 centimetres!
Ines: Minus? So the rock is... behind it?
```

Another bug from Ines's desk, and what a nice one. The program is right when it is hard,
and wrong when it is easy. A rock in front, no problem. Nothing in front, and Dusty is
afraid to move.

### A distance below zero

First use your common sense. Can a sound come back before you sent it? No. So a distance
can never be negative. If a program prints a number that can't exist in the real world,
you know two things:

- the sensor didn't say it, the program made it
- it happened somewhere between the sensor and the line that prints

That is a short piece of code. You have already learned everything you need to find the
mistake in it.

### Put the real numbers in

When a formula gives nonsense, take a paper and put real numbers in it. Do it for a rock
at one metre: the echo is 5800 microseconds, 5800 / 58 = 100. Good.

Now do it for "nothing ahead". How long is that pulse? You know it from the last lesson.
Write it down and follow it, from one variable to the next. At each one ask the question
that nobody asks often enough: **does this number fit in this box?**

```cpp run
void setup() {
  Serial.begin(9600);
  long big = 40000;
  int small = big;
  Serial.println(big);
  Serial.println(small);
}

void loop() {
}
```

### Why does it stop, then?

Dusty stops when the distance is less than 30. Is -478 less than 30? For you it is
nonsense. For the chip it is simply a smaller number, so it stops. A wrong number is more
dangerous than no number at all, because the program believes it.

---

## Mission: Free Ground

Here is the program. Dusty should drive when the way is clear and stop 30 centimetres
before a rock. Find the number that doesn't fit, and fix it. One word is enough.

**Expected result**

On free ground Dusty drives. In front of a rock it still stops.

```found-in
Impossible numbers are gifts: they show you exactly where to look.
- scale: A kitchen scale that shows -3 grams of flour needs its zero set again.
- thermometer: No place is colder than -273 degrees, so that reading is always a mistake.
```
