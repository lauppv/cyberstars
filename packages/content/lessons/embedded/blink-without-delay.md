```message
Ines: Fifty-two lessons ago you made this light blink. Today you'll do it again, and it will look the same. But inside, everything is different.
```

In the old program the chip turned on the light, slept for half a second, turned it off,
slept again. It spent almost its whole life sleeping. Today it will blink in the same
beat, and between two blinks it'll be free.

### Look at the clock

Imagine you boil an egg. Do you stand in front of it for five minutes and do nothing? You
look at the clock and remember when it went in. Then you lay the table. Once in a while
you look up: have five minutes passed? No? Then go on with the table.

In code it needs three things:

1. a variable that remembers **when you did it the last time**
2. a question in every round: **has enough time passed since then?**
3. if yes, do it, and remember the new time

```cpp run
unsigned long last = 0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  unsigned long now = millis();
  if (now - last >= 1500) {
    last = now;
    Serial.println("The egg is still cooking");
  }
}
```

There is no `delay` in this program. `loop()` runs round and round, thousands of times a
second. Almost every time the answer is "not yet", and the round is over at once.

`last` must stand outside of `loop()`. A variable inside is new in each round, and it
would forget.

### On, off, on, off

For a message it's enough to do the same thing each time. A light has to change: if it was
on, now it must go off. So you need one more variable that remembers how the light is. And
`!` turns it over: `!true` is `false`. You know this from the light switch.

### How free is it?

Let's measure it. Add one to a counter in every round. When the light goes on, look at the
counter and set it back to 0. In the old program, with two `delay`s, there was exactly one
round for each blink. What do you think, how many are there now?

---

## Mission: The Free Light

Let the LED blink: half a second on, half a second off, without `delay`.

And each time the LED **comes on**, send how many rounds `loop()` has made since the last
time it came on. Only the number, on its own line. Use a type with a lot of room.

**Expected result**

The light blinks as in the second lesson. And the numbers are huge.

```found-in
Between two beats, a chip can do a whole day's work.
- washing-machine: While the drum turns, the chip also counts the time and watches the door.
- microwave: It heats, shows the seconds and listens to the buttons, all at once.
- watch: A watch sleeps between two seconds to save its battery, and wakes for each tick.
```
