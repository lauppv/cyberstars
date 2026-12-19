```message
Omar: Dusty got through the storm! But in the evening there were small clouds of dust, and Dusty blinked at me the whole time. On, off, on, off. And it hopped like a rabbit: drive, stop, drive, stop. Is that a secret message?
```

No message. It's the line you drew. At dusk the light is **near** 300 for a long time.
Each little cloud pushes it under the line, and then it comes back over it: 305, 296,
303, 298. Each time, your program does exactly what you told it. It is right every time,
and it still looks silly.

An average makes it better, but not good. A cloud can stay for ten seconds.

### Once decided, wait for a good reason

Think of yourself in the evening. You turn on the lamp when it gets dark. A minute later
it gets a tiny bit lighter. Do you get up and turn it off? No. You wait until it is
**clearly** light again.

Dusty can do the same with two lines:

- below 300: stop, and turn the light **on**
- above 400: turn the light **off**, and drive
- between them: **leave it as it is**

The last line is the whole trick. Between 300 and 400 there is no single right answer. It
depends on where you come from. If it was day, it is still day. If it was night, it is
still night.

This is called **hysteresis**. The word is hard, and the idea is easy: once you have
changed your mind, you need a good reason to change it back.

Here is a heater that does it, with numbers in a list. Read the temperatures and follow
the decisions:

```cpp run
int degrees[] = {24, 21, 18, 20, 22, 21, 23, 20, 19};

void setup() {
  Serial.begin(9600);
  bool heating = false;

  for (int i = 0; i < 9; i++) {
    if (degrees[i] < 19) {
      heating = true;
    } else if (degrees[i] > 22) {
      heating = false;
    }
    Serial.print(degrees[i]);
    Serial.println(heating ? " degrees, heating" : " degrees, off");
  }
}

void loop() {
}
```

Look at 21. It is there twice, once with the heater off and once with it on. Between the
limits the program writes nothing, and so `heating` keeps its old value.

### How far apart?

As far as the disturbance is big. If the clouds move the number by 50, a gap of 20
doesn't help. If the gap is too big, Dusty waits for noon before it drives on. Here the
clouds change it by about 80, so 100 is a good gap.

---

## Mission: No More Hopping

Your program has the `drive()` function from Part 3 ready. Look at the light about ten
times a second:

- When the reading is below **300**, stop the wheels and turn the LED on.
- When it is above **400**, turn the LED off and drive with `drive(200, 200)`.
- Between them, change nothing.

**Expected result**

In the evening Dusty stops once and its light comes on. In the morning the light goes off
once and Dusty drives on, whatever the clouds do.

```found-in
Two limits keep machines calm, and people don't even notice them.
- fridge: A fridge starts to cool at one temperature and stops at a lower one.
- heater: A heater in a room works the same way, or it would click all day.
- fan: The fan of a computer starts at one heat and stops at a lower one.
```
