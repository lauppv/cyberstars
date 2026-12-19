```message
Omar: Bad news. Dusty drove right up to a big rock, and now its nose touches it. The only way out is backwards.
Ines: Then it backs up, like a truck. And a truck that backs up blinks, so nobody walks behind it. Dusty should blink too.
```

A light that stays on says "I'm here". A light that **blinks** says "careful, I'm doing
something". It also says that the program is still running: a program that has stopped
can't blink. So today Dusty learns to blink.

### The part that never ends

In the last lesson you wrote everything in `setup()`. The chip runs `setup()` once, when
it gets power. Then it goes to `loop()`, and here comes the interesting part: when it
reaches the end of `loop()`, it goes back to the top and runs it again. And again, until
someone takes the power away.

Why would anyone want that? Think of a program on your computer: it does its job and it
ends. But a rover is never "done". It must look for rocks and listen to base all day
long. So its program must never end.

### Waiting

To blink, the light must go on, wait, go off, and wait again. For the waiting there is
**delay()**. You give it a time in **milliseconds**, and the chip stops on that line until
the time has passed. There are 1000 milliseconds in a second, so `delay(1000)` waits one
second, and `delay(500)` waits half a second.

Here is a light that stays on for two seconds, then off for one. Run it:

```cpp run led
#define LED 13

void setup() {
  pinMode(LED, OUTPUT);
}

void loop() {
  digitalWrite(LED, HIGH);
  delay(2000);
  digitalWrite(LED, LOW);
  delay(1000);
}
```

Let's read `loop()` line by line:

1. `digitalWrite(LED, HIGH)` turns the light on
2. `delay(2000)` waits two seconds. Nothing changes, so the light stays on
3. `digitalWrite(LED, LOW)` turns it off
4. `delay(1000)` waits one second, with the light off
5. `loop()` ends, so the chip goes back to step 1

This is what happens on pin 13:

```signal
caption: Two seconds on, one second off, then the same again
LED: (HIGH [2s], LOW [1s]) x3
```

One on and one off together take three seconds. This is called the **period**: the time
until everything starts again.

`pinMode` stays in `setup()`, because the pin needs it only once.

### Do we really need the second delay?

The light is already off, so why wait again? Let's take the last line out. Run it and
look at the light:

```cpp run led
#define LED 13

void setup() {
  pinMode(LED, OUTPUT);
}

void loop() {
  digitalWrite(LED, HIGH);
  delay(2000);
  digitalWrite(LED, LOW);
}
```

Now the light seems to stay on all the time! It does go off, but `loop()` starts again at
once and turns it back on. The light is off for only a few millionths of a second, and no
eye is that fast.

So remember: the light keeps its state for as long as the **next** `delay` says. If you
want to see something, give it time.

---

## Mission: Backing Out

`setup()` already calls `backward()`, one of the wheel functions from the last lesson, so
Dusty backs away from the rock. While it drives, make its LED flash **twice every
second**, without stopping. In each flash, the light is on for as long as it is off.

How long is each wait? Work it out before you write it.

**Expected result**

In the first three seconds, the light comes on six times. Dusty backs away from the rock,
and the light never stops blinking.

```found-in
A small blinking light is the simplest way for a machine to say that it is working.
- truck: Many trucks blink and beep while they back up, so nobody walks behind them.
- car: A car's turn signal flashes once or twice a second, so other drivers notice it.
- bike: A bike's back light often blinks, because a blinking light is easier to notice.
```
