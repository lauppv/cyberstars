```message
Omar: Great photo of the rock! But a heartbeat can't tell me much. Is Dusty hot? Did it land on its wheels? Can it send us words?
Ines: It has a radio. But now it stands right in front of that rock, and the rock is between Dusty and our station. A radio can't talk through stone. It has to back out of the rock's shadow first.
```

A light can only be on or off. For words and numbers, Dusty has a radio, and the chip
talks to it over two pins that you see here:

```wiring
1 -> RX
0 <- TX
```

The chip sends on pin 1 and listens on pin 0. On your desk at home it would be the same:
the board would send its words to your computer over the USB cable.

### One letter after another

How do you send a word over a single wire? One piece at a time. Every letter is a small
number, and the chip sends that number bit by bit, HIGH or LOW, very fast. This way of
talking is called **serial**: one thing after the other, in a row.

The two sides must agree on the speed, or the other one reads nonsense. The speed is
called the **baud rate**, and it says how many bits go over the wire in a second. A very
common one is 9600. That is about 960 letters a second.

You don't have to send the bits yourself. `Serial` does it for you:

```cpp run
void setup() {
  Serial.begin(9600);
  Serial.println("Testing the radio");
  Serial.println("One, two, three");
}

void loop() {
}
```

Run it, and you'll see the two lines appear under the code, in the **serial monitor**.
That is what base reads. Now line by line:

- `Serial.begin(9600)` turns the radio line on and sets the speed. It goes in `setup()`,
  once, before you send anything.
- `Serial.println("...")` sends the text and then moves to a new line. The `ln` at the
  end is short for "line".

Two lines of code worth a question each. What if you forget `Serial.begin`? Try it: take
that line out and run the example again. The program works, there is no error, and not
one letter arrives. The radio was never turned on. When base is silent, look for this
line first.

And what if you put `println` in `loop()`? Try that too. You'll get the same words again
and again, as fast as the wire can send them. Things you want to say once belong in
`setup()`.

The same goes for the wheels. A drive you want once belongs in `setup()` too. In `loop()`,
Dusty would drive, stop for a blink of an eye, and drive again, forever.

---

## Mission: The First Words

First, get out of the rock's shadow: Dusty backs up for **two seconds**, then stops. You
already know how to drive for a while: start the wheels, wait, stop them. The wheel
functions from the first lessons are at the bottom of your program. Another rock lies a few
metres behind Dusty, so two seconds is enough.

Then send Dusty's first message, at 9600 baud, only once:

```text
Hello, base. This is Dusty.
```

Every letter counts: the capital letters, the comma and the two dots.

**Expected result**

Dusty backs away from the rock and stops. The serial monitor shows the message one time,
on a line of its own.

```found-in
Serial is one of the oldest ways for machines to talk, and it is still everywhere.
- printer: The printer that makes your receipt in a shop often gets its text over serial.
- satellite: A GPS receiver sends your position as lines of text, many at 9600 baud.
- router: Engineers talk to a broken internet router over a serial line inside it.
```
