```message
Omar: I wrote down a route for tomorrow: forward, right, forward. It is only three words. Why is your program forty lines long?
```

Because every move needs four lines: two directions and two speeds. And in those lines
you can't see the route any more. It's time to do what you did with the Morse code: hide
the pins in a function, and give it a name.

### One number for both questions

A motor has two questions, which way and how fast. But one number can answer both. Let a
number above zero mean forward, and a number below zero mean back. So 200 is fast
forward, -200 is fast back, and 0 is stop.

Then a move needs only two numbers, one for each side:

```cpp
drive(200, 200);     // forward
drive(-100, -100);   // slowly back
drive(0, 0);         // stop
```

Inside the function, for each side:

1. Is the number above zero? Then the direction is HIGH, else LOW.
2. The power has no minus. `abs(x)` gives you the number without its sign.

Let's build it for one side first:

```cpp run motors
#define LEFT_DIR 4
#define LEFT_SPEED 5

void leftSide(int speed) {
  speed = constrain(speed, -255, 255);
  digitalWrite(LEFT_DIR, speed > 0);
  analogWrite(LEFT_SPEED, abs(speed));
}

void setup() {
  pinMode(LEFT_DIR, OUTPUT);
  pinMode(LEFT_SPEED, OUTPUT);
  leftSide(150);
  delay(1000);
  leftSide(-150);
  delay(1000);
  leftSide(0);
}

void loop() {
}
```

`speed > 0` is either true or false, and that is the same as HIGH or LOW. So you don't
need an `if`.

### Keep it between the fences

What is `constrain` for? It keeps a number between two others. `constrain(300, -255, 255)`
gives 255. `analogWrite` knows only 0 to 255. If you give it 300, it doesn't complain, it
takes only the last eight bits of the number, and you get 44. You asked for more than full
speed, and Dusty goes slowly. Today you would never write 300. But soon these numbers
will come from calculations, and then it happens.

---

## Mission: Omar's Route

Write `drive(left, right)` for both sides. Then drive Omar's route with it:

1. forward for two seconds, with a power of 200
2. a quarter turn to the right, on the spot
3. forward again for two seconds, with a power of 200
4. stop

Don't forget the short stops between the moves. A power of 100 turns Dusty 46 degrees in
a second.

**Expected result**

Dusty drives an L: about 1.4 metres ahead, then the same to the right.

```found-in
Good programs hide the small details behind names that say what they do.
- drone: The pilot's program says "up" or "left", and a function works out four motors.
- gamepad: A game says "jump", and somewhere below, many small steps make it happen.
- robot: A robot arm is told where to go, not which motor has to turn.
```
