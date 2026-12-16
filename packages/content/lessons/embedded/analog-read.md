```message
Omar: Is it day or night where Dusty stands? Please don't say yes or no. I want to know how light it is.
```

The button knows two words, pressed and not pressed. But the world isn't like this. It
isn't light or dark. There is noon, and evening, and a room with one small lamp.

Dusty has a light sensor on its back. It is joined to a pin of another kind:

```wiring
A0 <- OUT
```

### A pin that gives a number

The light sensor changes the voltage on its wire. In full sun the voltage is 5 volts. In
complete darkness it is 0. And between them it can be anything: 1.3 volts, 2.75 volts.

A signal that can have any value, like this one, is called **analog**. The six pins from
A0 to A5 can measure it. `digitalRead` would only tell you "more than half" or "less than
half". For the real answer there is `analogRead`:

```cpp
int reading = analogRead(A0);
```

It gives you a number from **0 to 1023**. 0 means 0 volts, 1023 means 5 volts, and 512 is
about half.

Why 1023? The chip measures with ten bits, and ten bits can make 1024 different numbers.
Counting from 0, the last one is 1023. Imagine a ruler with 1024 little lines between 0
and 5 volts. The chip tells you which line the voltage touches.

There is a second sensor of this kind on board, for temperature, on A1. Here is what its
pin says:

```cpp run temperatureSensor
#define HEAT A1

void setup() {
  Serial.begin(9600);
}

void loop() {
  int reading = analogRead(HEAT);
  Serial.println(reading);
  delay(1000);
}
```

Around 61. Is it 61 degrees on Mars? No. It is only a place on the ruler. What it means
you'll learn two lessons from now. Do you see that the number sometimes changes by one?
The voltage is never perfectly still. That is normal for every analog sensor.

You don't need `pinMode` for `analogRead`. The analog pins listen by themselves.

### analogRead and analogWrite

The names are like brothers, but they speak different languages. `analogRead` gives 0 to 1023. `analogWrite` takes 0 to 255. If you want to send a reading to a motor or a lamp,
divide it by 4 first.

---

## Mission: How Light Is It?

Read the light sensor **twice a second** and send the number to base, one on each line,
at 9600 baud.

When you press Run on the page, a whole day passes in half a minute: noon, evening, night,
and morning again. Watch what the number does.

**Expected result**

A new number every half a second. It falls in the evening and grows again in the morning.

```found-in
Anything that is "more or less" and not "yes or no" begins with an analog signal.
- gamepad: The small stick of a gamepad knows how far you push it, not only where to.
- speaker: A microphone turns your voice into a voltage that goes up and down.
- scale: A kitchen scale measures a tiny voltage that grows with the weight.
```
