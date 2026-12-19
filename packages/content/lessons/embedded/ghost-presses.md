```message
Omar: Who is pressing the button? Dusty's light goes on and off like crazy, and its wheels jump forward by themselves. There is a rock half a metre in front of it, and I can promise you that there is nobody on Mars.
Ines: I wrote a new version of the button program this morning. I was in a hurry. Maybe I broke something?
```

A rover that drives by itself is scary, and a little interesting. The button is fine. The
wire is fine. So why does Dusty feel presses that never happened?

### A pin that hangs in the air

In the last lesson you met a pin that isn't joined to anything. Let's look at it more
closely, because this is one of the most common problems in electronics.

A wire with nothing at its end is like a small antenna. It picks up a little electricity
from everything around it: from the motors, from the wires next to it, even from your
hand. So the pin reads HIGH, then LOW, then HIGH again, with no rule at all. We say that
the pin **floats**.

Here is a program that reads a floating pin ten times a second. Nothing is wired to
pin 11, and nothing ever changes there. Run it a few times:

```cpp run
void setup() {
  pinMode(11, INPUT);
  Serial.begin(9600);
}

void loop() {
  Serial.print(digitalRead(11));
  Serial.print(" ");
  delay(100);
}
```

Zeros and ones, by chance. If a program believes these numbers, it sees ghosts.

Now change the mode to `INPUT_PULLUP` and run it again. Only ones. The weak pull to 5
volts is enough to keep the pin quiet.

### How to find a bug like this

A bug that comes and goes looks hard, but it gives you a good clue: the program is
probably fine, and what it **reads** is not. So print what you read, before any `if`. If
the raw number is already wrong, stop looking at the rest of the program. The problem is
where the number comes from.

On Dusty's board you can even see it without printing. Watch the word next to pin 12
while the program runs.

---

## Mission: No More Ghosts

Here is Ines's program. Dusty should drive, with its light on, only while the button is
held, as in the last lesson. Find out why it drives by itself, and fix it before it hits
the rock. One line is enough.

**Expected result**

Nobody presses, and Dusty stands still with its light off. You press, and it drives until
you let go.

```found-in
A wire that ends in the air can confuse any machine.
- door: A door bell with a broken wire can ring by itself in the middle of the night.
- factory: Machines in a factory use pull-ups on the red stop button, to be sure of it.
```
