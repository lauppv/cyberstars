```message
Omar: I told Dusty to drive 7200 millimetres, to the foot of a big rock, and to work out by itself how long that takes. It said: "Driving for -9 ms". Then it never stopped, and it hit the rock!
Ines: Minus nine milliseconds? Did it plan to arrive before it left?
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

## Mission: Stop at the Rock

The big rock is 7200 millimetres ahead, and Dusty drives 900 millimetres every second, so
every 1000 milliseconds. How long must it drive? In milliseconds:

```text
7200 × 1000 ÷ 900
```

Multiply first, then divide. In whole numbers, 1000 ÷ 900 is just 1, and the rest would be
lost.

Let Dusty work it out from these three numbers, and send the answer once, at 9600 baud:

```text
Driving for ... ms
```

with the right number in place of the dots. Then drive forward for that long, and stop.
The wheel functions from the first lessons are at the bottom of your program.

**Expected result**

One line with the true number of milliseconds, with no minus. Dusty drives to the foot of
the rock and stops in front of it.

```found-in
Numbers that are too big for their box have caused real trouble.
- plane: In 2015, airlines were told to restart one plane at times: a counter was too small.
- rocket: In 1996 a rocket was lost after a number didn't fit in 16 bits.
- gamepad: In some old games, level 256 was broken because the level was kept in one byte.
```
