```message
Omar: Tonight Dusty goes on patrol. It drives between the rocks, it blinks, it tells me every two seconds that it's alive. And if I press the button, everything stops until I press again.
Ines: That's four things at once.
Omar: I know. Isn't it great?
```

Four things at once, with one small chip. At the start of this course
you'd have laughed. Look at what you have now:

- `millis()` is a clock that never stops. Now minus then is how long it took.
- A job without waiting: is it time? Do it, remember when. Otherwise go on.
- Each job has its own clock, and nobody holds up the round.
- If you count, add the step to the old time. Don't start again from now.
- States: always exactly one. What do I do here, and what takes me out?
- Every `case` needs its `break`. Every wait needs a limit.

### Draw it first

How many states does this patrol have? Think about what the button does. When Dusty
drives and you press, it stops. When it stands and you press, it goes. That's two states,
and the same button leads from one to the other.

And what happens to the rest? The messages come in both states. The light blinks only on
patrol. Looking for rocks makes sense only when Dusty moves. Write it down in a small table
before you write code. It takes three minutes, and it saves you an hour.

### Build it like a house

Don't write everything and then press Run. Start with one job and test it. Then the next
one. If something breaks, you know that it was the last thing you added. The order is up to
you, but many people begin with the one that is easiest to see.

For the driving you know a good rule. Is the way free? Drive. Is a rock nearer than 70
centimetres? Turn on the spot, always to the same side. A new look every 50 milliseconds
is enough.

---

## Mission: Patrol

- Dusty starts on patrol at once. It drives between the rocks and touches none of them.
- On patrol the LED blinks: a quarter of a second on, a quarter off.
- Every **two seconds**, always, it sends how long it has been awake: `Time: 2 s`, then
  `Time: 4 s`, and so on.
- A press of the button stops the patrol: the wheels stop and the LED is off. Another press,
  and Dusty goes on.

**Expected result**

Dusty winds its way between the rocks, blinking and reporting. It stops when you press, and
goes on when you press again.

```found-in
A program that does many small jobs in turn is the heart of most machines around you.
- robot: A robot vacuum drives, measures, sucks, and listens to its button.
- car: In a car, small chips do hundreds of jobs, each in its own beat.
- drone: A drone holds its height, listens to you and watches its battery.
```
