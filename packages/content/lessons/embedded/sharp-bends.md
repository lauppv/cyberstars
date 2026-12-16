```message
Omar: The road was made by people who had no idea of straight lines. Behind the next dune it turns like a corkscrew. Dusty flew out of the first bend.
```

Imagine you ride your bike down the street. A long straight, then a sharp corner. What do you
do before the corner? You brake. Not because you can't steer. You brake because a fast bike
needs a lot of road to turn.

Dusty doesn't brake. It drives with the same power everywhere. In a sharp bend the line runs
away under its nose, and the steering can't keep up.

### Two ways out

You could drive slowly all the time. Then Dusty makes it around every corner. And it needs
until tomorrow on the straight parts.

Or you slow down only where you need it. But how does Dusty know that a bend is coming? It
can't see ahead. It sees one spot.

It does know something, though: **how wrong it is**. On a straight line the error is close to 0. In a bend it grows. So let the error decide about the speed too:

> power = full power - size of the error \* brake

On the straight part, nothing is taken off. In a bend, the more Dusty slides off, the slower
it gets. And the slower it is, the easier it finds back.

The size of the error means: without its sign. Left or right, both are wrong. You know the
function for that.

```cpp run
#define FULL 150
#define BRAKE 0.3

void setup() {
  Serial.begin(9600);
  for (int error = -400; error <= 400; error = error + 100) {
    float power = FULL - abs(error) * BRAKE;
    Serial.print(error);
    Serial.print(" power ");
    Serial.println(power, 0);
  }
}

void loop() {
}
```

It looks like a mountain: full power in the middle, and less on both sides.

### Still enough steering

When the speed goes down, the steering stays as strong as before. With an error of 400, Dusty
may drive ahead with only 30, and steer with 80. Then one side turns forward and the other
one **back**. That's what you want. It turns nearly on the spot, until it has the edge again.

Two numbers, the steering and the brake, and both change how Dusty drives. Change only one at
a time, or you won't know which one helped.

---

## Mission: The Corkscrew

Follow the right edge to the end of the line. It has long straight parts, and bends so sharp
that you could draw them around a car tyre. You have **18 seconds** for more than
**6 metres**.

**Expected result**

Fast on the straight parts, slow in the bends, and never off the line for long.

```found-in
Slow down when it gets hard: good machines do it like good drivers.
- train: A modern train that leans into the bends still brakes before a sharp one.
- printer: A 3D printer slows down at the corners, or they'd get round.
- car: A car that steers itself brakes before a bend, and speeds up after it.
```
