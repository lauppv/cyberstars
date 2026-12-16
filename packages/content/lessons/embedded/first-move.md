```message
Omar: No more borrowed functions! Today you drive Dusty yourself.
Ines: Be gentle with it. It is the only one we have up there.
```

Dusty has six wheels, three on each side. The three wheels on one side always turn
together, so for your program there are only two things to control: the left side and the
right side.

### Two questions for a motor

When you talk to a motor, you answer two questions. Which way? And how fast? So each side
has two pins:

```wiring
4 -> DIR
5 -> SPEED
7 -> DIR
6 -> SPEED
```

- `DIR` is the direction. `HIGH` means forward, `LOW` means back.
- `SPEED` is the power. `HIGH` means full speed, `LOW` means stop.

A motor needs much more electricity than a pin can give. If you joined it straight to the
chip, the chip would burn. So between them sits another part, a **motor driver**. Your
pins only tell it what to do, and the driver gives the motor power from the battery. It
is like a light switch on the wall: your finger is weak, but it can turn on a big lamp.

Let's try only one side, for one second:

```cpp run motors
#define LEFT_DIR 4
#define LEFT_SPEED 5

void setup() {
  pinMode(LEFT_DIR, OUTPUT);
  pinMode(LEFT_SPEED, OUTPUT);

  digitalWrite(LEFT_DIR, HIGH);
  digitalWrite(LEFT_SPEED, HIGH);
  delay(1000);
  digitalWrite(LEFT_SPEED, LOW);
}

void loop() {
}
```

Dusty turns to the right. Of course it does: the left wheels push and the right ones
don't. If you ever pulled a suitcase with one broken wheel, you know the feeling.

### A motor keeps going

Look at the last line of `setup()`. It is the most important one. A motor is like the
light: it stays as you left it. `delay(1000)` doesn't mean "drive for a second". It means
"wait for a second", and the wheels turn meanwhile. If you forget to stop them, Dusty
drives until it meets a rock or an empty battery. Take that line out and see.

Set the direction before the speed. Then the first turn of the wheels already goes the
right way.

---

## Mission: Two Seconds Forward

Make both sides go forward at full speed for **two seconds**. Then stop.

Four pins have to be set up, and their names are already in the program.

**Expected result**

Dusty drives straight ahead, a little less than two metres, and stops.

```found-in
A small chip, a motor driver, a motor: this trio is in many things that move.
- washing-machine: The chip in a washing machine turns the drum one way, then the other.
- printer: Motors in a printer pull the paper in and move the ink from side to side.
- toy: A toy car with a remote has the same two questions: which way, how fast.
```
