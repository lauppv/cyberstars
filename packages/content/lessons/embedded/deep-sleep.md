```message
Ines: 4 milliamps is better than 15. But the night has twelve hours. I did the calculation again, and at four in the morning Dusty is dead.
```

A nap isn't enough. Dusty has to sleep properly: clock off, ears closed, everything dark. This
is called **power-down**. It draws 0.01 mA. That's 1,500 times less than awake. Like this, it
could sleep for years.

But there's a catch. If the clock is off too, who wakes it up?

### The night watchman

Inside the chip there is a second, very simple clock. It's not exact, and it needs almost no
power. It runs even when everything else sleeps. It is called the **watchdog**, and you'll
soon see why. For now it's our alarm clock.

You set it with a register. The chip protects this register, so nobody changes it by
mistake: you have to unlock it first, and then you have a moment to write into it. It's a
recipe, and everybody copies it:

```cpp
ISR(WDT_vect) {
}

void sleepOneSecond() {
  noInterrupts();
  wdt_reset();                              // count from zero
  WDTCSR = (1 << WDCE) | (1 << WDE);        // unlock
  WDTCSR = (1 << WDIE) | (1 << WDP2) | (1 << WDP1);   // ring in one second
  interrupts();

  set_sleep_mode(SLEEP_MODE_PWR_DOWN);
  sleep_mode();
}
```

The interrupt function is empty, but it has to be there. It's the door the alarm comes
through. If it's missing, the chip starts all over again instead.

### Where did the time go?

When you wake up in the morning, do you know how long you slept? Only if you look at a clock.
Dusty's clock was off. `millis` stood still all night.

```cpp run
#include <avr/sleep.h>
#include <avr/wdt.h>

ISR(WDT_vect) {
}

void sleepOneSecond() {
  noInterrupts();
  wdt_reset();
  WDTCSR = (1 << WDCE) | (1 << WDE);
  WDTCSR = (1 << WDIE) | (1 << WDP2) | (1 << WDP1);
  interrupts();
  set_sleep_mode(SLEEP_MODE_PWR_DOWN);
  sleep_mode();
}

void setup() {
  Serial.begin(9600);
}

void loop() {
  Serial.println(millis());
  delay(50);
  sleepOneSecond();
}
```

A line comes about once a second. But look at the numbers. `millis` only counts the 50
milliseconds in which Dusty was awake.

So if you want to know how long the night already is, count it yourself. You know how often
you slept, and how long each time.

### Sleep can't drive

In power-down the part that makes the pulses of `analogWrite` sleeps too, and the wheel pins
stay as they were. Fall asleep with the wheels on, and they may keep turning, with nobody
awake to stop them. So Dusty stops before it sleeps, and it drives only while it is awake.

---

## Mission: Through the Night

Your program has the `drive()` function from Part 3 ready, and `sleepOneSecond` too. Dusty
stands in its shelter.

- Once a second, let the lamp on pin 13 flash for **20 milliseconds**, and sleep in
  between.
- After every **fifth** second of sleep, send how many seconds you have slept, each number
  on a line of its own: `5`, then `10`, then `15`.

- For this test the night is over after **15** seconds of sleep, the `NIGHT` at the top of
  your program. Then Dusty stops sleeping and drives off with `drive(200, 200)`.

Sleeping must cost almost nothing. In the test, Dusty gets a tiny battery for the first ten
seconds, and more than **half** of it must be left. With naps alone, it wouldn't last.

**Expected result**

A short flash every second, a number every five, and a battery that hardly notices. Then
the night is over, and Dusty drives off. A program that asks `millis` sleeps right through
the morning.

```found-in
Wake up, do something small, sleep again: that's the life of most small machines.
- thermometer: A weather station in the garden wakes up once a minute and sends its values.
- lock: A door lock with a battery sleeps for years between two keys.
- tractor: Sensors in a field measure the soil once an hour and sleep in between.
```
