```message
Omar: Dusty turns right with 46 degrees a second. And left with 6,507. Is that even possible?
Ines: It would be eighteen full turns in one second. I'd have found the wheels in another country.
```

To the right everything is fine. To the left it is nonsense. When only one side of something
is wrong, ask what is different about that side. For a gyroscope, right is above zero. And
left is **below** it.

### How does a chip write "minus"?

A byte has only 0 and 1. There is no minus sign in it. So the people who built computers
agreed on a trick. With 16 bits you can count from 0 to 65,535. They said: let's use the
upper half for the negative numbers. The biggest one, 65,535, shall mean -1. The one below
it means -2, and so on.

It's like an old counter in a car. If you could drive it backwards from 00000, it would
show 99999. One step before zero.

```cpp run
void setup() {
  Serial.begin(9600);
  uint16_t bits = 65535;
  int16_t withMinus = bits;
  Serial.println(bits);
  Serial.println(withMinus);

  bits = 65073;
  withMinus = bits;
  Serial.println(bits);
  Serial.println(withMinus);
}

void loop() {
}
```

Both variables hold exactly the same 16 bits. Nothing is converted, nothing is lost. Only
the **type** says how to read them. One says "all these are big numbers". The other says
"the upper half is below zero".

### The little u

In the names of the types, the `u` at the beginning stands for "unsigned", without a sign.
`uint16_t` has no minus. `int16_t` has one.

The gyroscope sent the right bits. It said -46.3, as well as it could. Somebody on our side
read it with the wrong glasses.

---

## Mission: Left Is Below Zero

Here is the program. Dusty turns to the right for two seconds, then to the left. It should
send the right turn rate for both. One letter too much is enough to break it. Fix it.

**Expected result**

About 46 to the right, and about -46 to the left.

```found-in
The same bits can mean different things, and the type decides.
- thermometer: A thermometer with this bug jumps to 6,553 degrees when it starts to freeze.
- plane: The height of a plane can be below zero, at an airport near the Dead Sea.
```
