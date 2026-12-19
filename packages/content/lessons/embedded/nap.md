```message
Ines: I did the calculation. The lamp isn't the problem at all. The chip is! It needs three times as much as the lamp, and it does nothing but wait.
```

What does the chip do during `delay(800)`? You'd think it rests. It doesn't. It looks at the
clock and asks: "Is it time? Is it time? Is it time?" Many thousand times, like a child in the
back of a car. And that costs just as much as hard work.

A chip can **sleep**. It stops where it is and does nothing, until something wakes it up.

### Eyes closed, ears open

There are several kinds of sleep, some light and some deep. The lightest one is called
**idle**. Only the part that runs your program sleeps. The clock ticks on, and the serial port
still listens.

```cpp
#include <avr/sleep.h>

set_sleep_mode(SLEEP_MODE_IDLE);   // once, in setup
sleep_mode();                      // good night
```

`sleep_mode()` is a function like any other. Only it takes longer to come back. Your program
stands in that line and sleeps. When it wakes up, it goes on with the next line.

### Who wakes it?

An interrupt does, any interrupt. And there's one that you never noticed: about once every
millisecond, the clock behind `millis` interrupts your program to count on.

So the nap takes a millisecond at most. That's not a problem. You just go back to sleep:

```cpp run
#include <avr/sleep.h>

long rounds;

void setup() {
  Serial.begin(9600);
  set_sleep_mode(SLEEP_MODE_IDLE);
}

void loop() {
  rounds = 0;
  unsigned long start = millis();
  while (millis() - start < 1000) {
    rounds++;
    sleep_mode();
  }
  Serial.println(rounds);
}
```

In one second, it woke up about a thousand times and looked at the clock. Now put two slashes
in front of `sleep_mode();` and run it again. That's how often it looks when it's awake.

Asleep it draws 4 mA, awake 15. The time between two flashes is the same. Only now it doesn't
cost so much.

### And the wheels?

They keep turning. In idle the clock goes on, and with it the part that makes the pulses of
`analogWrite`. So Dusty can nap while it drives, too. The wheels don't notice.

### Build your own delay

You can make a function that waits like `delay`, but sleeps while it waits. Then you only have
to change one word everywhere else.

---

## Mission: The Same Light for Less

Your program has the `drive()` function from Part 3 ready.

1. First Dusty drives to its shelter: **one second** with `drive(200, 200)`, and then it
   stops.
2. Then the lamp on pin 13 flashes once a second, each time for **100 milliseconds**, all
   night.

Tonight the battery is smaller. With `delay`, it runs empty in the middle of the night, and
the lamp goes dark. Let Dusty sleep while it waits. After **20 seconds**, at least **10
percent** of the battery must be left.

**Expected result**

From outside nothing is different: Dusty parks, and the lamp flashes. But look at the
battery. It lasts until the morning.

```found-in
Most chips in the world sleep most of the time.
- phone: The chip in your phone takes thousands of naps while you read this line.
- keyboard: A keyboard without a wire sleeps between two keys.
- watch: A watch wakes up, moves the hand, and goes back to sleep.
```
