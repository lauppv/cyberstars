```message
Omar: The program looks for rocks, finds them, and stops. I read it three times, it is correct! And still Dusty ran into one. How is that possible?
```

Sometimes every line is right and the program is wrong. Then the mistake isn't in what
the program does. It is in **when** it does it.

### Driving with closed eyes

A program looks at the world only at the moment when it calls `distance()`. Between two
looks Dusty is blind. It drives on with the last thing it knew, like a person who walks
with closed eyes and opens them once in a while.

How dangerous is that? You can work it out:

> way driven blind = speed \* time between two looks

At a power of 200 Dusty drives about 70 centimetres in a second. If it looks ten times a
second, it is blind for 7 centimetres. That is fine. If it looks once every two seconds,
it is blind for 1.4 metres. A rock that was "far enough" at the last look can be behind
Dusty's nose at the next one.

So the distance at which you brake and the time between two looks belong together. You
can't choose one without the other. Ask yourself: if Dusty looks **just before** the
border, and sees that all is fine, how far does it drive until it looks again?

### Where does the time go?

The time between two looks is the time of one whole round of `loop()`. Everything in it
counts: every `delay`, and also the measuring, the printing, the waiting for an echo.
Read the loop and add it up, as you did with the light's pattern.

`delay` is often put there for a good reason, like "I don't want so many lines in the
monitor", and nobody thinks about what it does to the rest.

---

## Mission: Open Your Eyes More Often

Here is the program. Dusty should stop before the rock, at any distance. Find out why it
brakes too late, and fix it. One number is enough. Leave the speed and the border of 50
centimetres as they are.

**Expected result**

Dusty stops in front of the rock every time, wherever the rock is.

```found-in
How often you look is as important as what you see.
- car: A driver who looks at a phone for two seconds drives half a street blind.
- heart: A machine in a hospital listens to the heart hundreds of times a second.
- plane: The radar of an airport turns all the time, because planes don't wait.
```
