```message
Ines: I have a new part that measures the ground with a flash of light. The flash must be shorter than a millionth of a second. I tried digitalWrite, and the part only laughed at me.
Omar: Then let it measure the way to the big rock. Dusty drives up slowly, and the bumper stops it there, as always.
```

`digitalWrite` is comfortable, and it is slow. It takes about four millionths of a second.
For a person that's nothing. But the chip could do it thirty times faster. What does
`digitalWrite` do in all this time? It looks up where the pin is, checks if it is used
for `analogWrite`, and more. It is polite.

Today you'll open the hood and turn the screw yourself.

### Pins live in bytes

Inside the chip, the pins are sorted in groups of eight, called **ports**. Pins 8 to 13
belong to port B. And each port has a few special bytes, the **registers**. They aren't
normal memory. Their bits are wired to the pins. Change the bit, and the pin changes.

```text
bit of port B:      5       4       3       2       1       0
pin:               13      12      11      10       9       8
on Dusty:         LED  button       -    echo    trig  bumper
```

For port B there are three of them:

- `DDRB` says if a pin is an output. 1 is output, 0 is input. This is what `pinMode` does.
- `PORTB` says if an output is HIGH or LOW. This is `digitalWrite`.
- `PINB` tells you what is on the pins now. This is `digitalRead`.

So all the functions you've used since the first lesson were only polite ways to change
these bits.

### You already know how

You have learned to touch one bit and leave the others alone, when you packed eight
answers into a byte. It's exactly the same here. Here is the LED, made to blink without
any of the old functions:

```cpp run led
#define LED_BIT 5

void setup() {
  DDRB |= (1 << LED_BIT);
}

void loop() {
  PORTB |= (1 << LED_BIT);
  delay(200);
  PORTB &= ~(1 << LED_BIT);
  delay(200);
}
```

`x |= y` is short for `x = x | y`, and `&=` in the same way.

Be careful to leave the other bits alone. `PORTB = (1 << 5)` would also turn on the LED.
But it would turn off everything else on this port in the same moment: the distance
sensor, the pull-up of the button, all of it.

The bumper sits on this port too, on bit 0. Its pull-up is a bit in `PORTB`: for an input,
a 1 there turns the pull-up on. That's all `INPUT_PULLUP` does. Write the whole byte, and
the pull-up is gone. The bumper's pin floats, reads noise, and Dusty feels rocks that
aren't there.

### Asking a pin

`PINB` holds all six pins at once. You ask about one of them as you asked about one answer
in the byte:

```cpp
if ((PINB & (1 << 0)) == 0) {
  // pin 8 is LOW: the bumper touches a rock
}
```

`PINB & (1 << 0)` keeps bit 0 and throws away the rest. It is 0 while the pin is LOW.

### Should you always write like this?

No. `digitalWrite(LED, HIGH)` says what it means, and it works on other chips too. Use
registers when you need the speed, or when there is no function for what you want. In the
next lesson there won't be one.

---

## Mission: The Shortest Flash

Your program has the `drive()` function from Part 3 ready, and the bumper on pin 8 with its
pull-up.

- Let the LED pin flash **10,000 times a second**. Each flash is shorter than one
  **microsecond**. So: on, at once off again, and then a pause of about 100 microseconds.
  Use the registers, and leave the other bits of port B alone.
- Drive slowly to the rock with `drive(70, 70)`.
- When the bumper touches, stop the wheels. Ask `PINB`, between two flashes. `BUMPER_BIT` in
  your program is the bumper's bit, 0.

Look at the scope. You can make the picture wider and narrower with its buttons.

**Expected result**

Every 100 microseconds there is a needle on the scope, so thin that you have to look for
it. Dusty crawls to the rock and stops when it touches. If you write the whole byte, Dusty
stops at once, in front of a rock that isn't there.

```found-in
When it has to be very fast, engineers go down to the registers.
- car: A laser that looks for other cars sends flashes of a few billionths of a second.
- tv: The picture on a screen is made by pins that change millions of times a second.
- drone: The motors of a drone get very short pulses that must be exact.
```
