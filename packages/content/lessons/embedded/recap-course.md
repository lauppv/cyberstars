```message
Ines: The road to the station begins behind the hill. First you have to get across the slope, and you only have one direction: straight ahead.
Omar: And then just follow the line?
Ines: Then just follow the line.
```

First the gyroscope, then the line. Everything you need is in this part:

- Add up the turn rate, and you know the heading. Measure the drift first, while you stand
  still.
- error = what I want - what I have. Then steer against it.
- Too weak is slow, too strong shakes. If it runs away, look at the signs.
- A small error that stays needs a sum. The sum needs walls.
- Follow the edge of the line, not the line. The sensor tells you how far off you are.
- The more wrong you are, the slower you drive.

### Two jobs, one after the other

Dusty has two ways of driving here, and it needs one at a time. First it holds the heading.
When the sensor sees the line for the first time, it changes to the second one and never goes
back. You've built such programs with states. Two are enough here.

Both jobs are controllers, and they look almost the same. Only the error comes from another
place. But look at the numbers: one error is in degrees, the other one goes up to 430. Each
job needs its own strength.

### If it doesn't work

Build one job first. Let Dusty cross the slope, and look where it arrives. Only when it gets
to the line, write the second job. If you build both at once and Dusty drives into nowhere,
you don't know which one to blame.

---

## Mission: The Road to the Station

1. Hold the heading **0** across the slope, with a power of **100**.
2. When you see the line, follow its **right edge** to the end.

The line begins about 3 metres ahead. The whole way must not take longer than **20 seconds**.

**Expected result**

Dusty crosses the slope in a straight line, meets the road, and follows it to the station.

```found-in
Change from one way of steering to another at the right moment: many machines must do it.
- plane: A plane holds its heading first, and then follows a radio beam down to the runway.
- tractor: A tractor drives to the field with one program, and along the rows with another.
- ship: A ferry crosses the sea by compass, and enters the harbour between two lights.
```
