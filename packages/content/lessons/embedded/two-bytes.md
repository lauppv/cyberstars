```message
Ines: Now ask it something useful. How fast does Dusty turn? The answer lies in drawers 1 and 2.
Omar: In two drawers? For one number?
```

A register holds one byte, and a byte ends at 255. The gyroscope wants to say things like
"1,204". So it cuts the number in two and puts one half in each drawer.

### Hundreds and ones

You can do this with normal numbers too. Take 47 and cut it in two digits, 4 and 7. To put
them together again, you say: the first one is worth ten times as much. 4 \* 10 + 7 = 47.

With bytes the first one isn't worth ten times as much, but 256 times. The bytes are called
the **high byte** and the **low byte**:

> number = high \* 256 + low

With bits it is even easier. You move the high byte eight places to the left, and put the
low byte in the free places:

```cpp run
void setup() {
  Serial.begin(9600);
  uint8_t high = 4;
  uint8_t low = 180;
  int number = (high << 8) | low;
  Serial.println(number);
  Serial.println(high * 256 + low);
}

void loop() {
}
```

You know `<<` and `|` from the eight answers in one byte. It's the same trick, only with
bigger pieces.

### Both at once

You ask for both bytes in one go. The gyroscope gives you drawer 1, and then moves on to
drawer 2 by itself:

```cpp
Wire.requestFrom(GYRO, 2);
uint8_t high = Wire.read();
uint8_t low = Wire.read();
```

Don't ask for them one by one. Between the two questions the number can change. Then you get
the high half of the old number and the low half of the new one, and together they are
something that never was.

And read them in two separate lines, as above. In `(Wire.read() << 8) | Wire.read()` nobody
promises you which one is read first.

### Tenths

One last step. This part doesn't send degrees, but **tenths** of degrees. 1,204 means 120.4
degrees per second. Many sensors do this, because it needs no point. Divide by 10.0, with
the `.0`.

---

## Mission: How Fast Does It Turn?

Dusty already turns on the spot to the right. **Twice a second**, send its turn rate in
degrees per second, with the part after the point. Only the number, one on each line.

The turn rate is in registers 1 (high byte) and 2 (low byte), in tenths of a degree.

**Expected result**

About 46. You measured this number once with a clock. Now Dusty feels it.

```found-in
Big numbers travel in small pieces, and somebody puts them together again.
- phone: The compass and the turn sensor of a phone send high and low bytes like this.
- camera: The brightness of each point in a good camera needs two bytes.
- speaker: Each tiny piece of a song on your phone is a number made of two bytes.
```
