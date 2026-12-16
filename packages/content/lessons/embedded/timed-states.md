```message
Ines: When I park my car badly, I do three things. I go back a little, I turn the wheel, I try again. Dusty only does the third one.
```

In the last lesson every state ended because something happened: a press, a rock. But
"go back a little" has no such sign. It is simply over after a while. So this state needs
to know **when it began**.

You already have everything for it. A clock, and the small subtraction: now minus then.

### Remember when you came in

Each time Dusty goes into a new state, write down the time. In the state, ask how long
you've been there:

```cpp run led
#define LED 13

enum State { SHORT, LONG };
State state = SHORT;
unsigned long since = 0;

void go(State next) {
  state = next;
  since = millis();
}

void setup() {
  pinMode(LED, OUTPUT);
}

void loop() {
  unsigned long here = millis() - since;

  switch (state) {
    case SHORT:
      digitalWrite(LED, HIGH);
      if (here >= 200) go(LONG);
      break;

    case LONG:
      digitalWrite(LED, LOW);
      if (here >= 1500) go(SHORT);
      break;
  }
}
```

Look at the function `go`. It does two things that always belong together: it changes the
state, and it starts the stopwatch. If you write them apart, one day you'll forget the
second one, and a state will be over before it began. With `go` you can't forget.

Why not just `delay(1500)`? Because in here, `loop()` still runs. You can blink, listen to
the button and look for rocks, in every state. With `delay` you couldn't.

### One more state than you think

When you plan a movement, put in the pauses too. Dusty drives forward, and you tell it to
go back. The wheels would have to turn round in a moment. You know that this is bad for
them. But do you need a separate state for it? Look at your drawing and decide. A short
state called `STOPPING` costs you three lines.

---

## Mission: Back Off and Turn

Make Dusty drive by itself in a place with rocks:

1. **driving**: forward with a power of 150, until a rock is nearer than **35
   centimetres**
2. **backing**: back with a power of 150, for **one second**. The LED is on, as on a truck.
3. **turning**: on the spot to the right, with a power of 100, for **1957 milliseconds**.
   That is a quarter turn. The LED is off again.
4. and then back to driving

**Expected result**

Dusty drives to a rock, backs off with its light on, turns to the right, and drives on.

```found-in
Many machines go through a list of states, each with its own time.
- lamp: Yellow lasts about three seconds, whatever the cars are doing.
- robot: When a robot vacuum touches a wall, it backs off, turns, and goes on.
- washing-machine: Spin for ten minutes, then go on to the next step.
```
