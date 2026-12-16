```message
Omar: Dusty writes "I drove two metres". I measured it on the photo. It is one! Is this rover lying to me?
Ines: It believes it. That's different.
```

Dusty says two metres, the ruler says one. Not 1.8 and not 1.3. **Exactly** half. A
mistake by exactly two, or by exactly ten, is a very good clue. A slipping wheel or a bad
number would give you something crooked. Two means that somewhere, something is counted
twice, or only half is counted.

You've met this once before. Do you remember the sound that goes to the rock and comes
back?

### What does a pulse look like?

Here the things that are counted are the pulses of a wheel. Look at two of them closely:

```signal
caption: Two pulses of a wheel. How many times does the pin change?
WHEEL: LOW 12ms, HIGH [6ms], LOW 18ms, HIGH [6ms], LOW 12ms
```

Two pulses, sure. But how many **edges** are there? Count them with your finger, up and
down.

### When does the bell ring?

When you set an interrupt, you say at which moment you want to be called. There are three
words for it:

- `RISING`: when the pin goes from LOW to HIGH
- `FALLING`: when the pin goes from HIGH to LOW
- `CHANGE`: each time when it changes, in either direction

None of them is wrong. `CHANGE` is useful when you want to know about both, for example to
measure how long a pulse is. But what you count must fit the number you multiply it with.
Dusty's 4.08 centimetres belong to one whole pulse.

---

## Mission: One Metre Is One Metre

Here is the program. Dusty should drive about two metres, and then send how many
centimetres it has driven. Find out why it counts everything twice. One word is enough.

**Expected result**

Dusty drives two metres, and it says so.

```found-in
Counting edges or counting pulses: it has confused many engineers.
- bike: If you put two magnets on a wheel and forget it, you are suddenly twice as fast.
- mouse: Some mice count all the edges on purpose, to feel smaller movements.
```
