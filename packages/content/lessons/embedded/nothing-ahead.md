```message
Omar: I asked Dusty to turn until it hears a rock, so I can study the rock. It didn't turn at all! It wrote that there is a rock at 651 centimetres. I looked at the photos for an hour. There is nothing there, only sand up to the sky!
```

What does the sensor say when there is nothing to hear? You shout over an empty field,
and no voice comes back. You can wait and wait. At some point you have to say: nothing
there.

### The answer that means "no answer"

Dusty's sensor hears a rock up to about **4 metres**. If no echo comes back, it waits for
38 milliseconds and then gives up. But it has only one way to answer, the length of the
pulse on `ECHO`. So it sends a pulse of 38 milliseconds:

```signal
caption: A real echo, and the long pulse that means "I heard nothing"
step: A rock at 2 metres
ECHO: LOW 1ms, HIGH [11.6ms], LOW 30ms
step: Nothing within 4 metres
ECHO: LOW 1ms, HIGH [38ms], LOW 3.6ms
```

Your `distance()` does its calculation as always, 38000 / 58, and you get about 650. It
looks like a distance, and it isn't one. It is a code for "nothing".

Many sensors do this. They have one special number that means something else than all the
others. It is written in their papers, and whoever doesn't read them finds rocks at 651
centimetres.

### Say what you mean

So check for the special answer before you use the number. The sensor can't measure more
than 400 centimetres, so everything above that is "nothing":

```cpp
if (cm > 400) {
  // nothing ahead
}
```

The order of the questions matters. First "do I have an answer at all?", and only then
"what does it say?".

Is "nothing ahead" good news? For Dusty it is, the way is free. But be careful. It means
"I **heard** nothing". A rock with a sloping side can send the sound up into the sky, and
then the sensor hears nothing, and the rock is still there.

---

## Mission: Rock or Nothing

Omar wants a rock to study. Dusty turns on the spot until it hears one. Twice a second,
look ahead and:

- when there is nothing within 4 metres, send `Clear` and turn with `drive(60, -60)`
- when there is something, stop with `drive(0, 0)` and send `Rock: 120 cm`, with the
  measured distance

Send the first line right at the start. `distance()` and `drive()` are in your program
already.

**Expected result**

Over the empty sand Dusty writes `Clear` and keeps turning. As soon as a rock is in front
of it, it stops and writes how far the rock is.

```found-in
A special value that means "no value" is common, and easy to forget.
- thermometer: A weather station with a broken wire may report 85 or -127 degrees.
- heart: A watch shows two lines in place of a number when it can't feel your pulse.
- phone: A missing date in a phone often turns into 1 January 1970.
```
