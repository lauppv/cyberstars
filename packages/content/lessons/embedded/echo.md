```message
Ines: You asked the question a thousand times already. Aren't you curious about the answer?
Omar: I am. Let Dusty back away from a rock, slowly, and tell us the answer as it goes. If the answer is the distance, we'll see it grow.
```

On the scope you saw it: after each question, `ECHO` goes HIGH for a while. How long it
stays HIGH is the answer. A short pulse means that the sound came back soon, so the rock
is near. A long pulse means that it is far.

The sensor doesn't send a number. It sends a **time**, and your program has to measure it.

### pulseIn

You could write a loop that counts while the pin is HIGH, as you did with the button. But
here a few microseconds matter, so there is a ready function for it:

```cpp
unsigned long time = pulseIn(ECHO, HIGH);
```

It does three things, one after the other:

1. it waits until the pin goes HIGH
2. it starts a stopwatch
3. it waits until the pin goes LOW, and gives you the time in microseconds

Why `unsigned long`? The answer can be more than 32,767, and you know what happens in an
`int` then.

Here it measures something else. The program presses nothing by itself: press the button,
and it tells you how long you held it, in microseconds. (It gives up after one second
without a press, and says 0.)

```cpp run button 20s
#define BUTTON 12

void setup() {
  pinMode(BUTTON, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  unsigned long time = pulseIn(BUTTON, LOW);
  if (time > 20000) {
    Serial.println(time);
  }
}
```

### First ask, then listen

The order matters. Send the pulse on `TRIG`, and call `pulseIn` **right after** it. The
answer comes 250 microseconds after the question. If you do something slow in between, like
a `delay`, the answer has already passed, and `pulseIn` waits for an echo that never comes
again.

---

## Mission: Measure the Echo

Your program has the `drive()` function from Part 3 ready. Start Dusty backing away from
the rock in front of it, slowly, with `drive(-80, -80)`. Then, twice a second, ask the
sensor and send the length of the echo in microseconds, only the number, on a line of its
own. Use 9600 baud.

At the start the rock is about 60 centimetres in front of Dusty. Which number do you get
first? How does it change while Dusty backs away?

**Expected result**

A new line every half a second, and the numbers grow as the rock gets further away. They
don't grow by exactly the same amount each time. No sensor is perfect.

```found-in
Many sensors answer with a time, because time is easy for a chip to measure.
- tv: A TV knows which button you pressed from the length of the flashes of the remote.
- bike: A bike computer measures the time between two turns of the wheel.
- satellite: GPS finds your place from the time a signal needs to reach you.
```
