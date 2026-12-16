```message
Omar: On Earth, a machine that moves has a blinking light, so nobody walks in front of it. I know that nobody walks on Mars. I'd still like one.
```

You can make a light blink without waiting. You can drive up to a rock and stop before
it. Now put them together. What will happen if you just copy both programs into one?

Almost the right thing. But the rock program had a `delay(50)` in its loop, to give the
old sound time to fade. With the light in the same loop, that pause holds up the round.
Fifty milliseconds are not much. But you have seen how such small waits add up.

### Looking is a job too

So give the looking its own clock. Every 50 milliseconds it is time to look, and between
two looks the round runs free. The job looks at the rock and decides about the wheels. The
wheels themselves need no job: they stay as you set them.

```cpp run lightSensor led light=20
#define LIGHT A0
#define LED 13

unsigned long lastLook = 0;

void setup() {
  pinMode(LED, OUTPUT);
}

void loop() {
  if (millis() - lastLook >= 200) {
    lastLook = millis();
    digitalWrite(LED, analogRead(LIGHT) < 300);
  }
  // here is room for other jobs
}
```

This one looks at the light five times a second. How often should each thing be looked at?
Ask how fast it can change. Dusk takes an hour, so once a minute is enough. A rock in
front of a driving rover needs a look many times a second. A button, as often as you can.

### A sensor that takes its time

One small wait is still hidden in your program. `pulseIn` waits for the echo. With a rock
at one metre that takes 6 milliseconds. With nothing ahead, it takes 38. For a blinking
light this is no problem. But you should know where the time of your program goes, as you
know where your money goes.

---

## Mission: The Orange Light

Let Dusty drive with a power of 150 and stop when a rock is nearer than **30
centimetres**. All the time, while it drives and also after it has stopped, the LED blinks:
a quarter of a second on, a quarter off.

**Expected result**

Dusty drives up to the rock with its light blinking, and stops. The light goes on blinking.

```found-in
Machines that move warn people, and the light must not stop when they are busy.
- forklift: A forklift has a light on its roof that blinks as long as it is on.
- truck: A truck beeps when it goes backwards, and it watches behind it too.
- construction: A crane turns, lifts and blinks at the same time.
```
