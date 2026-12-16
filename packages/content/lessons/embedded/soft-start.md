```message
Ines: We'll carry a glass tube with Martian dust next week. Every time Dusty starts, it jumps. The tube won't survive that.
```

Think of a bus driver. A bad one presses the pedal to the floor, and everybody falls
backwards. A good one presses it slowly, and you don't even stop reading. Dusty should be
the good driver.

### A speed that grows

Until now you wrote one number to the speed pins, and the motors jumped to it. But you
can also write many numbers, one after the other, each a little bigger than the last. Then
the speed climbs like stairs. If the steps are small enough, nobody feels them. This is
called a **ramp**.

A `for` loop is made for this. Here it makes the LED blink faster and faster:

```cpp run led
#define LED 13

void setup() {
  pinMode(LED, OUTPUT);
  for (int wait = 500; wait >= 50; wait = wait - 50) {
    digitalWrite(LED, HIGH);
    delay(wait);
    digitalWrite(LED, LOW);
    delay(wait);
  }
}

void loop() {
}
```

For the motors, the variable of the loop is the power. In each round you write it to both
sides and wait a little before the next step.

### How long is each step?

Say you want to go from 0 to 200 in one second, in steps of 10. That makes 20 steps. One
second is 1000 milliseconds, and 1000 / 20 = 50. So each step waits 50 milliseconds.

Try to see the two numbers apart from each other. The size of a step says how smooth the
ramp is. The wait says how long it takes. Big steps with long waits feel like stairs.
Small steps with short waits feel like a slope.

And at the end? Stopping hard is as bad as starting hard. The way down is the same loop,
the other way round. Make sure that the last number it writes is really 0. If the loop
ends at 5, Dusty rolls on very slowly, all night long.

---

## Mission: Don't Break the Glass

Drive straight ahead like a good bus driver:

1. the power grows evenly from 0 to 255 in **two seconds**
2. full speed for **one second**
3. the power goes down evenly to 0 in **two seconds**
4. Dusty stands still

Use steps of 5, or smaller.

**Expected result**

Dusty starts softly, drives, and stops softly. The whole trip takes five seconds.

```found-in
Soft starts protect people, motors and everything that is being carried.
- train: A metro gains speed slowly, so that people who stand don't fall.
- construction: A lift in a tall building starts and stops so softly that you hardly feel it.
- drill: A good drill starts slowly when you press a little.
```
