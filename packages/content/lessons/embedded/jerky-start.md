```message
Ines: I wrote the soft start in my own way, without your loops. It begins so nicely! And then, just when Dusty reaches full speed, it stops dead and begins again. And again. The tube is in pieces.
```

Ines's program grows the speed a little in every round of `loop()`. That is a fine idea,
and later in the course you'll see why it can even be better than a `for` loop. But look
at what she says: the trouble comes **just when Dusty reaches full speed**. Not before,
not at random, always at that moment.

When something breaks at one exact value, ask what is special about that value. What is
special about 255?

### The box is full

You have seen this box before. A `uint8_t` is one byte, and it holds 0 to 255. After 255
there is no more room, so it begins again. Run this and look at what comes after 250:

```cpp run
uint8_t level = 200;

void setup() {
  Serial.begin(9600);
}

void loop() {
  Serial.println(level);
  level = level + 10;
  delay(300);
}
```

250, then 4. The true answer is 260, but the byte has no place for it. It keeps what is
left after taking 256 away.

### Two ways out

A bigger box is one way. With an `int` the number goes on to 260, 270, 280. But then you
have another problem: you know what `analogWrite` does with a number above 255.

So the size of the box is only half of the story. Ask the better question: **should the
number grow at all when it is already at the top?** Think of filling a glass with water.
A bigger glass only gives you more time. At some point, you have to close the tap.

---

## Mission: Reach the Top and Stay

Here is Ines's program. Dusty should gain speed softly, reach full speed after about two
seconds, and **stay** there. You need to change only one line.

**Expected result**

The power climbs once, from 0 to 255, and stays at 255.

```found-in
A counter that starts again from zero has surprised many people.
- car: The counter of an old car goes from 99999 back to 00000.
- satellite: GPS counts 1,024 weeks, then starts from 0, and old devices show a wrong date.
- plane: One plane's computer had to be restarted every few months because of such a counter.
```
