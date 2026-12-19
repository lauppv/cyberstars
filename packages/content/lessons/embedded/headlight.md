```message
Omar: A dust storm is coming. When it covers Dusty, the camera sees nothing, not even the rock right in front of it.
Ines: Then Dusty waits. It stops, and it turns its light on, so we can still find it. When the sun comes back, it drives on.
```

You can read how light it is. You can turn on a light, and you can stop the wheels. What
stands between them is a question that only you can answer: **when is it dark?**

The sensor won't tell you. It gives 400, then 350, then 300, and nowhere is there a sign
that says "from here on it is night". You have to draw a line yourself.

### A line between two worlds

Such a line is called a **threshold**, an old word for the piece of wood under a door. On
one side you are outside, on the other side you are inside. With a threshold, a number
turns into a decision:

```cpp run temperatureSensor temperature=-30
#define HEAT A1
#define COLD 46

void setup() {
  Serial.begin(9600);
}

void loop() {
  if (analogRead(HEAT) < COLD) {
    Serial.println("Very cold");
  } else {
    Serial.println("Not so bad");
  }
  delay(1000);
}
```

Where does the 46 come from? It is -27 degrees, put into the formulas of the last
lessons. You can also compare in degrees. But if you only need the decision, comparing
with the raw number is quicker, and nothing gets lost.

### How do you find the right number?

Measure it. Go to the place, read the sensor when you'd say "now it is dark", and write
down what it shows. For Dusty, Omar looked at the photos from the last storm and found:
below **300** you can't see the stones any more.

Give the number a name at the top of the program. If Omar changes his mind, you change it
in one place. And a person who reads your code sees `DARK`, and not a 300 that could be
anything.

---

## Mission: Wait Out the Storm

Your program has the `drive()` function from Part 3 ready. Make Dusty drive forward with
`drive(200, 200)`, and look at the light sensor about ten times a second:

- When the reading is below 300, stop the wheels and turn the LED on.
- When it isn't, turn the LED off and drive.

**Expected result**

The storm comes, and the sky goes dark. Dusty stops and its light comes on. The storm
passes, the light goes off and Dusty drives on.

```found-in
Somebody had to choose a number for each of these.
- lamp: Street lamps turn on by themselves when it gets dark.
- car: Many cars turn on their lights at the entrance of a tunnel.
- phone: A phone turns its screen darker in a dark room.
```
