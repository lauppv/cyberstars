```message
Omar: Last time I measured the way to the rock with a ruler on a photo. If I'm wrong by half a metre, Dusty has a flat nose. Can it watch out by itself now?
```

It can. Dusty has wheels and it has ears. Today you join the two, and this small step is
what makes a rover out of a toy car. A toy car does what it was told. A rover looks at
the world, and then decides.

### Look, decide, act, and again

Almost every robot in the world runs the same loop:

1. **look**: ask the sensors
2. **decide**: is it too near?
3. **act**: drive on, or stop
4. start again

Each round is only a small piece of the trip. Dusty doesn't know how far it will drive.
In every round it only asks: may I go on for one more moment?

Here is the same loop on something that stands still. The light goes on when something is
nearer than one metre:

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
  if (distance() < 100) {
    digitalWrite(LED, HIGH);
  } else {
    digitalWrite(LED, LOW);
  }
  delay(50);
}
```

Compare it with the bumper. There you also asked the world in every round, but you heard
about the rock when you were already touching it. Now you know early enough to do
something.

### Dusty needs room to stop

When you set the speed to 0, the wheels don't stop at once. At a medium speed Dusty rolls
on for about ten centimetres. So where it ends is not where you told it to stop. If you
want to be sure, stop a little early. A car driver does the same: the faster you go, the
earlier you brake.

A small pause of 50 milliseconds between two looks gives the last sound time to fade.

---

## Mission: Good Eyes, Good Brakes

Drive forward with a power of 150. When the rock is nearer than **30 centimetres**, stop.
Then stay there.

The `drive` function from the last part is in your program already. The rock is at another
distance in every test.

**Expected result**

Dusty drives up to the rock, stops in front of it without touching, and stands still.

```found-in
Look, decide, act, again: this loop drives almost everything that moves by itself.
- car: A car that brakes by itself measures the distance to the one ahead many times a second.
- robot: A robot vacuum slows down before the sofa and turns.
- drone: A drone stops in the air when a tree comes too near.
```
