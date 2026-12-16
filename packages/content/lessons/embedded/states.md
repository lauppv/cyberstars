```message
Omar: When I press the button the first time, Dusty should start. When it has arrived, I can press as much as I want, it should stay. So the same button means different things?
```

It does. You know this from life. The same green button on a phone means "answer" while it
rings and "call" when it doesn't. What a button does depends on the situation.

You could solve it with variables: `started`, `arrived`, `waiting`. But soon you have
five of them, and nobody knows if `started` and `waiting` can both be true.

### States

Here is a cleaner way. Write down the situations Dusty can be in. These are its
**states**, and it is always in exactly one of them. Then write what makes it go from one
to the next:

```text
WAITING  --- button pressed --->  DRIVING  --- rock is near --->  ARRIVED
```

This small drawing is the whole program. Programmers call it a **state machine**, and they
really draw it on paper first. The code only writes down what the drawing says.

In C you give the states names with `enum`. The chip sees 0, 1, 2, and you see words. And
`switch` goes to the part of the code for the state you are in:

```cpp run button led 20s
#define BUTTON 12
#define LED 13

enum State { CLOSED, OPEN };
State state = CLOSED;

void setup() {
  pinMode(BUTTON, INPUT_PULLUP);
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
}

void loop() {
  switch (state) {
    case CLOSED:
      digitalWrite(LED, LOW);
      if (digitalRead(BUTTON) == LOW) {
        Serial.println("Somebody opens the door");
        state = OPEN;
      }
      break;

    case OPEN:
      digitalWrite(LED, HIGH);
      if (digitalRead(BUTTON) == HIGH) {
        Serial.println("The door closes");
        state = CLOSED;
      }
      break;
  }
  delay(20);
}
```

This is a fridge. It is closed, or it is open, and the light belongs to one of the two.
Hold the button, and the door is open.

### How to read it

Each `case` answers two questions: **what do I do in this state?** and **what takes me out
of it?** In `CLOSED`, nobody asks if the door closes, because it is closed already. Each
state cares only about its own things. That's why this stays simple when the program grows.

The `break` at the end of each part is important. It says: this state is finished, leave
the `switch`. You'll soon see what happens without it.

---

## Mission: Wait, Drive, Arrive

Dusty has three states:

- **waiting**: it stands still, and the LED is off. A press of the button starts it.
- **driving**: it drives forward with a power of 150. When a rock is nearer than 40
  centimetres, it has arrived.
- **arrived**: it stands still, and the LED is on. Now the button does nothing any more.

**Expected result**

Nothing moves until you press. Dusty drives to the rock, stops, and turns on its light.
Press again, and it stays where it is.

```found-in
When you know what to look for, you see states in every machine.
- washing-machine: Filling, washing, pumping, spinning, done. One after the other.
- phone: Ringing, talking, waiting. The same button does different things.
- lamp: Traffic lights have four states, and the order never changes.
```
