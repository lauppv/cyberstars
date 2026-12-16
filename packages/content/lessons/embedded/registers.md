```message
Ines: I have a new part that measures with a flash of light. The flash must be shorter than a millionth of a second. I tried digitalWrite, and the part only laughed at me.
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
bit of port B:     5    4    3    2    1    0
pin:              13   12   11   10    9    8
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

### Should you always write like this?

No. `digitalWrite(LED, HIGH)` says what it means, and it works on other chips too. Use
registers when you need the speed, or when there is no function for what you want. In the
next lesson there won't be one.

---

## Mission: The Shortest Flash

Let the LED pin flash **10,000 times a second**. Each flash is shorter than one
**microsecond**. So: on, at once off again, and then a pause of about 100 microseconds.

Look at the scope. You can make the picture wider and narrower with its buttons.

**Expected result**

Every 100 microseconds there is a needle on the scope, so thin that you have to look for
it.

```found-in
When it has to be very fast, engineers go down to the registers.
- car: A laser that looks for other cars sends flashes of a few billionths of a second.
- tv: The picture on a screen is made by pins that change millions of times a second.
- drone: The motors of a drone get very short pulses that must be exact.
```
