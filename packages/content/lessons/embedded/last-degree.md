```message
Omar: Dusty is on the long slope now. It drives straight. But it always looks five degrees to the left, the whole way. It's not a lot. Only, after a hundred metres I'm nine metres beside my line.
```

You have built a good controller, and it isn't broken. It just can't do better. Why?

### The last bit is never enough

The slope pushes the nose to the left all the time. To hold against it, Dusty has to steer to
the right all the time. But your controller only steers when there **is** an error. No error,
no steering. So it finds a place in the middle: a few degrees wrong, just enough to push back
as hard as the hill.

You can make the strength bigger. Then the error gets smaller, but it never goes away. And
at some point Dusty starts to shake.

### Getting impatient

You are pushing a heavy shopping trolley. It doesn't move. What do you do? You don't push
just as hard forever. You wait a second, and then push a bit more. And a bit more, until it
rolls.

Dusty can be impatient too. It **adds up** its error, all the time. A small error that stays
for a long time becomes a big sum. And this sum helps with the steering:

> sum = sum + error \* how long since last time
>
> steering = error \* strength + sum \* patience

When the error is finally 0, the sum stops growing. But it keeps its value, and it holds
against the hill all by itself.

Here something pushes by 5 in every step, like the hill. Look where it ends:

```cpp run
#define STRENGTH 0.2
#define PATIENCE 0

float place = 0;
float sum = 0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  float error = 100 - place;
  sum = sum + error;
  place = place + error * STRENGTH + sum * PATIENCE - 5;
  Serial.println(place);
  delay(200);
}
```

It wants to get to 100 and stays at 75. Now change `PATIENCE` to 0.02.

### A name for it

This is a **PI controller**. The I stands for "integral", which is a word for adding up
many small pieces. You did it with the turn rate to get the heading. Now you do it with the
error.

Keep the sum weak at first. If it's too strong, it makes Dusty swing too.

---

## Mission: Not Even Two Degrees

The slope is long, and it pushes all the time. Drive straight on with a power of **100**. From
**8 seconds** on, Dusty must not look more than **2 degrees** to the side.

Look at least twenty times a second.

**Expected result**

At first Dusty looks a bit to the side. Then it straightens up, and it stays straight.

```found-in
Small errors that stay are found by adding them up.
- heater: A good heater reaches 21 degrees, and not only 20.5, also on a cold day.
- car: On a long hill, cruise control holds 100, not 97.
- drone: A drone in a steady wind stays above its place instead of one metre beside it.
```
