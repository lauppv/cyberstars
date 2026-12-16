```message
Ines: I had a bad dream last night. Dusty lay on its back like a beetle, and its wheels turned in the air. There is nobody up there to turn it over.
```

On a steep slope the danger is real. If Dusty leans more than **30 degrees**, it falls over,
and that's the end of the mission. So it should notice early, while it can still stop.

The gyroscope feels not only how fast Dusty turns. It also feels how it leans, in two
directions:

```text
pitch:  nose up is above zero, nose down is below        registers 0x07 and 0x08
roll:   right side down is above zero, left side down    registers 0x09 and 0x0A
        is below
```

Stand up and try it. Lean forward and back, that's pitch. Lean to the side, that's roll. You
can fall in each of these directions, so Dusty has to watch both.

### Four bytes in one go

The four registers lie next to each other. You say where to begin, ask for four bytes, and
the part walks from drawer to drawer. Then you put each pair together:

```cpp run gyro
#include <Wire.h>

#define GYRO 0x42

int readNumber() {
  uint8_t high = Wire.read();
  uint8_t low = Wire.read();
  return (high << 8) | low;
}

void setup() {
  Wire.begin();
  Serial.begin(9600);
}

void loop() {
  Wire.beginTransmission(GYRO);
  Wire.write(0x03);
  Wire.endTransmission();
  Wire.requestFrom(GYRO, 4);
  int pitchRate = readNumber();
  int rollRate = readNumber();

  Serial.print(pitchRate / 10.0);
  Serial.print(" ");
  Serial.println(rollRate / 10.0);
  delay(500);
}
```

This one reads the two values before them: how **fast** Dusty leans over. It stands still on
flat ground, so both are near zero. Near, not exactly. There is always a little noise.

`readNumber` takes the next two bytes, whatever they are. Call it twice, and you have two
numbers. The small function saves you from writing the same shift four times.

### Where is the limit?

Not at 30. When you turn off the wheels, Dusty rolls on a bit, and the slope may get
steeper there. Leave yourself room. 15 degrees is a good limit. And it doesn't matter in
which direction it leans, so compare the number without its sign. You know the function for
that.

Compare in tenths if you like: 15 degrees are 150.

---

## Mission: Careful on the Hill

Dusty drives forward with a power of **100**. As soon as it leans more than **15 degrees**,
in any direction, it stops and stays there. On gentle slopes it must drive on.

Look at least ten times a second.

**Expected result**

Dusty climbs gentle hills and stops on the steep ones, long before it can fall.

```found-in
Many machines feel which way is down.
- phone: A phone turns its picture when you turn it on its side.
- tractor: A tractor warns its driver when the field is too steep.
- drone: A drone feels hundreds of times a second if it leans, and corrects it.
```
