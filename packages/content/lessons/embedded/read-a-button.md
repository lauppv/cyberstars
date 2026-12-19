```message
Ines: There is a button on Dusty's back. I used it for tests here on Earth: Dusty drove only while I held it, so it could never run away from me. Could you make it work like that again? If it works in the simulator, I'll know that the wire survived.
```

Until now Dusty only talked and drove. It turned a light on, sent words and drove where
your program told it, without looking. Today it listens for the first time. A button is
the simplest sensor there is: it is pressed, or it is not.

```wiring
12 <- OUT
13 -> +
```

### What does a button do?

Inside a button there are two pieces of metal. When you press, they touch, and
electricity can go through. When you let go, they come apart. That's all.

Dusty's button sits between pin 12 and **ground**, the place with 0 volts. So when you
press it, pin 12 is joined to 0 volts. The pin reads `LOW`.

And when nobody presses? Then the pin is joined to nothing at all. It has no reason to be
LOW, and no reason to be HIGH either. We have to give it one. The chip has a small helper
inside for exactly this: a weak connection to 5 volts, called a **pull-up**. It pulls the
pin up to HIGH when nothing else is there. The button is much stronger, so a press wins.

You turn the helper on with the mode of the pin:

```cpp
pinMode(BUTTON, INPUT_PULLUP);
```

So remember it like this, because it feels upside down at first:

| The button is | The pin reads |
| ------------- | ------------- |
| pressed       | `LOW`         |
| not pressed   | `HIGH`        |

### Reading the pin

`digitalRead(pin)` looks at the pin **right now** and gives you `HIGH` or `LOW`. Run this
one, and hold the button on the board with your mouse while it runs:

```cpp run button 20s
#define BUTTON 12

void setup() {
  pinMode(BUTTON, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  if (digitalRead(BUTTON) == LOW) {
    Serial.println("Somebody is pressing");
  } else {
    Serial.println("Nobody is here");
  }
  delay(500);
}
```

The chip can't wait for a button by itself. It looks once, and goes on. To notice a
press, it has to look again and again, and that is what `loop()` is for. Here it looks
twice a second. Press very quickly between two looks, and Dusty misses it.

---

## Mission: Hold to Drive

Make the button drive Dusty. While somebody holds the button, Dusty drives forward and
its LED is on, so everybody can see that it moves. As soon as they let go, Dusty stops and
the LED goes off.

The wheel functions from the first lessons are at the bottom of your program:
`forward()` and `stop()` are all you need. A rock lies ahead. Hold the button to drive
up to it, and let go in time.

Should there be a `delay` in this program? Think about what the wheels do while the chip
waits.

**Expected result**

Dusty follows your finger: it drives with its light on while you press, and it stands
still with its light off when you don't.

```found-in
Buttons that work only while you hold them are all around you.
- car: A car's horn makes a sound only while you press it.
- fridge: A fridge door presses a hidden button, and the light goes off when it closes.
- drill: A drill stops as soon as you let go, so nobody gets hurt.
```
