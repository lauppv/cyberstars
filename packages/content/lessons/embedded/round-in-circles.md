```message
Omar: I only asked for three seconds straight ahead. Dusty is dancing! It turns and turns in the same place.
Ines: The motors are fine, I can hear both of them. The program is mine, I wrote it last night at two o'clock.
```

Programs written at two o'clock in the night have a special kind of bug. Everything in
them looks right. The names are right, the numbers are right, and your eyes run over the
wrong place five times without stopping.

### Read what the rover tells you

The best clue is always the way something goes wrong. Dusty doesn't stand still, and it
doesn't drive in a big circle. It turns **on the spot**. You know from two lessons ago
when that happens: one side goes forward, the other one goes back, with the same power.

So both speeds must be right. What is left?

Look at the board while the program runs. Next to each motor you can read which way it
goes and how fast. The board shows what the pins really do, not what somebody wanted them
to do. Compare it with the code, pin by pin. Which pin does not do what it should?

### Copied lines

Many bugs of this kind are born in the same way. You write a line for the left side. The
right side needs almost the same line, so you copy it, and then you change the name. And
once in a while, you forget to change it.

The compiler can't help. The line is correct C, it only does the wrong thing. What helps
is to write code for pairs of things in pairs, one under the other, and to read it down,
not across:

```cpp
pinMode(LEFT_DIR, OUTPUT);
pinMode(RIGHT_DIR, OUTPUT);
```

Read down the first word of each pair: left, right, left, right. If you see left, left,
you have found it.

---

## Mission: Straight Ahead

Here is the program from last night. Dusty should drive straight ahead for three seconds,
and then stop. Find what is wrong and fix it. One word is enough.

**Expected result**

Both sides go forward. Dusty drives a bit less than two metres, straight.

```found-in
A copied line with one word not changed is one of the most common bugs there is.
- car: Left and right parts of a car are often almost the same, and easy to mix up.
- plane: Two people check the wires of a plane, because one pair of eyes isn't enough.
```
