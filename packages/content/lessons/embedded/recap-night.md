```message
Ines: Tonight it gets serious. Minus 20 degrees, no sun, and a battery that is nearly empty. If Dusty does everything right, we see it again in the morning.
Omar: And if not?
Ines: Then we have a very expensive stone.
```

What you know about the night:

- use = current \* time. Being awake costs a lot, even when you do nothing.
- In idle the clock and the serial port go on. In deep sleep everything stops, `millis` too.
- The watchdog wakes you up after a second. Count the seconds yourself.
- Before you sleep, let the last message go out, and stop the wheels.
- What should wake you must be switched on before you sleep.

### A day in a machine's life

Nearly every small machine with a battery has the same rhythm: wake up, measure, maybe send
something, sleep again. The art is to be awake for as short a time as possible. Every `delay`
that you don't need costs power. A measurement takes a tenth of a millisecond. A line of text
takes ten. A second of waiting is a hundred times more than both.

So before you write the program, think about what must happen **every** second and what only
now and then.

### When is it morning?

When it's light. You know how to turn the reading of the light sensor into a decision. In the
night it reads about 50, in the morning more than 500.

---

## Mission: See You in the Morning

Your program has the `drive()` function from Part 3 ready, and `sleepOneSecond` too.

1. In the evening, Dusty drives to its shelter: with `drive(70, 70)` up to the big rock,
   until the bumper touches. There it stops.
2. In the night, Dusty wakes up once a second. After every **fifth** second of sleep, it
   sends the temperature in whole degrees, on a line of its own, like `-20`.
3. When it's light, more than **50 percent** on the light sensor, the night is over.
   Dusty sends `Good morning`, turns on the lamp on pin 13, and leaves it on. From then on
   it sends nothing.

The drive takes most of the battery. At the end, at least **10 percent** must be left.

**Expected result**

Dusty parks at the rock. A few short lines in the dark. And then, with the sun, a lamp. A
Dusty that stays awake, or sleeps with its wheels on, is a very expensive stone by morning.

```found-in
Sleep, wake, measure, send, sleep: machines everywhere live like this.
- plant: Sensors in a forest watch for fire for years, with a battery like in a toy.
- satellite: A lander on the Moon has to get through a night of two weeks.
- heater: A small box on the heater counts for ten years what you used, without a new battery.
```
