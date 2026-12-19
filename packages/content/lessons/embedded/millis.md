```message
Omar: Today Dusty drives for eight seconds, to the big rock. And while it drives, I want to press its button and ask: how long have you been awake?
Ines: If it waits with a delay of eight seconds, it can't answer. For eight seconds it hears nothing.
```

Until now Dusty measured time in the way you count sheep: wait one second, add one. It
works only if you do nothing else in between. But there is a better way. The chip has a
clock of its own, and it runs all the time, whatever your program does.

### millis

`millis()` gives you the number of milliseconds since the program started. You don't have
to turn it on. Ask it whenever you want:

```cpp run
void setup() {
  Serial.begin(9600);
}

void loop() {
  unsigned long now = millis();
  Serial.println(now);
  delay(random(100, 1500));
}
```

The program sleeps for a different time in each round, and still every number is right.
It's like looking at the clock on the wall. The clock doesn't care how long you looked
away.

### How long did it take?

One look at the clock tells you little. Two looks tell you how long something took. The
second one minus the first one, as on a stopwatch:

```cpp
unsigned long start = millis();
// something happens here
unsigned long took = millis() - start;
```

This small subtraction is the heart of this whole part of the course. You'll write it in
every lesson from here on.

### The right box

Milliseconds grow fast. After half a minute there are more than 32,767 of them, and an
`int` is full. So for times always take `unsigned long`. It is full only after 49 days.

You have used `delay` a lot, and it served you well. But while it waits, Dusty is deaf,
blind and lame. With a clock, Dusty can do something else and look at the time once in a
while. That is what you do when you cook.

---

## Mission: Eight Seconds to the Rock

Your program has the `drive()` function from Part 3 ready.

- At the start, drive forward with `drive(150, 150)`.
- When the chip's clock says 8000 milliseconds or more, stop the wheels. The rock is just
  after that.
- Each time somebody presses the button, at any moment, send how many **whole** seconds
  have passed since the program started:

```text
Awake: 7 s
```

One press gives one line. The button bounces, as always.

**Expected result**

Dusty drives and stops in front of the rock after eight seconds. Press while it drives, or
long after, and Dusty tells you the right time.

```found-in
Almost every machine has a clock that counts from the moment it was turned on.
- router: A router can tell you how many days it has been running.
- plane: A plane counts the hours it has flown, to know when it needs a check.
- gamepad: A game knows how long you have played, and some of them tell you to rest.
```
