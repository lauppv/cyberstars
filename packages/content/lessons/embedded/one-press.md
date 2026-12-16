```message
Omar: I pressed the button once, to say hello. Dusty wrote to me that I said hello forty times.
```

A press is short for you and very long for a chip. While your finger is down for a
tenth of a second, `loop()` can run a thousand times or more. And every time it looks,
the button is pressed. Try it. Press the button once, as fast as you can:

```cpp run button 20s
#define BUTTON 12

void setup() {
  pinMode(BUTTON, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  if (digitalRead(BUTTON) == LOW) {
    Serial.println("Hello!");
  }
}
```

This program asks: "**is** the button pressed?" But what Omar means is another question:
"did somebody **just press** it?"

### Looking for the change

Think of a guard who watches a door. If he shouts "the door is open!" every second, he is
not very useful. A good guard remembers how the door was a moment ago. It was closed,
now it is open: that is news, and he says it once.

Dusty can do the same. It needs a variable that remembers what the button was the last
time it looked:

```signal
caption: The button is held for a long time, but it goes from HIGH to LOW only once
BUTTON: HIGH 1s, LOW [2s], HIGH 1s
```

A press starts at the moment when the old reading is HIGH and the new one is LOW. In
electronics this moment has a name, an **edge**. A long press has one edge at the start
and one at the end, no matter how long it is.

Here is the idea on something else. This program watches the seconds, and it says
something only when the minute changes:

```cpp run 10s
int second = 55;
int minute = 0;
int lastMinute = 0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  second++;
  minute = second / 60;
  if (minute != lastMinute) {
    Serial.print("A new minute: ");
    Serial.println(minute);
  }
  lastMinute = minute;
  delay(1000);
}
```

The last part is easy to forget: at the end of every round, the new value becomes the old
one. Without that line, Dusty would compare with the same old value forever.

---

## Mission: Say Hello Once

Every time somebody presses the button, send one line, at the moment the press starts:

```text
Hello!
```

A short press gives one line, and so does a press of three seconds. Letting go says
nothing. Use 9600 baud.

**Expected result**

Three presses, three lines, however long you hold the button.

```found-in
Most buttons you use every day count the press, not how long you hold it.
- tv: You press the button for the next channel, and the TV goes one channel up.
- gamepad: One press of a button is one jump in a game, even if you keep holding it.
- bus: You press the stop button on a bus, and it rings once.
```
