```message
Omar: There is dust in the air today, and Dusty's light numbers jump like a frog. 620, 380, 540. Which one should I believe?
Ines: And Dusty jumps with them. It drives as fast as the light allows, so now it goes fast, slow, fast, like a car with a beginner at the wheel.
```

None of them, and all of them. Each number is true, for one tiny moment. A grain of dust
flew over the sensor, and the number fell. A moment later the sun was back.

What you want to know isn't this moment. You want to know how light it is **today**. If
you ask one person how tall people are in your school, you may get a very strange answer.
If you ask twenty, the strange ones don't matter so much any more.

### The average

Add up all the readings, and divide by how many there are. A reading that is too high and
one that is too low cancel each other out.

You need a variable that starts at 0 and grows with each reading. Here are five throws of
a dice. `random(1, 7)` gives a number from 1 to 6:

```cpp run
void setup() {
  Serial.begin(9600);

  int sum = 0;
  for (int i = 0; i < 5; i++) {
    int dice = random(1, 7);
    Serial.println(dice);
    sum = sum + dice;
  }

  Serial.print("Average: ");
  Serial.println(sum / 5.0);
}

void loop() {
}
```

If you throw it five times, the average can be anything between 2 and 5. If you throw it
a hundred times, it'll be near 3.5. Change the number in the loop and see. More throws
give a calmer answer.

### Two things to watch

**Give the readings time.** `analogRead` needs only about a tenth of a millisecond. If
you read twenty times with no pause, all twenty fall in the same moment, under the same
grain of dust. You asked twenty times, but always the same person. Spread them over a
second.

**Watch the box.** A reading can be 1023. Twenty of them make 20,460, and that fits in an
`int`. And a hundred? You know where this goes. When you add up many readings, take a
`long`.

---

## Mission: A Calm Number

Your program has the `drive()` function from Part 3 ready. Again and again:

- take **20 readings** of the light, 50 milliseconds apart
- send their average. Only the number, one on each line.
- drive forward with the average divided by 4, the same on both sides, as in the first
  lesson with the light sensor

**Expected result**

About once a second you get a number. The light jumps between 350 and 670, and still your
numbers stay close to 512. Dusty rolls on at an even speed, half its power, whatever the
dust does.

```found-in
Averages are everywhere, because nothing in the real world stands still.
- scale: A kitchen scale measures many times and then shows you one number.
- heart: A watch counts your heartbeats over many seconds before it says how fast it is.
- phone: A phone adds up many pictures taken in the dark to make one good photo.
```
