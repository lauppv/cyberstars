```message
Ines: Tonight I want to film Dusty driving in the dark. With the button program, it drives and shines only while I hold the button, and I need both hands for the camera. Can it drive by itself, and can its light work like the lamp in my room?
```

You press a lamp's button once, and the light stays on. You press again, and it goes off.
The button is the same as before, it only goes up and down. So how does the lamp know
what to do this time?

### Remembering what you did

The lamp has to **remember** if it is on or off. The button can't tell it, because both
presses look exactly the same. In your program, this is one more variable outside
`loop()`:

```cpp
bool lightOn = false;
```

`bool` holds only `true` or `false`. A value like this, that says how things are right
now, is called a **state**. In the last lesson you remembered the state of the button.
Now you also remember the state of the light.

### Turning a value over

At each press the state changes to the other one. You could write it with an `if`, but
there is a shorter way. The `!` sign means "not", so this line turns `true` into `false`
and `false` into `true`:

```cpp
lightOn = !lightOn;
```

It looks strange the first time. Read it from right to left: take the state, turn it over,
and keep the result. Here it works on something else. Dusty looks left and right, one
after the other:

```cpp run
bool lookLeft = false;

void setup() {
  Serial.begin(9600);
}

void loop() {
  lookLeft = !lookLeft;
  if (lookLeft) {
    Serial.println("Looking left");
  } else {
    Serial.println("Looking right");
  }
  delay(1000);
}
```

One warning. If you turn the state over every time the button **is** pressed, it turns
over thousands of times during one press, and you end up with on or off by chance. The
state must change once for each press, at the edge. You already know how to find it.

---

## Mission: A Real Switch

`setup()` already calls `forward()`, one of the wheel functions at the bottom of your
program, so Dusty drives off by itself and keeps driving. The button is only for its
light now.

Make the button work like a lamp's switch. The light is off at the start. One press turns
it on, the next press turns it off, and so on. It changes at the moment the press starts,
and it doesn't matter how long the button is held. The wheels don't care about the
button: Dusty drives all the time.

**Expected result**

Dusty drives. Press: its light goes on and stays on. Press again: it goes off and stays
off.

```found-in
One button for on and off saves space and money, so it is everywhere.
- lamp: A desk lamp often has a single button that does both.
- headphones: One button on your headphones plays the music and stops it.
- phone: The button on the side turns the screen on, and the same button turns it off.
```
