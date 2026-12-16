```message
Omar: I told Dusty to drive three seconds, and it drove. How far did it get? "About two metres" isn't an answer, I need to draw it on my map.
Ines: I have something for you. There's a small disc with slots on each wheel. Every time the wheel turns a bit, a light shines through a slot.
```

Each slot gives a short pulse. One turn of the wheel gives 20 pulses. If you count them,
you know how far the wheel has really turned, whatever the clock says.

```wiring
2 <- OUT
3 <- OUT
```

Pin 2 is for the left side, pin 3 for the right side.

### Too fast to look at

At full speed a pulse is HIGH for about a hundredth of a second. You could ask the pin in
every round of `loop()`, as you do with the button. But if one round takes a bit longer,
because you measure the distance to a rock, some pulses pass while you look away. Nobody
tells you that you missed them. Your map is simply wrong.

Think of a doorbell. Without it, you'd have to walk to the door every minute to see if
somebody is there. With it, you read your book, and the bell calls you. Then you open,
and go back to your book, on the same page.

The chip has such a bell. It is called an **interrupt**.

### How to set the bell

You write a small function, and you tell the chip: "whenever **this** happens on **this**
pin, leave everything, run my function, and then go on where you were."

```cpp run motors wheelCounters
#define LEFT_WHEEL 2

volatile int pulses = 0;

void countLeft() {
  pulses++;
}

void setup() {
  Serial.begin(9600);
  pinMode(LEFT_WHEEL, INPUT);
  attachInterrupt(digitalPinToInterrupt(LEFT_WHEEL), countLeft, RISING);

  pinMode(4, OUTPUT);
  pinMode(5, OUTPUT);
  digitalWrite(4, HIGH);
  analogWrite(5, 100);       // only the left side drives
  delay(4000);               // and nobody looks at the pin!
  analogWrite(5, 0);
  delay(500);
  Serial.println(pulses);
}

void loop() {
}
```

While the program sleeps in `delay(4000)`, the counting goes on. Now the new things, one by
one:

- `attachInterrupt` sets the bell: which pin, which function, and when. Only pins 2 and 3
  have a bell of this kind. That's why Ines put the wheels there.
- `RISING` means the moment when the pin goes from LOW to HIGH.
- You write `countLeft` without `()`. You don't call it. You only tell the chip its name.
- `volatile` in front of the variable tells the chip that this number can change at any
  moment, even while the program looks the other way. Every variable that such a function
  changes needs it. The next lesson shows what happens without it.

### Open the door, and go back

Keep the function very short. While it runs, everything else stands still, even the clock.
Count, write something down, and leave. No `delay`, no `Serial.print`.

---

## Mission: Both Wheels

In this program Dusty already drives a curve for three seconds. Count the pulses of **both**
wheels. When Dusty stands still, send two lines, once:

```text
Left: 12
Right: 7
```

These numbers are only an example. You'll get your own ones.

**Expected result**

The left wheel gives about twice as many pulses as the right one. In a curve to the right,
it has the longer way.

```found-in
Interrupts let a chip sleep or work, and still never miss anything.
- mouse: The wheel of a mouse gives pulses, and each one calls the chip.
- keyboard: A key wakes up your sleeping laptop with an interrupt.
- bike: A magnet on a wheel gives one pulse for each turn, and the computer counts.
```
