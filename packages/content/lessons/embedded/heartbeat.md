```message
Ines: The blinking is great. One small problem: the parachute's light is down there too, and it also blinks. From far away I can't tell which one is Dusty.
```

Two lights that blink the same way look the same. Dusty needs a light that nobody can
mix up with another one. Something like a heartbeat: two quick beats, then a rest.

### A pattern is a list of waits

A blink has two steps: on, off. But nothing says you must stop at two. `loop()` can hold
as many steps as you like, and each step can last as long as you want. So you can make
any pattern: you only write it down, one step after the other.

Let's make one. A long flash, a short flash, then a rest:

```signal
caption: One long, one short, then a rest. The whole pattern takes two seconds
LED: (HIGH [600ms], LOW [200ms], HIGH [200ms], LOW [1s]) x2
```

It helps to draw it like this before you write any code, even on paper. Every piece of
the drawing becomes two lines: one that sets the light, and one that waits.

```cpp run led
#define LED 13

void setup() {
  pinMode(LED, OUTPUT);
}

void loop() {
  digitalWrite(LED, HIGH);   // the long flash
  delay(600);
  digitalWrite(LED, LOW);
  delay(200);

  digitalWrite(LED, HIGH);   // the short flash
  delay(200);
  digitalWrite(LED, LOW);    // the rest
  delay(1000);
}
```

Count the waits: 600 + 200 + 200 + 1000 = 2000. All the delays in `loop()` add up to the
time of one whole pattern. This is useful the other way round too. If you know how long
the pattern must take, you can find out how long the rest has to be.

### Short is not the same for a chip and for you

How short can a flash be? For the chip, one thousandth of a second is a long time: it can
do thousands of small steps in it. For your eye it is almost nothing. A flash of 100
milliseconds is short, but everybody sees it. Go much below 30 and people start to miss
it. Try it in the example above: change the 200 of the short flash to 20, then to 5.

---

## Mission: Two Beats and a Rest

Give Dusty a heartbeat that takes exactly **one second**:

1. a flash of 100 milliseconds
2. 100 milliseconds of dark
3. another flash of 100 milliseconds
4. dark until the second is over

Then the next heartbeat starts, and so on, without end. How long is the last wait?

**Expected result**

Two quick flashes at the start of every second, then a rest.

```found-in
Machines use patterns of light when one light has to say many things.
- router: An internet router blinks in different ways for "connecting" and "no internet".
- ship: Every lighthouse has its own pattern, so a ship's captain knows which one it is.
- bell: A smoke alarm blinks slowly when all is well, and fast when it smells smoke.
```
