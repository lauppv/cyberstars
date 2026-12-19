```message
Omar: Yesterday Dusty needed a map that I drew by hand. I can't draw a map of all of Mars. When will it see the rocks by itself?
Ines: Today. I mounted two eyes on its nose. They don't see light, though. They hear.
```

Have you ever shouted in the mountains and heard your own voice come back? If it came
back quickly, the rock was near. If it took a long time, the rock was far away. A bat
finds its way in the dark like this, and Dusty will do the same.

The part on Dusty's nose is an **ultrasonic sensor**. One "eye" is a small speaker. The
other one is a microphone. The sound it makes is so high that you can't hear it.

```wiring
9 -> TRIG
10 <- ECHO
```

### Ask, and it answers

The sensor does nothing by itself. You ask it for a measurement, and the question is a
pulse on the `TRIG` pin: HIGH for at least **10 microseconds**, then LOW again. Then the
sensor shouts, listens, and answers on the `ECHO` pin:

```signal
caption: You ask on TRIG. The sensor answers on ECHO
TRIG: LOW 200us, HIGH [10us], LOW 4ms
ECHO: LOW 460us, HIGH [3ms], LOW 750us
```

For now we care only about the question. You'll read the answer in the next lesson.

### A millionth of a second

A microsecond is one millionth of a second. `delay` can't help here, its smallest step is
one millisecond, a hundred times too long. For very short times there is another function:

```cpp
delayMicroseconds(10);
```

It works like `delay`, only the number means microseconds. This example sends short
pulses on the LED's pin, so short that your eye sees only a weak light:

```cpp run led
#define LED 13

void setup() {
  pinMode(LED, OUTPUT);
}

void loop() {
  digitalWrite(LED, HIGH);
  delayMicroseconds(200);
  digitalWrite(LED, LOW);
  delayMicroseconds(1800);
}
```

### Not too often

After each question, give the sensor time. If you ask again while the old sound is still
in the air, the old echo comes back and the sensor takes it for the new one. Ten
questions a second is a good pace.

---

## Mission: Ten Questions a Second

Your program has the `drive()` function from Part 3 ready. Make Dusty turn slowly on the
spot with `drive(100, -100)`, like the light on top of a lighthouse, so that its nose
points at every rock around it.

While it turns, send a pulse of 10 microseconds on `TRIG`, **ten times a second**, without
end. Set both pins to the right mode: you send on one and listen on the other.

Press Run and watch Dusty: each question is a thin beam from its nose, and where it meets
a rock you see a dot. Then look at the scope. Do you see the answer on the second line?

**Expected result**

Dusty turns round and round. A short pulse goes out on TRIG every 100 milliseconds, and a
longer one comes back on ECHO after each of them.

```found-in
Sending a sound and waiting for it to come back is an old and clever trick.
- ship: Ships measure how deep the sea is with a sound that comes back from the bottom.
- heart: A doctor sees a baby before it is born with sound that is too high to hear.
- car: The small round dots in a car's bumper are sensors like Dusty's.
```
