```message
Ines: Dusty has to spend one more night outside. The station opens in the morning. Park it at the big rock, out of the wind. I'll come by from time to time and ask how it is.
Omar: And if it gets too cold?
Ines: Then it turns on its lamp, and I run.
```

In this night Dusty has two reasons to wake up. One comes every second, the other one comes when
it wants. Dusty has to know which one it was, and do the right thing.

The battery is small, and nobody charges it. The drive to the rock takes most of it.

---

## Mission: Two Bells

First Dusty parks: with `drive(70, 70)` up to the big rock, until the bumper touches. Then
it sleeps in deep sleep the whole night.

**Every second** it looks at the temperature:

- Under **-30 degrees**, the lamp on pin 13 goes on.
- It goes off again over **-25 degrees**.

**When somebody presses the button**, it answers with the number of the visit and the
temperature in whole degrees. One press, one answer:

```text
Visit 1: -20
```

After **20 seconds**, at least **10 percent** of the battery must be left.

`drive()` and `sleepOneSecond` are in your program. `sleepOneSecond` also comes back
earlier if another interrupt wakes it.

**Expected result**

Dusty parks at the rock, and the night is quiet. Each visit gets its answer, and the lamp
shines when it gets dangerous.

```found-in
Sleep, but with open ears: many machines watch over something this way.
- fridge: A fridge for medicine calls for help if it gets too warm inside.
- cctv: A camera in the forest sleeps until an animal walks by.
- lock: The alarm of a house sleeps and listens to every window at the same time.
```
