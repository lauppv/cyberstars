```message
Omar: Tomorrow I have only ten minutes with Dusty, and then Mars turns away from us. I'll send all my orders at once, and I want to know afterwards what it did.
```

Ten minutes, and no second chance. That's how real missions work: a list of orders goes up,
and a report comes down.

What you can use:

- Letters wait in a box for 64. `Serial.available` asks, `Serial.read` takes one.
- Collect them in an array until the newline comes. Leave room for the `'\0'`.
- `strcmp` is 0 when two texts are the same. `strncmp` looks at the first letters.
- `atoi` turns digits into a number. Check the number before you use it.
- Every line gets exactly one answer, always with the same words.
- I2C: address, register, request. Two bytes make one number.

### What happens when nobody reads?

While Dusty drives, your program waits in a `while` and doesn't read. The next orders wait in
the box. With 64 places, there is room for five or six short ones. If more come, the last
letters are lost, and nobody tells you. For today's list the box is big enough. But keep the
number in mind.

### Turning

You have learned two ways to turn by a quarter: with the clock, and with the wheels. Take the
one that you trust. With the wheels it's 17 pulses for each side, and Dusty rolls on for
about one of them.

---

## Mission: The List of the Day

Dusty knows four orders:

- `DRIVE` and a number from **1 to 200**: drive that many centimetres forward
- `RIGHT`: a quarter turn to the right, on the spot
- `LEFT`: a quarter turn to the left, on the spot
- `REPORT`: answer with the centimetres driven forward since the start, all together, like
  `Driven: 140`

Good orders get an `OK` **when they are done**. `REPORT` gets only its own line. Everything
else gets an `ERROR`, and nothing moves.

**Expected result**

Dusty works through the list, says no to bad orders, and knows how far it has been.

```found-in
A list of orders, and a report at the end: far away, there is no other way.
- satellite: Satellites get their orders for the day when they fly over an antenna.
- ship: Robots that swim under the ice work through a list, because no radio gets there.
- tractor: A tractor without a driver gets its whole field as a list in the morning.
```
