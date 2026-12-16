```message
Omar: Dusty waits until I press the button. Fine. But yesterday I was at the dentist, and Dusty stood there the whole day in the most beautiful weather.
```

A program that waits for something makes a promise to itself: it **will** come. The
button will be pressed, the echo will come back, the answer will arrive. Most of the time
that's true. And one day a wire is loose, or Omar is at the dentist.

### The most dangerous line

Look at this one:

```cpp
while (digitalRead(BUTTON) == HIGH) {
}
```

It waits for a press, and it does it well. But if the press never comes, the program stands
on this line until the battery is empty. There is no message and no error. From the
outside it looks dead.

So ask about **every** wait in your program: what if it never happens? Then give it a
limit. The limit has a name, a **timeout**.

### Two ways out of a wait

Now the wait can end in two ways: it happened, or the time is over. And usually you want to
know which one it was:

```cpp run button 20s
#define BUTTON 12

void setup() {
  pinMode(BUTTON, INPUT_PULLUP);
  Serial.begin(9600);

  Serial.println("Quick! Press the button within 3 seconds!");
  unsigned long start = millis();

  while (digitalRead(BUTTON) == HIGH && millis() - start < 3000) {
  }

  if (digitalRead(BUTTON) == LOW) {
    Serial.println("You are fast!");
  } else {
    Serial.println("Too slow.");
  }
}

void loop() {
}
```

Read the line with `while` aloud: "as long as nobody presses, **and** there is still time,
wait". If one of the two is no longer true, the wait is over.

With a state machine it is even simpler. The state has two ways out, so it gets two `if`s.

You've met a timeout already. `pulseIn` gives up by itself after one second and returns 0.
The people who wrote it asked the same question.

### What then?

A limit is only half of the answer. The other half is a plan: what does Dusty do when
nobody comes? Try again? Go on alone? Call for help? There is no rule for that. It depends
on what is worse: to wait too long, or to start too early.

---

## Mission: Start Without Me

When Dusty wakes up, it waits for the button.

- If somebody presses within **five seconds**, send `Started by hand` and start at once.
- If nobody presses, send `Started alone` after five seconds, and start too.

"Start" means: drive forward with full power for **two seconds**, then stop for good.

**Expected result**

Press, and it goes at once. Don't press, and it goes after five seconds. It never goes
twice.

```found-in
Good machines don't wait forever.
- lamp: The light in a stairway turns itself off if nobody presses again.
- phone: A phone locks itself when you haven't touched it for a while.
- door: A lift waits a few seconds for people, and then it closes the doors.
```
