```message
Omar: My route has three steps: forward, turn right, forward. Dusty does the turn, and then it drives. Where is my first step? I'm sure I wrote it!
```

You did, it's in the program. And the strange thing is that Dusty does execute that line.
Put a `Serial.println` in it, and you'll see it running. It drives forward. For a few
millionths of a second.

### The slide

A `switch` is a bit like a tall slide in a playground with a door on every floor. The
state tells you at which door you get on. But then you slide down, past all the other
doors, to the bottom. Unless somebody stops you.

Look at this small program. The state is 1, and it never changes:

```cpp run
void say(int floor) {
  switch (floor) {
    case 1:
      Serial.println("first floor");
    case 2:
      Serial.println("second floor");
      break;
    case 3:
      Serial.println("third floor");
      break;
  }
}

void setup() {
  Serial.begin(9600);
  say(1);
}

void loop() {
}
```

We asked only for the first floor, and we got two lines. After `case 1` the chip simply
goes on with the next line, and the next line is in `case 2`. The word `case` is only a
sign at the door. It doesn't stop anybody.

What stops it is the word you learned two lessons ago.

### Why is it made like this?

Sometimes it's useful. If two states should do the same, you can write them one above the
other, with nothing between:

```cpp
case WAITING:
case ARRIVED:
  drive(0, 0);
  break;
```

But most of the time it's a mistake, and one that hides well. The program builds. There is
no error. The first step runs and is undone by the second one before the wheels can even
feel it. **The last one who speaks wins.**

---

## Mission: All Three Steps

Here is Omar's route: forward for two seconds, a quarter turn to the right, forward for two
seconds, and stop. Dusty skips the first step. Add what is missing.

**Expected result**

Dusty drives an L: about one metre ahead, then one metre to the right.

```found-in
One missing word can skip a whole step, and only a test will show it.
- phone: In 1990 one wrong break in a switch blocked millions of phone calls in America.
- washing-machine: If a machine jumped over "pump out", you'd open the door to a lake.
```
