```message
Omar: Today Dusty decides by itself when to stop. A short drive, a slow one, but a real one!
Ines: I want a start button. Nobody moves before I'm out of the way.
```

Let's put together what you learned in this part:

- `pinMode(pin, INPUT_PULLUP)` gives the pin a quiet HIGH when nothing is joined to it.
- A button or a bumper pulls it to `LOW`, so LOW means pressed.
- `digitalRead(pin)` looks once, now. To notice something you have to look all the time.
- A change, HIGH to LOW, happens once for each press. Remember the last reading to find it.
- Real contacts bounce for a few milliseconds. Wait, then read again.
- A state, like "the light is on", lives in a variable outside `loop()`.

### Waiting for something

In this mission Dusty does things one after another: it waits for the button, then it
drives, then it waits for the rock. When the story has a clear order, you can write it in
that order, with a loop that does nothing except wait:

```cpp
while (digitalRead(BUTTON) == HIGH) {
}
```

In words: while nobody presses, stay here. The empty braces are not a mistake. The chip
asks the pin again and again, and goes on when the answer changes.

You can put such a story in `setup()`, since it happens only once, and leave `loop()`
empty. Or you can keep a state and do it in `loop()`. Both are right. Choose the one you
would understand better a month from now.

The bounce is not a problem when you wait for the **first** LOW: the first touch is
enough, and what comes after it doesn't matter.

---

## Mission: The First Drive

1. Dusty waits. The wheels stand still and the light is off.
2. When the button is pressed, it sends `Driving`, turns its light on, and rolls forward
   slowly.
3. When the bumper touches a rock, it stops the wheels, turns the light off, and sends
   `Touched a rock`.
4. After that it stays where it is.

The functions for the wheels are there for you. Use 9600 baud.

**Expected result**

Nothing moves before the press. Then Dusty drives with its light on, touches the rock,
and stops. Base reads two lines.

```found-in
Press to start, touch to stop: many machines work in this order.
- washing-machine: You press start, and the machine runs until a sensor says it is done.
- drill: A machine that makes holes goes down until it touches a switch, then up again.
- robot: A robot lawn mower starts with a button and turns when it touches a tree.
```
