```message
Ines: 614, 153, 0... Those are lines on a ruler. When I test the sensor on my desk, I see volts. Can Dusty speak my language?
Omar: And drive in it? Full power is 255, and the sensor gives at most 5 volts. So each volt is worth 255 / 5 = 51 of power.
```

It can, and it's one small calculation. The ruler has its line 0 at 0 volts and its line
1023 at 5 volts. So one step on the ruler is 5 / 1023 volts, a bit less than 5
thousandths of a volt. Take the number of steps, multiply it by the size of one step, and
you have volts:

> volts = reading \* 5 / 1023

For a reading of 512 that is 512 \* 5 / 1023 = 2.5. Half of the ruler, half of 5 volts.

### Numbers with a point

2.5 doesn't fit in an `int`. It would become 2. For numbers with something after the
point there is the type `float`:

```cpp run temperatureSensor
#define HEAT A1

void setup() {
  Serial.begin(9600);
}

void loop() {
  float volts = analogRead(HEAT) * 5.0 / 1023;
  Serial.println(volts);
  Serial.println(volts, 3);
  delay(1000);
}
```

The same voltage is printed twice. `println` shows two digits after the point. With a
second number you choose how many you want, here three.

Did you see that the code says `5.0` and not `5`? That little `.0` tells the chip "please
count with the part after the point". It looks like nothing, and it is very important.
One lesson after the next, you'll meet a program where somebody forgot it.

### When the part after the point matters

In the evening the sensor gives 0.65 volts. Times 51, that is 33 of power: slow, but Dusty
still moves. Put 0.65 in an `int`, and it becomes 0. 0 times 51 is 0, and Dusty stands
still while there is still light. An `int` knows only 0, 1, 2, 3, 4 and 5 volts, so Dusty
would have only six speeds.

`drive()` wants whole numbers too. When you give it 33.15, it keeps 33. That is fine:
nobody sees a part of one step of power. The point is to throw the rest away **at the
end**, not on the way.

### Not for free

Why not use `float` everywhere, then? This small chip has no part that can calculate with
a point. It has to do it in many small steps, so a `float` takes longer and needs more of
the program's space. For a sensor, twice a second, nobody will notice. But counters and
pins stay whole numbers.

A `float` isn't perfect either. It keeps about six or seven digits, and the rest is
rounded. For a sensor that is more than enough.

---

## Mission: The Language of Ines

Your program has the `drive()` function from Part 3 ready. Twice a second:

- read the light sensor and send its voltage, with two digits after the point. Only the
  number, one on each line.
- drive forward with the voltage times 51, the same on both sides.

**Expected result**

On a clear day, with the light at 60%, you read 3.00, or very near to it, and Dusty drives
at 153. In the evening it reads 0.65 and still creeps on.

```found-in
Behind every number on a screen there is a small step from volts to something useful.
- phone: A phone measures the voltage of its battery and shows it to you as percent.
- factory: A person who repairs machines looks for the broken part with a volt meter.
- keyboard: An electric piano measures how hard you press from a voltage.
```
