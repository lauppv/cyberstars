```message
Omar: Dusty is rolling slowly up to a rock today, for a closer look. The radio is very slow, every letter counts. I only need to know three things: is Dusty awake, is the button pressed, is the bumper touching something. And only when one of them changes. Can you make it short?
```

Three yes or no questions. You could send three words, or three numbers. But there is a
much smaller way, and once you know it you'll see it in every chip.

### A number is a row of switches

A byte is made of eight **bits**, and each bit is 0 or 1. So a byte is not only a number
from 0 to 255. It is also a row of eight small switches:

```text
bit:    7 6 5 4 3 2 1 0
value:  0 0 0 0 0 1 0 1     which is the number 5
```

We count them from the right, and we start at 0. Bit 0 is worth 1, bit 1 is worth 2, bit 2
is worth 4, and each one is worth double the one before.

If we agree what each switch means, one byte can carry eight answers.

### Touching one switch only

How do you turn on bit 2 and leave the others alone? First you make a number that has
**only** bit 2 on. `1 << 2` takes a 1 and moves it two places to the left. This is called
a **mask**:

```text
1 << 0  is  00000001
1 << 2  is  00000100
```

Then there are three things you can do with it:

| You want to    | You write                     | In words                            |
| -------------- | ----------------------------- | ----------------------------------- |
| turn a bit on  | `status = status \| (1 << 2)` | keep all the bits, and add this one |
| turn a bit off | `status = status & ~(1 << 2)` | keep all the bits, except this one  |
| ask about it   | `if (status & (1 << 2))`      | look at this one only               |

Run it and follow the bits. `Serial.println(x, BIN)` shows a number as bits, without the
zeros in front:

```cpp run
uint8_t doors = 0;

void setup() {
  Serial.begin(9600);
  doors = doors | (1 << 3);
  Serial.println(doors, BIN);
  doors = doors | (1 << 0);
  Serial.println(doors, BIN);
  doors = doors & ~(1 << 3);
  Serial.println(doors, BIN);
  if (doors & (1 << 0)) {
    Serial.println("Door 0 is open");
  }
}

void loop() {
}
```

Why not write 8 in place of `1 << 3`? You can, it is the same number. But `1 << 3` says
"bit 3" to everyone who reads it, and 8 makes them think.

---

## Mission: A Very Short Report

`setup()` already calls `driveSlowly()`, the wheel function from the bumper lesson, so
Dusty rolls slowly toward a rock. Build one byte, `status`, with three answers in it:

- bit 0 is 1 while the button is pressed
- bit 1 is 1 while the bumper touches something
- bit 2 is always 1, it says that Dusty is awake

Read the button and the bumper about fifty times a second, with `delay(20)` at the end of
`loop()`, and build `status` new each time. Not faster: the button bounces, and a program
that looks all the time sees every jump of the metal and sends numbers nobody pressed.
Then:

- Ask bit 1 of `status`, as the table shows. When it is 1, call `stopWheels()`.
- Send `status` as a normal number, on a line of its own, but only when it is different
  from the last number you sent.

Keep the last number you sent in a variable outside `loop()`, as you kept the button's
last reading in the switch lessons. Start it at 0. `status` is never 0, because bit 2 is
always on, so the first number goes out as soon as Dusty starts.

**Expected result**

`4` while Dusty rolls, `5` while the button is pressed, `6` when the bumper touches the
rock and Dusty stops, and `7` when both happen. Each number comes once, when it changes.

```found-in
Packing yes and no answers into bits saves space and time.
- car: The parts of a car tell each other which doors are open with single bits.
- gamepad: A gamepad sends all its buttons together, one bit for each.
- satellite: Far from Earth every bit costs power, so nothing is wasted.
```
