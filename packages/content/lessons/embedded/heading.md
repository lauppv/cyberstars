```message
Ines: Dusty's turns are never quite right. With the clock it was a bit too much, with the wheels a bit too little. And now it has a gyroscope. Doesn't that help?
```

It does. But look what the gyroscope tells you: how **fast** Dusty turns. Not where it
looks. "46 degrees a second" is an answer to another question than "Am I there yet?"

You can get from one to the other, though, and you've done it in your head before.

### From fast to far

A car drives 60 kilometres an hour for half an hour. How far does it get? 30 kilometres. You
multiplied how fast by how long.

Dusty turns with 46 degrees a second. In half a second, that's 23 degrees. The same thing.

But it doesn't turn with 46 all the time. First it gets faster, at the end it slows down.
So you don't do it once for the whole turn. You do it many times, for tiny pieces of time,
and add everything up:

> heading = heading + how fast \* how long since last time

In a hundredth of a second hardly anything changes. So for each tiny piece, the sum is right,
and all the pieces together are right too.

Here is the same idea with water. The tap is opened more and more, and you want to know how
full the bucket is:

```cpp run
float bucket = 0;
unsigned long last = 0;

float litresPerSecond() {
  return millis() / 10000.0;
}

void setup() {
  Serial.begin(9600);
}

void loop() {
  unsigned long now = millis();
  bucket = bucket + litresPerSecond() * (now - last) / 1000.0;
  last = now;

  Serial.println(bucket);
  delay(100);
}
```

Nobody measures the bucket. The program only knows the tap, and the time.

Look at `now - last`. It's tempting to write 0.1 there, because of the `delay(100)`. But
printing takes time as well, and so does asking the gyroscope. Measure the time, and you're
right, whatever the rest of your program does.

### The heading

The direction in which Dusty looks is called its **heading**. At the start we call it 0. A
quarter turn to the right is 90. To the left it would be -90, because then the turn rate is
below zero, and the sum goes down by itself.

And when do you stop? You know that Dusty turns on a little after the motors are off. Stop
a few degrees early. Try it, look at the result, and change the number.

---

## Mission: Exactly a Quarter

Turn on the spot to the right, and stop when Dusty has turned **90 degrees**. It may be off
by 4 degrees at most. Add up the turn rate to know where you are.

When Dusty stands still, send the heading once, as your program knows it. Keep adding until
it really stands still.

**Expected result**

Dusty looks to the right, and the number in the monitor is close to 90.

```found-in
Add up small steps, and you know where you are, even without looking outside.
- plane: Planes add up their turns, so they know their heading inside a cloud.
- gamepad: A gamepad that you tilt adds up how fast you turn it.
- robot: A robot vacuum cleaner keeps its heading this way while it cleans.
```
