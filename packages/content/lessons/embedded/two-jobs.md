```message
Omar: Tonight Dusty guards the base. It should patrol: two seconds forward, two seconds back, again and again. And I want a blinking light, so I can see that it is alive. At the same time, please.
```

Try to plan this with `delay`. The light changes four times a second, the wheels turn
round every two seconds. Light on, wait, light off, wait, eight times, then the wheels...
You'd have to cut both jobs into small pieces and mix them by hand. And if Omar then says
"better every 2.3 seconds", you start again.

With the clock it is almost too easy.

### Each job has its own memory

Think of a nurse with two patients. One needs a pill every hour, the other one every four
hours. The nurse doesn't mix the two plans into one. For each patient there is a paper
that says when the last pill was given. And walking past, again and again, the nurse looks
at each paper: is it time?

In code, each job gets its own `last` and its own time:

```cpp run
unsigned long lastTick = 0;
unsigned long lastDong = 0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  unsigned long now = millis();

  if (now - lastTick >= 700) {
    lastTick = now;
    Serial.println("tick");
  }

  if (now - lastDong >= 3000) {
    lastDong = now;
    Serial.println("        DONG");
  }
}
```

The two `if`s don't know each other. You can change one, take it out, or add a third one,
and the others don't feel it. In this way Dusty can have ten jobs, and each one is three
or four lines.

### The one rule

It works only as long as **nobody holds up the round**. Every job must be short: look,
do a small thing, go on. If one of them contains a `delay(1000)`, all the others wait for
that second too. One slow person at the door, and the whole street stands still.

The wheels are easy to keep in a job. `drive()` starts them and comes back at once, and
they turn until somebody calls `drive()` again. So the patrol job does nothing for two
seconds, then one small thing: it turns the wheels the other way. A `bool` can remember
which way Dusty goes now, and `!` turns it over, as for the light.

---

## Mission: On Patrol

Your program has the `drive()` function from Part 3 ready. Two jobs at the same time:

- The LED blinks: 250 milliseconds on, 250 off.
- Dusty starts with `drive(150, 150)`. Every **two seconds** it turns its wheels the other
  way: `drive(-150, -150)` to go back, `drive(150, 150)` to go forward again. The first
  turn comes after two seconds.

**Expected result**

Dusty drives up and down in front of the base. The LED blinks evenly, also at the moment
when the wheels turn round.

```found-in
One small chip with many jobs is the normal case, not the exception.
- car: One chip in a car door moves the window, the mirror and the lock.
- coffee: A machine heats water, shows the time and waits for your finger.
- alarm-clock: It shows the time, blinks two dots, and watches for the hour to ring.
```
