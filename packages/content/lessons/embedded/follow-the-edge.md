```message
Omar: Found it! Now drive along it. How hard can it be?
```

Harder than it sounds. The sensor sees one small spot. If that spot is on the line, Dusty
knows: I'm on the line. If it's not, Dusty knows: I'm off the line. But to which **side**?
Left and right of the line, the sand looks just the same.

### Don't follow the line

Try this in a dark hallway. You want to walk straight, but you can't see the floor. What do
you do? You put one hand on the wall and walk along it. If you feel no wall, you move towards
it. If it gets too close, you move away.

Dusty does the same. It doesn't follow the line, it follows its **right edge**:

```text
          sand | LINE | sand
                      ^
                    here
```

- I see the line. Then I'm too far left. Turn right, away from it.
- I see sand. Then I'm too far right. Turn left, back to it.

Suddenly one sensor is enough. There are only two answers, and for each one you know what to
do.

```cpp run led button
#define LED 13
#define BUTTON 12

void setup() {
  pinMode(LED, OUTPUT);
  pinMode(BUTTON, INPUT_PULLUP);
  Serial.begin(9600);
}

void loop() {
  if (digitalRead(BUTTON) == LOW) {
    digitalWrite(LED, HIGH);
    Serial.println("wall: move away");
  } else {
    digitalWrite(LED, LOW);
    Serial.println("no wall: move closer");
  }
  delay(300);
}
```

Play the hand in the dark hallway: the button is the wall. Look at the monitor while you
press and let go. You are never "right". You are always a bit too close or a bit too far, and
you switch between the two. That's how you get along the hallway.

### How do you turn while driving?

Give one side more power than the other. If one side stands completely still, Dusty turns
hard and hardly moves ahead. If both are almost the same, it turns in a wide curve. Try
something between, and change it when Dusty loses the line.

Dusty will wag its nose like a dog. That's fine today.

---

## Mission: One Hand on the Wall

Dusty stands on the right edge of the line. Follow it to its end. The line is about
**4 metres** long and bends gently, once to the right and once to the left. You have
**20 seconds**.

**Expected result**

Dusty wags along the edge, and gets to the end of the line.

```found-in
Follow an edge, and you need to know very little.
- factory: Small wagons in factories follow a painted line from hall to hall.
- robot: A robot vacuum cleaner drives along the wall the same way.
- tractor: A tractor can follow the edge between the cut and the uncut field.
```
