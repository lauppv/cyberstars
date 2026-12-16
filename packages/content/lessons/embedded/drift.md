```message
Ines: I left Dusty alone for a minute and went to get a coffee. It didn't move. When I came back, it told me that it had turned almost all the way around.
```

Nobody is perfect, and neither is a gyroscope. This one stands completely still and says: "I
turn with 5 degrees a second." It always says a bit too much. And you add it up, again and
again. After a minute that makes 300 degrees.

This small error that never goes away is called **drift**. Every gyroscope has it, also the
one in your phone.

### An old scale

There's an old scale in the kitchen. Nothing lies on it, and it shows 20 grams. Do you throw
it away? No. You know it now: whatever you put on it, you take off 20.

With the gyroscope you do just the same. You need one moment in which you **know** the
right answer. And there is one: at the start, before Dusty moves. Then the right turn rate
is 0. Whatever the gyroscope says in that moment is the error.

One reading isn't enough, because there's noise on it too. Take many and calculate the
average. You've done that with the thermometer.

```cpp run
int error = 0;

int scale(int grams) {
  return grams + 20 + random(-3, 4);
}

void setup() {
  Serial.begin(9600);

  long sum = 0;
  for (int i = 0; i < 100; i++) {
    sum = sum + scale(0);
  }
  error = sum / 100;
  Serial.print("Error: ");
  Serial.println(error);

  Serial.println(scale(500));
  Serial.println(scale(500) - error);
}

void loop() {
}
```

First it weighs nothing, a hundred times. Then it weighs sugar, once without and once with
the correction.

### Not a number for the program

You could look at the error once and write 5.0 into your program. Don't. The drift changes
with the temperature, and each gyroscope has its own. Let Dusty measure it anew each time it
starts. It takes one second, and in that second Dusty has to stand still.

That's also why some drones tell you not to touch them after you turn them on.

---

## Mission: Wait, Then Turn

Dusty stands still for **8 seconds**. Then it turns **90 degrees** to the right, and it may be
off by 4 degrees at most. This gyroscope drifts, and not always in the same way.

**Expected result**

The wait doesn't matter. Dusty looks to the right, whatever its gyroscope tells it.

```found-in
Measure nothing first, and then take off what you got.
- scale: The button "tare" on a scale measures the empty bowl and takes it off.
- drone: A drone measures its drift on the ground before it starts.
- phone: A phone measures the drift again whenever it lies still on a table.
```
