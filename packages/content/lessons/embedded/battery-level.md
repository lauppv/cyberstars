```message
Omar: Last night Dusty's battery ran empty in the middle of the field. "Dusty doesn't answer" is the worst sentence in my life.
Ines: The sun fills the battery again in the morning, but only if Dusty stops before it is empty. It has to know how full it is, and park in time.
```

A battery doesn't count how much is left in it. But it gives a hint: its voltage falls
slowly while it gets empty. Dusty's battery has 8.4 volts when it is full and 6.6 volts
when it is empty. So if you measure the voltage, you know where you are.

### Too much for the pin

There is a problem. A pin can measure up to 5 volts. 8.4 volts would burn it.

Ines solved it with two small parts, two resistors of the same size, one after the other.
Each of them takes half of the voltage, and the pin sits in the middle. This is called a
**voltage divider**.

```wiring
A2 <- +
```

```text
battery 8.4 V ---[ resistor ]---+---[ resistor ]--- 0 V
                                |
                               A2: 4.2 V
```

So what A2 measures is half of the truth, and your program has to think of the other
half.

### From one ruler to another

You want percent. At 8.4 volts it should say 100, at 6.6 volts 0. First find out what
`analogRead` gives at both ends:

- full: 8.4 / 2 = 4.2 volts, and 4.2 / 5 \* 1023 is about **859**
- empty: 6.6 / 2 = 3.3 volts, and 3.3 / 5 \* 1023 is about **675**

Now you have two rulers, one from 675 to 859 and one from 0 to 100. To go from one to the
other there is a ready function:

```cpp
map(x, fromLow, fromHigh, toLow, toHigh)
```

It looks where x stands on the first ruler and tells you the same place on the second.
Here it turns the light into a number of stars, from 0 to 5:

```cpp run lightSensor
#define LIGHT A0

void setup() {
  Serial.begin(9600);
}

void loop() {
  int stars = map(analogRead(LIGHT), 0, 1023, 0, 5);
  Serial.print("Light: ");
  for (int i = 0; i < stars; i++) {
    Serial.print("*");
  }
  Serial.println();
  delay(1000);
}
```

### map doesn't stop at the end

`map` has no fences. If the battery is a little over 8.4 volts, just after the sun filled
it up, it gives you 105 percent. Below 6.6 volts it gives you a number under zero. You
know what to do about that.

It works with whole numbers, so everything after the point is cut off. For percent that
is fine.

---

## Mission: Park in Time

Your program has the `drive()` function from Part 3 ready.

- Once a second, send how full the battery is, like this: `Battery: 55%`. The number is
  never above 100 and never below 0.
- While the battery has more than 20%, drive forward with `drive(200, 200)`.
- At 20% or less, stop the wheels. Keep sending the battery every second.

**Expected result**

Dusty drives, and the number goes down. At 20% it stops and stays there, with some charge
left. A program that keeps driving goes dark in the middle of the field.

```found-in
That little number in the corner of a screen is an educated guess.
- car: An electric car shows you kilometres, which is even harder to guess.
- drone: A drone flies home by itself when the voltage gets low.
- robot: A robot vacuum goes back to its charger before its battery is empty.
```
