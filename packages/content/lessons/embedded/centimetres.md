```message
Omar: Dusty writes "3650". Three thousand six hundred and fifty what? Can I have it in centimetres, like normal people?
```

You have a time, and you want a distance. The thing that joins them is the speed of
sound.

### How fast is sound?

Sound goes about 343 metres in a second. That is fast for us. But for a chip that counts
microseconds it is slow: in one microsecond sound moves only a third of a millimetre. It
needs about **29 microseconds for one centimetre**.

So is the distance the time divided by 29? Almost. Think about the way of the sound. It
goes to the rock **and comes back**. It drives the road twice:

```text
   Dusty  ----------------->  rock
          <-----------------
```

So each centimetre between Dusty and the rock costs 2 \* 29 = 58 microseconds. An echo of
1160 microseconds means 1160 / 58 = 20 centimetres.

If your distances are ever exactly twice too long, you now know which half of the way you
forgot.

(On the real Mars the air is very thin and sound is slower, so this sensor would hardly
work. Dusty's Mars has air like ours. We allow ourselves this one small lie.)

### Put it in a function

You'll need the distance in every lesson from now on. Trigger, wait, measure, divide:
that is five lines, and nobody wants to see them in the middle of a driving program. So
give them a name, and let the function **return** the number:

```cpp
long distance() {
  // ask, listen, divide
  return ...;
}
```

Then the rest of the program can say `if (distance() < 50)`, and it reads like a normal
sentence.

Here is a function that returns a number, with an easier job. It turns minutes into
seconds:

```cpp run
long seconds(int minutes) {
  return minutes * 60L;
}

void setup() {
  Serial.begin(9600);
  Serial.println(seconds(2));
  Serial.println(seconds(1440));
}

void loop() {
}
```

---

## Mission: A Ruler Made of Sound

Write `distance()`, so that it returns the distance to the rock in whole centimetres.
Then use it to send a line twice a second:

```text
Distance: 63 cm
```

The number is the one that Dusty measures. Use 9600 baud.

**Expected result**

The numbers are right for a near rock and for a far one. One or two centimetres more or
less are normal.

```found-in
Whenever you know the speed and the time, you know the way.
- drone: A drone near the ground measures its height with sound, the same way.
- parking: Car parks use such sensors above each place, to see which ones are free.
- construction: Workers measure rooms with a small box that does this with light.
```
