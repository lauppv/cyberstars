```message
Ines: I always tell Dusty "power 200" and I hope for the best. But how fast does it really go? On sand, on stone, up a hill?
```

Power and speed are not the same. The power is what you give. The speed is what you get.
On a bicycle you know this well: uphill you push just as hard, and you crawl.

The wheels can tell you the truth. You already count the pulses. If you also look at the
clock, you know how many pulses came **in a certain time**. And that is speed.

### Way through time

Say Dusty counted 12 pulses in the last second. 12 \* 4.08 = 49 centimetres. It did them in
one second, so its speed is 49 centimetres per second.

You do it like this, again and again:

1. remember how many pulses there were
2. wait one second
3. how many **new** ones have come? That's the number now minus the number then.

It's the same small subtraction as with `millis()`. Now minus then.

Here it is for something else. The program counts how many times `loop()` runs, and once a
second it tells you how many rounds were new:

```cpp run
unsigned long rounds = 0;
unsigned long roundsThen = 0;
unsigned long last = 0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  rounds++;
  if (millis() - last >= 1000) {
    last = last + 1000;
    Serial.println(rounds - roundsThen);
    roundsThen = rounds;
  }
}
```

### A short time or a long one?

If you measure over a tenth of a second, you get a quick answer and a bad one. At 70
centimetres a second only one or two pulses come in this time. One more or less, and your
speed jumps by 40. If you measure over ten seconds the answer is very good, but it's old
news. One second is a fair deal for Dusty.

---

## Mission: The Speedometer

In this program Dusty drives with a power of 100, and after four seconds with a power of 200. Once a second, send the speed of the **last second**, in centimetres per second. Only
the number, one on each line.

**Expected result**

First about 35, then about 70. Right after the change there is one number in between.

```found-in
Speed is always a way and a time. The rest is arithmetic.
- car: A car's speed comes from the pulses of its wheels.
- wind: A small wheel with cups turns in the wind, and its pulses say how strong it blows.
- fan: A computer counts the turns of its fan to see if it still works.
```
