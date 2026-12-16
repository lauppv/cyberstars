```message
Omar: Now I want to say how far. "DRIVE 120", and Dusty drives 120 centimetres. Without me counting on my fingers.
```

You can receive the whole line. But to the chip, `DRIVE 120` is only a row of nine signs.
The 120 in it isn't a number. It's a `1`, a `2` and a `0`, three little pictures. You have to
do two things: find out which order it is, and turn the pictures into a number.

### Comparing words

Two texts can't be compared with `==`. That would ask whether both lie at the same place in
memory, and they never do. There are functions for it:

- `strcmp(a, b)` is **0** when the two texts are the same
- `strncmp(a, b, 6)` looks only at the first 6 letters

The 0 surprises everybody. These functions tell you how big the difference is. No
difference, 0.

For `DRIVE 120` you need the second one. Only the beginning is fixed, `DRIVE` and a space,
six letters. What comes after it is different each time.

### From pictures to a number

`atoi` takes a text and gives you the number in it. The name means "ASCII to integer". But
it must start at the right place. The text `line` begins with a D, and that isn't a number.
The digits begin at box 6:

```cpp run
char order[] = "WAIT 350";

void setup() {
  Serial.begin(9600);
  if (strncmp(order, "WAIT ", 5) == 0) {
    int number = atoi(order + 5);
    Serial.println(number);
    Serial.println(number + 1);
  }
}

void loop() {
}
```

`order + 5` means "the same text, but start five letters later". The second line shows 351,
so now it is a real number that you can calculate with.

### Do it, then say so

In base it's good to know when Dusty has finished. So after each drive, let it say `Done`.
If Omar sends the next order while Dusty still drives, it waits in the box. There is room
for 64 letters.

---

## Mission: As Far as You Say

When a line `DRIVE` with a number comes, drive that many centimetres forward. Use the
wheels: one pulse is 4.08 centimetres. When Dusty stands still, send `Done`.

The part that collects the line is in your program already.

**Expected result**

`DRIVE 120` takes Dusty 1.2 metres ahead. Two orders, one after the other, are driven one
after the other.

```found-in
A word and a number: many machines are driven by such lines.
- printer: A 3D printer gets a file with thousands of lines like "G1 X120".
- factory: Machines that cut metal read their way from lines like these.
- drone: A drone for schools flies when you send it "up 50" over Wi-Fi.
```
