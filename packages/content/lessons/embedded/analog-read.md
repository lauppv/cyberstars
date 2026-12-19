```message
Omar: Is it day or night where Dusty stands? Please don't say yes or no. I want to know how light it is.
Ines: And Dusty should know it too. Its wheels drink from the solar panels. In bright sun it can race, in the evening it must go slowly, and at night it must stand still.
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

The names are like brothers, but they speak different languages. `analogRead` gives
numbers from 0 to 1023, `analogWrite` takes 0 to 255. If you want to send a reading to a
motor or a lamp, divide it by 4 first: 1023 / 4 is 255, and 512 / 4 is 128, half power
for half the light.

Your `drive()` function hands its numbers to `analogWrite`, so it speaks the small
language too. Bright sun gives a big reading, and a big reading divided by 4 is a lot of
power. Darkness gives 0, and 0 power means the wheels stand still.

---

## Mission: As Fast as the Sun Allows

Your program has the `drive()` function from Part 3 ready. **Twice a second**:

- read the light sensor and send the number to base, one on each line, at 9600 baud
- drive forward with that reading divided by 4, the same on both sides

When you press Run on the page, a whole day passes in half a minute: noon, evening, night,
and morning again. Watch the number, the sky and the wheels.

**Expected result**

A new number every half a second. At noon Dusty races. In the evening the number falls
and Dusty slows down. At night it stands still, and in the morning it sets off again.

```found-in
Anything that is "more or less" and not "yes or no" begins with an analog signal.
- gamepad: The small stick of a gamepad knows how far you push it, not only where to.
- speaker: A microphone turns your voice into a voltage that goes up and down.
- scale: A kitchen scale measures a tiny voltage that grows with the weight.
```
