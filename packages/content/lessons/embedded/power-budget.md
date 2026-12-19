```message
Ines: Night on Mars lasts about twelve hours. There's no sun, so nothing charges the battery. Everything Dusty does in the night must come out of what it saved during the day.
```

A battery is like a bottle of water for a long hike. It doesn't matter how you drink it. Big
gulps or small ones, at some point it's empty. So before you go, you calculate.

### How fast does it flow out?

Each part draws its own current. It is measured in **milliamps**, short mA. These are Dusty's
numbers:

```text
the chip, awake          15 mA
the light on the antenna 15 mA
gyroscope                 3 mA
distance sensor           2 mA
both motors, full power 800 mA
```

Look at the last line. One minute of driving costs as much as almost an hour of everything
the chip does. That's why Dusty doesn't drive at night.

### Current times time

A part that draws little can still empty the battery, if it does so for a long time. What
counts is both together:

> use = current \* time

The light for 10 seconds: 15 \* 10 = 150. The chip for 10 seconds: 150 too. Just for
being awake!

```cpp run
void setup() {
  Serial.begin(9600);

  long chip = 15L * 60;
  long motors = 800L * 2;

  Serial.print("Awake for a minute: ");
  Serial.println(chip);
  Serial.print("Two seconds of driving: ");
  Serial.println(motors);
}

void loop() {
}
```

You'll also see **mAh** on batteries, milliamp-hours. It's the same thing with hours instead of
seconds. A phone has about 4,000 of them.

### Turn it around

Now the question that engineers really ask. I know what's in the battery, and I know how long
it must last. How much may I use?

Take away what you can't avoid. What's left, you may spend.

---

## Mission: A Lamp for the Night

Ines wants to find Dusty in the dark. Your program has the `drive()` function from Part 3
ready.

1. First Dusty drives to its shelter beside the big rock: **one second** at full power,
   `drive(255, 255)`, and then it stops.
2. Then its lamp on pin 13 flashes **once a second**, 19 times. The longer each flash, the
   better Ines sees it. But she also wants **half** of the battery left for the morning.

- For this test the night takes **20 seconds**, the drive included, and the battery holds
  **2,400** (current \* time, in seconds).
- The chip stays awake the whole time. Nothing else is turned on.

How long may each flash be? Calculate it, and don't forget the drive. Less than 150
milliseconds is too short, Ines won't see it.

**Expected result**

Dusty parks beside the rock. The lamp flashes as long as it can, and at the end half of the
battery is still there. Forget the drive in your sum, and there isn't enough left for the
morning.

```found-in
Everybody who builds something with a battery makes this calculation.
- satellite: A satellite flies through the shadow of the Earth, and has to live from its battery.
- watch: A watch with a small battery runs for years, because it uses nearly nothing.
- car: A car with the lights on all night may not start in the morning.
```
