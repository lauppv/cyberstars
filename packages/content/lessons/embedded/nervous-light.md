```message
Ines: I put your two limits in my own program, and it got worse! Before, it blinked when a cloud came. Now it blinks even when nothing happens at all.
```

Interesting. Two limits should make a light calmer. Ines's light is more nervous than
with one. The idea is the same, the numbers are the same, and the result is the opposite.

### Play the chip

When you don't see the mistake, don't stare at the code. Play it. Take a paper, choose one
value, and go through the program line by line, as the chip does. Write down what each
variable holds. Don't skip a line because you "know" what it does.

Which value should you choose? Not 100 and not 900, everything is clear there. Choose the
place where the trouble is. The light blinks at dusk, so take something between the two
limits, like 350.

Play two rounds of `loop()`. Start with the light off. What does the program do in the
first round? And in the second one, when the light is on?

Here is a program that plays with other numbers. It is also nervous:

```cpp run
bool open = false;

void setup() {
  Serial.begin(9600);
}

void loop() {
  int level = 50;
  if (open && level > 40) {
    open = false;
  } else if (!open && level < 60) {
    open = true;
  }
  Serial.println(open ? "open" : "closed");
  delay(400);
}
```

The level never changes, it is always 50. And still the door opens and closes without end.
The rule for closing is true, and the rule for opening is true too. Whatever the door
does, there is a rule that wants the other thing.

### What should be true between the limits?

Say it out loud: between the two limits, **no** rule should be true. Neither the one that
turns on, nor the one that turns off. Check this with both lines of your program and the
value 350.

---

## Mission: Calm It Down

Here is Ines's program. The LED should come on below 300 and go off above 400. Between
them nothing should happen. Find what is wrong and fix it.

**Expected result**

The light comes on once at dusk, and it stays on. When the light doesn't change, nothing
blinks.

```found-in
The same trouble shows up wherever two rules fight each other.
- door: A door that opens and closes again and again often has two sensors that disagree.
- heater: A heater and a cooler with bad limits can both work at the same time, for nothing.
```
