```message
Ines: Bad news, the radio will be off for an hour while I test it. Can Dusty still tell us that it is fine?
Omar: My grandfather was a sailor. He sent whole letters with a lamp!
```

Omar is talking about **Morse code**. Long before radio could carry a voice, people sent
words as short and long signals. Every letter has its own pattern. An S is three short
ones, an O is three long ones. A light is all you need.

### The same four lines, again and again

A letter like S has three flashes. Written the way you know, that is twelve lines, and
all of them say the same thing. A word would take a hundred. Nobody wants to read that,
and nobody wants to fix it when one number is wrong.

In C you would write a function, and you can do the same here. A function can hold
`digitalWrite` and `delay` like any other code:

```cpp run led
#define LED 13

void flash(int howLong) {
  digitalWrite(LED, HIGH);
  delay(howLong);
  digitalWrite(LED, LOW);
  delay(200);
}

void setup() {
  pinMode(LED, OUTPUT);
  flash(200);
  flash(200);
  flash(200);
}

void loop() {
}
```

This is the letter S. `flash` does the work with the pin, and the rest of the program
says only what we care about: short, short, short. If you need a light on another pin one
day, you change one place.

Notice that `flash` also waits a little **after** the light goes off. Without that, three
flashes would look like one long one.

### Two kinds of pause

Morse needs two different pauses. Between the flashes of one letter it is short. Between
two letters it is longer, or nobody can tell where one letter ends and the next begins:

```signal
caption: E is one short flash, T is one long flash. The longer pause says: new letter
LED: HIGH [200ms], LOW [600ms], HIGH [600ms], LOW 200ms
```

Look at the pause after the E: it must be 600 milliseconds in all. But `flash` has already
waited 200 of them. How many are left for you to add?

---

## Mission: A Word in Light

Send the word **OK** with Dusty's light, once, right after the start:

- O is long, long, long
- K is long, short, long

A short flash lasts 200 milliseconds, a long one 600. There are 200 milliseconds of dark
between two flashes of a letter, and 600 between the two letters. After the word, the
light stays dark.

**Expected result**

Three long flashes, a pause, then long, short, long. After 4.6 seconds the word is over.

```found-in
Morse code is old, but it still has its uses.
- ship: Ships still carry signal lamps, for days when the radio must stay quiet.
- plane: Radio stations that guide planes send their short name in Morse code.
- phone: Some phones can be typed on in Morse, by people who can't use a keyboard.
```
