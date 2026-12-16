```message
Omar: The button is my emergency stop. When I press it, the wheels must stop NOW. Not when Dusty has finished measuring something.
```

You know what to do: the button needs a bell, like the wheels. An interrupt works even in
the middle of a long job.

But `attachInterrupt` knows only pins 2 and 3, and the wheels already sit there. The
button is on pin 12. Do you have to move the wires? On Mars that's difficult.

### A bell for every pin

The chip has a second kind of bell, and **every** pin can ring it. It is called a **pin
change interrupt**. There is no comfortable function for it. You have to turn it on
yourself, in the registers. After the last lesson this won't scare you.

There are two switches:

- `PCICR` turns on the bell of a whole port. For port B it is the bit `PCIE0`.
- `PCMSK0` says which pins of port B may ring it. Each pin has its bit there. For pin 12
  it is `PCINT4`.

You don't have to remember these names. Nobody does. They are in the chip's data sheet, and
people look them up every time.

And where is your function? It has a fixed name, so that the chip finds it:

```cpp
ISR(PCINT0_vect) {
  // somebody on port B has called
}
```

`ISR` stands for "interrupt service routine", the function that answers the bell.

### The bell doesn't say who

This bell is simpler than the other one. It rings whenever one of the chosen pins changes,
up or down. It doesn't tell you what happened. So the first thing in the function is to
look: is the button pressed, or was it just let go?

Here the bumper has the bell. It's on pin 8, so its bit is `PCINT0`:

```cpp run bumper motors rock=1.2
#define BUMPER 8
#define LED 13

volatile bool touched = false;

ISR(PCINT0_vect) {
  if (digitalRead(BUMPER) == LOW) {
    touched = true;
  }
}

void setup() {
  Serial.begin(9600);
  pinMode(BUMPER, INPUT_PULLUP);
  PCICR |= (1 << PCIE0);
  PCMSK0 |= (1 << PCINT0);

  for (int pin = 4; pin <= 7; pin++) {
    pinMode(pin, OUTPUT);
  }
  digitalWrite(4, HIGH);
  digitalWrite(7, HIGH);
  analogWrite(5, 60);
  analogWrite(6, 60);
}

void loop() {
  delay(2000);
  Serial.println(touched ? "I touched a rock" : "Nothing yet");
}
```

Even if the touch is short and `loop()` sleeps, it isn't lost. The function wrote it down.

### What may it do?

Keep it short, as always. But an emergency stop is a good reason to do the work right
there. Turning off two pins takes a few microseconds.

---

## Mission: Emergency Stop

Dusty drives, and in between it does a long job that takes three seconds. When somebody
presses the button, the wheels must stop **at once**, also in the middle of the job. After
that they stay off.

The driving and the long job are in the program already. Leave them as they are.

**Expected result**

Press at any moment, and Dusty stops within a hundredth of a second.

```found-in
An emergency stop must never wait in a line.
- factory: The red button on a machine goes straight to the motors.
- train: The emergency brake doesn't ask the computer if it has time.
- drill: When you let go of the button of a drill, it stops at once.
```
