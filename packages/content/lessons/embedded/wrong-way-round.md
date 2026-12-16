```message
Omar: I copied your program by hand, because I wanted to learn something. Dusty drives straight ahead. And then it sees a tiny bump and starts to spin like a dancer.
```

A controller looks at its error and does something about it. What if it does the wrong thing?

You know this from a shower in an old house. It's too cold, so you turn the tap. If you turn
it in the right direction, it soon gets warm. If you mix up the two taps, it gets colder. So
you turn even more, and it gets colder still. You did everything right, only the wrong way
round.

### It isn't just a bit worse

You could think: a program with this mistake steers badly. But it's more than bad. Every
correction makes the error bigger. The bigger error makes the next correction bigger. Each
round is worse than the one before.

```cpp run
float place = 99;

void setup() {
  Serial.begin(9600);
}

void loop() {
  float error = 100 - place;
  place = place - error * 0.3;
  Serial.println(place);
  delay(500);
}
```

It starts only 1 away from 100. And it runs away, faster and faster. Change the minus in
front of `error * 0.3` to a plus, and it comes home.

The nasty thing is the start. If `place` is exactly 100, nothing happens at all. The error
is 0, and 0 is the same in both directions. On a flat floor, Omar's program drives perfectly.
It takes one small push to see the mistake.

So when something runs away like this, don't look at the size of your numbers. Look at the
signs.

---

## Mission: Turn It Around

This program should hold the heading 0 with a power of 100. Find out why it makes every small
error bigger, and fix it. Nothing is missing. Something is only the wrong way round.

**Expected result**

Dusty drives past the bump, and looks straight ahead.

```found-in
The same mistake is made with real machines, and it's always exciting.
- car: When somebody crosses the wires of a steering motor, left becomes right.
- speaker: A microphone near its own speaker makes a sound louder and louder, until it howls.
```
