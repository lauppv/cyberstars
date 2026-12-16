```message
Omar: Dusty stands in front of a wall of stone. There is a way out on one side, but the photo is dark and I can't say on which. Left or right?
```

You don't know, Omar doesn't know, and no number in your program can be right for both.
But Dusty can find out. What would you do at a wall in the dark? You'd feel to the left,
you'd feel to the right, and then you'd go where there is more room.

### The sensor looks only ahead

Dusty's sensor can't turn. It is fixed on the nose. So to look to the left, the whole
rover has to turn to the left. This takes some seconds, but on the spot it is safe.

The plan has four steps:

1. turn to the left, measure, and **keep** the number
2. turn to the right, measure, and keep that number too
3. compare the two
4. go to the side with the bigger one

Step 1 and 2 need two variables. You can't compare a number that you didn't keep.

```cpp run distanceSensor rock=2
#define TRIG 9
#define ECHO 10

long distance() {
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  return pulseIn(ECHO, HIGH) / 58;
}

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  Serial.begin(9600);

  long first = distance();
  delay(1000);
  long second = distance();

  if (second < first) {
    Serial.println("Something is coming nearer");
  } else {
    Serial.println("Nothing is coming nearer");
  }
}

void loop() {
}
```

### Where am I looking now?

Here is the place where most people get lost, so take a paper and draw Dusty with an
arrow for its nose. It starts by looking ahead. After a quarter turn to the left it looks
left. How far does it have to turn to look to the **right**? Not a quarter. From left to
right is half a turn.

And at the end, when you know the better side, where is the nose then? Maybe it looks at
the right side already, and you can just go. Or it has to turn all the way back.

A power of 100 turns Dusty 46 degrees in a second, so a quarter turn is 1957
milliseconds. Wait a moment after each turn before you measure, so that Dusty stands
still.

---

## Mission: Left or Right?

Let Dusty look to the left and to the right, a quarter turn each. Then drive **one
metre** to the side with more room, and stop. At full power Dusty drives 0.9 metres in a
second.

In one test the way out is on the left, in the other it is on the right.

**Expected result**

Dusty looks at both sides, turns to the free one, and drives out.

```found-in
Measuring in many directions and comparing is how machines find their way.
- robot: A robot vacuum measures all around it and builds a map of your home.
- car: Cars that drive alone turn a laser round to see on all sides.
- headphones: Your own ears compare too. A sound from the left gets to the left ear first.
```
