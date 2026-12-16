```message
Omar: I tested the new switch on a real button today. Sometimes I press once and the light goes on and off again. It worked perfectly in your simulator!
Ines: Ah. I think the simulator was too kind to you. Real buttons shake.
```

Ines is right, and it is time to tell you. In the last lessons the button on your screen
was perfect. A real one isn't, and from now on Dusty's isn't either.

### What really happens in a button

Drop a ball on the floor. It doesn't stop at once. It jumps up a few times, less and less,
until it lies still. The two pieces of metal in a button do the same. When they hit each
other, they jump apart and touch again a few times, very fast. This is called
**bouncing**. After a few thousandths of a second it is over.

You don't feel it. But a chip that looks at the pin a hundred thousand times a second
sees every single jump:

```signal
caption: One press, as the chip sees it
step: You press once. The pin doesn't go LOW once, it shakes for a few milliseconds
BUTTON: HIGH 2ms, LOW 200us, HIGH 300us, LOW 400us, HIGH 200us, LOW 300us, HIGH 200us, LOW [6ms]
step: Dusty counts every fall from HIGH to LOW. One press became four
BUTTON: HIGH 2ms, LOW [200us], HIGH 300us, LOW [400us], HIGH 200us, LOW [300us], HIGH 200us, LOW [6ms]
```

See it for yourself. Press once, slowly, and look at the number. Do it a few times:

```cpp run button 20s
#define BUTTON 12

int before = HIGH;
int changes = 0;

void setup() {
  pinMode(BUTTON, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  int now = digitalRead(BUTTON);
  if (now != before) {
    changes++;
    Serial.println(changes);
  }
  before = now;
}
```

One press and one release should be two changes. How many did you get?

### The cure is patience

How do you get one answer from something that shakes? You wait until it stops. The
shaking takes less than 5 milliseconds here, and a finger can't press twice in 20. So:

1. You see a change.
2. Don't believe it yet. Wait 20 milliseconds.
3. Now the pin is quiet. Read it **again**. This second reading is the one that counts.

It is like asking a sleepy friend a question. The first answer is only a noise. You wait
a moment and ask again. Programmers call this **debouncing**.

Why 20 and not 2000? While Dusty waits it is deaf. If it waits too long, it misses the
next press.

---

## Mission: Count Every Press Once

Count how many times the button is pressed. At each press, send the new number:

```text
Presses: 1
Presses: 2
```

The button bounces, when it is pressed and when it is let go. The count must still be
right. Use 9600 baud.

**Expected result**

Five presses give five lines, from 1 to 5, and not one more.

```found-in
Every machine with real buttons has to deal with the bouncing.
- keyboard: Your keyboard waits a few milliseconds too, or you would type hellllo.
- calculator: A cheap calculator with an old button sometimes writes 55 when you press 5.
- mouse: A worn mouse double-clicks by itself, because its button bounces for too long.
```
