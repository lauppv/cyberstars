```message
Ines: It stops in time, and I'm happy. But it drives at the rock like a goat and then brakes hard. The glass tube, remember?
```

When you walk to a wall in the dark, you don't run and then stop. You go slower with each
step, with your hand in front of you. The nearer you think the wall is, the smaller your
steps.

Until now Dusty made a hard choice: drive or stop, nothing between. But you have a number
for the distance, and you have 256 speeds. Why not join them?

### A speed that follows the distance

Say that each centimetre of free way gives some power. Far away there are many
centimetres, so Dusty goes fast. Near the rock there are few, so it goes slowly. At the
place where it should stop, there are none left.

You only need one line of arithmetic. Here it is with other numbers and without wheels.
The light blinks faster when the rock is nearer:

```cpp run distanceSensor led rock=1.6
#define TRIG 9
#define ECHO 10
#define LED 13

long distance() {
  digitalWrite(TRIG, HIGH);
  delayMicroseconds(10);
  digitalWrite(TRIG, LOW);
  return pulseIn(ECHO, HIGH) / 58;
}

void setup() {
  pinMode(TRIG, OUTPUT);
  pinMode(ECHO, INPUT);
  pinMode(LED, OUTPUT);
}

void loop() {
  long wait = constrain(distance() * 3, 50, 1000);
  digitalWrite(LED, HIGH);
  delay(50);
  digitalWrite(LED, LOW);
  delay(wait);
}
```

This is the beeping of a car that parks.

### Numbers that run away

A line like this needs fences on both sides, and you know the function for it. Think
about what happens without them:

- Nothing ahead means 650 centimetres. How much power would that give? Far more than 255.
- Nearer than the stopping place, the number goes below zero. With your `drive` function,
  Dusty would go **backwards**. That can even be useful, but today we don't want it.

`constrain(x, low, high)` keeps the number where it belongs.

There is one more nice thing about this way of driving. Nobody has to think about braking
any more. Dusty brakes by itself, early when it is fast, softly when it is slow. Later in
the course you'll use the same idea to hold a direction, and it even has a name.

---

## Mission: Like a Hand in the Dark

Let the power follow the distance to the rock:

- at 20 centimetres or nearer, the power is 0
- each centimetre further away gives 3 more: at 30 centimetres it is 30
- the power is never more than 200

Look at the rock about twenty times a second.

**Expected result**

Dusty comes fast, goes slower and slower, and comes to rest about 20 centimetres before
the rock.

```found-in
The nearer the goal, the gentler the move. Many machines work like this.
- construction: A lift slows down before your floor, and the last centimetres are very slow.
- train: A metro comes to its stop with less and less speed.
- coffee: A good machine pours the last drops slowly, so the cup is never too full.
```
