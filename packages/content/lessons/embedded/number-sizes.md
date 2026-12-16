```message
Omar: The newspaper wants to know how long Dusty's trip to Mars took, in seconds. Dusty says: minus 24448. Did we travel back in time?
```

The program was correct. The numbers were right too. And still the answer came out
wrong. Run it and see for yourself, with a smaller example:

```cpp run
void setup() {
  Serial.begin(9600);
  int steps = 300;
  int each = 200;
  int total = steps * each;
  Serial.println(total);
}

void loop() {
}
```

300 times 200 is 60000. Dusty says -5536.

### Every variable is a box with a size

A variable is a small box in the chip's memory, and a box holds only so much. Dusty's
chip has 2 kilobytes of memory for everything. Your phone has millions of times more.
So here the boxes are small, and an `int` holds less than you are used to:

| Type            | Holds                         |
| --------------- | ----------------------------- |
| `uint8_t`       | 0 to 255                      |
| `int`           | -32,768 to 32,767             |
| `unsigned int`  | 0 to 65,535                   |
| `long`          | about -2 billion to 2 billion |
| `unsigned long` | 0 to about 4 billion          |

What happens when a number is too big for its box? It starts again from the other end,
like the counter in an old car that goes from 99999 back to 00000. For an `int`, the next
number after 32,767 is -32,768. No error, no warning. The only clue is a strange answer.

`uint8_t` is the smallest one: one byte, no minus. You'll see it a lot from now on,
because many things on a chip fit in 0 to 255.

### The box for the answer is not enough

So let's use `long` for the total:

```cpp run
void setup() {
  Serial.begin(9600);
  int steps = 300;
  int each = 200;
  long total = steps * each;
  Serial.println(total);
}

void loop() {
}
```

Still -5536! Why? The chip first works out `steps * each`, and only then puts the answer
in `total`. Both numbers are `int`, so it works in an `int`. The answer is already broken
when it reaches the big box.

The fix is to make one of the **numbers** long, so the whole sum is done in a long:

```cpp run
void setup() {
  Serial.begin(9600);
  long steps = 300;
  int each = 200;
  long total = steps * each;
  Serial.println(total);
}

void loop() {
}
```

60000, at last. For a number written in the code, an `L` at the end does the same:
`300L * 200`.

---

## Mission: How Long Was the Trip?

Dusty's trip took 203 days. A day has 24 hours, an hour has 60 minutes, a minute has 60
seconds. Let Dusty work out the number of seconds and send it once, at 9600 baud:

```text
Trip: ... seconds
```

with the right number in place of the dots.

**Expected result**

One line with the true number of seconds. It has eight digits and no minus.

```found-in
Numbers that are too big for their box have caused real trouble.
- plane: In 2015, airlines were told to restart one plane at times: a counter was too small.
- rocket: In 1996 a rocket was lost after a number didn't fit in 16 bits.
- gamepad: In some old games, level 256 was broken because the level was kept in one byte.
```
