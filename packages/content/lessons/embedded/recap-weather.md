```message
Omar: Tomorrow morning I want to open my computer and read the weather on Mars. From our own station! A station on wheels, that measures as it drives.
Ines: And if the battery is low, I want to hear only that, and Dusty parks. Everything else can wait.
```

You've met three sensors that don't say yes or no. This is what you know about them:

- `analogRead` gives 0 to 1023 for 0 to 5 volts.
- The part's paper tells you what a voltage means. Then you turn the rule round.
- If both numbers are whole, the part after the point is lost. Write `5.0`.
- An average makes a jumping number calm.
- A threshold turns a number into a decision. Two of them keep it from blinking and
  hopping.
- `map` goes from one ruler to another, and `constrain` puts up fences.

### Small functions, short loop

This program does more things than the ones before. If you write it all in `loop()`,
you'll lose your way. Make a small function for each question: `temperature()`,
`lightPercent()`, `batteryPercent()`. Test each one alone. Then `loop()` reads like a
list of what Dusty does.

### The important question first

In what order should the program ask? Ines said it: if the battery is low, nothing else
matters, not even the dark. So ask that first, and do the rest only if the answer is no.
Programs that save power, or save lives, look like this: first the question that can stop
everything.

### Numbers for the battery and the light

The battery is on A2 behind the divider: 675 is empty, 859 is full. For the light, 0 is
dark and 1023 is full sun. The temperature sensor gives 0.5 volts at 0 degrees, and 0.01
volts more for each degree.

---

## Mission: The Weather on Mars

Once a second:

Your program has the `drive()` function from Part 3 ready.

**If the battery is below 20%**, send only `Battery low`, stop the wheels, and keep the
LED off to save power.

**If not**, send one line with the light in percent and the temperature in degrees:

```text
Light: 62%, temperature: -19.2
```

And take care of the LED and the wheels, as in the storm: below **30%** light, stop and
turn the LED on. Above **40%**, turn the LED off and drive with `drive(200, 200)`.
Between them, change nothing.

**Expected result**

A weather line every second while Dusty drives. At dusk it stops and its LED comes on.
When the battery gets low, there is only one short message, no light, and Dusty stays
parked.

```found-in
Small stations like yours measure the weather all over the world.
- ship: Boxes that swim on the ocean send their weather by radio every hour.
- plant: A farmer's field can have a station that says when the plants need water.
- plane: Planes measure the air around them all the time and send it to the ground.
```
