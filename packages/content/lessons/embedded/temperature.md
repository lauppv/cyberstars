```message
Omar: Should I worry? My coffee is cold, and I'm sitting in a warm office. What is it like for Dusty out there?
Ines: Cold enough to freeze its wheels. There is grease in the motors, and below -30 degrees it gets as hard as butter from the fridge. In the morning Dusty has to wait until it is warmer.
```

The temperature sensor is a small black part with three legs. It looks like nothing
special. Inside, it makes a voltage that grows when it gets warmer.

```wiring
A1 <- OUT
```

You can read its pin, and you can turn the reading into volts. One step is missing: from
volts to degrees. How do you find out which voltage is which temperature?

### Read the paper

Every part you can buy has a paper from the people who made it, its **data sheet**. It
can be two pages long or two hundred. Nobody reads all of it. You look for the one line
you need. For Dusty's sensor, a TMP36, that line says:

```text
Output at 0 degrees:     0.5 V
Each degree:             0.01 V more
```

So at 0 degrees you measure 0.5 volts. At 1 degree it is 0.51, at 10 degrees 0.60, and at
10 degrees **below** zero it is 0.40.

Why doesn't it start at 0 volts? Because then it couldn't say "minus". A pin can't
measure a voltage below zero, and Mars is mostly below zero. So the makers moved
everything up by half a volt.

### Turn the rule round

The paper tells you how to go from degrees to volts. You need the way back. Do the same
steps in the other direction:

1. take away the 0.5 that was added
2. see how many times 0.01 fits in what is left

Here it is for another sensor from Ines's drawer. Its paper says: 1 volt at 0 degrees, and
0.02 volts more for each degree. How warm is it when you measure 1.5 volts?

```cpp run
float degreesFrom(float volts) {
  return (volts - 1.0) / 0.02;
}

void setup() {
  Serial.begin(9600);
  Serial.println(degreesFrom(1.0));
  Serial.println(degreesFrom(1.5));
  Serial.println(degreesFrom(0.6));
}

void loop() {
}
```

0, 25 and -20 degrees. Always try such a function with a value you know. The paper says
that 1 volt is 0 degrees, and the first line is 0. Good. If it weren't, you'd look for
the mistake here, and not later on Mars.

### Why the right number matters

Dusty decides with this number. If your formula forgets the half volt, -40 degrees comes
out as +10, and Dusty drives off with frozen motors. A wrong number doesn't only look bad
on Omar's screen. Dusty believes it.

---

## Mission: Degrees for Omar

Your program has the `drive()` function from Part 3 ready. Once a second:

- send the temperature in degrees Celsius. Only the number, one on each line. One or two
  digits after the point are fine.
- when it is warmer than -30 degrees, drive forward with `drive(200, 200)`. When it
  isn't, stop the wheels.

**Expected result**

On a normal day near Dusty you read about -20, and it drives. That is colder than the
freezer in your kitchen. On a cold morning Dusty waits, and the numbers grow. When they
pass -30, it sets off.

```found-in
A data sheet is the first thing an engineer opens, before any code.
- fridge: A fridge measures its own temperature with a small sensor like this one.
- car: The number for "outside" in a car comes from a sensor near the front bumper.
- fan: A computer measures how hot its chip is and turns its fan faster.
```
