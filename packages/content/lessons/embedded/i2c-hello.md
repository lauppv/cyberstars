```message
Ines: I built in something new, and I'm very proud of it. It feels when Dusty turns, and it feels when it leans. It only has two wires, and it speaks its own language.
Omar: Before Dusty drives off with it, can it check that the part is really there? Last week a wire came loose, and nobody noticed for a whole day.
```

The new part is a **gyroscope**. Your phone has one. That's how a phone knows which way
you hold it.

```wiring
A4 <-> SDA
A5 -> SCL
```

The sensors you know answer with a voltage or with a pulse. This one is a small computer
itself. You ask it a question in numbers, and it answers in numbers. The language is called
**I2C**, and many parts speak it: clocks, displays, compasses.

### One street, many houses

I2C needs only two wires, and many parts can hang on the same two. So how does one know that
you mean it and not its neighbour? Each part has an **address**, like a house in a street.
You call the address, and only the one who lives there answers. Dusty's gyroscope lives at
`0x42`.

The `0x` says that this number is written in **hexadecimal**, a way to count with 16 digits,
where A to F come after 9. Engineers love it, because two such digits are exactly one byte.
For you it's only another way to write a number. `0x42` is 66.

Let's walk down the whole street and ring at every door:

```cpp run gyro
#include <Wire.h>

void setup() {
  Serial.begin(9600);
  Wire.begin();

  for (int address = 1; address < 127; address++) {
    Wire.beginTransmission(address);
    if (Wire.endTransmission() == 0) {
      Serial.print("Somebody lives at 0x");
      Serial.println(address, HEX);
    }
  }
}

void loop() {
}
```

`Wire` is the library for I2C. `endTransmission` gives you 0 when somebody has answered.
When a new part doesn't work, this little program is the first thing an engineer runs. If
nobody answers, the wire is wrong, and you can stop looking in your code.

### A cupboard with drawers

Inside the part, the numbers lie in **registers**. You know the word from the pins. Think of
a cupboard with numbered drawers. In drawer 1 lies how fast Dusty turns, in drawer 7 how far
it leans. You say which drawer you want, and then you ask for what is in it:

```cpp
Wire.beginTransmission(0x42);   // I'm talking to you
Wire.write(0x01);               // drawer 1, please
Wire.endTransmission();

Wire.requestFrom(0x42, 1);      // now give me one byte
int value = Wire.read();
```

The same five lines work for every I2C part in the world. Only the address and the drawer
change. Best make a function of them.

### Who are you?

Drawer 0 is special in many parts. It holds a fixed number that never changes, a kind of
name tag. In the papers it is called `WHO_AM_I`. Why would you read something that never
changes? Because you know what must come out. If it's right, then the wires, the address
and your code are right too. It's the "Hello, base" of every new part.

And if a wire is loose? Then nobody answers, and the byte you read is `FF`, all eight bits
at 1. That's no name tag. A careful rover checks before it moves.

---

## Mission: Who Are You?

Your program has the `drive()` function from Part 3 ready.

Read register **0** of the gyroscope and send what is in it, once, in hexadecimal:

```text
Gyro: 52
```

`Serial.println(x, HEX)` writes a number in hexadecimal. Ines's papers say that the name
tag of her gyroscope is `0x52`, the `NAME_TAG` at the top of your program.

- If you read the name tag, Dusty drives off with `drive(200, 200)`.
- If you read anything else, a wire is loose, and Dusty stays where it is.

**Expected result**

The name tag of Ines's gyroscope, and Dusty drives off. With a loose wire it says `FF` and
doesn't move.

```found-in
I2C connects the small parts inside almost everything with a screen.
- phone: In a phone, sensors for light, turning and the compass share a few wires.
- watch: A clock chip keeps the time over I2C, also when the watch is asleep.
- tv: A computer asks a new screen who it is, over two wires like these.
```
