```message
Omar: This is the place I was afraid of. Rocks everywhere, and I have no map. Can Dusty find its own way through?
Ines: I can't look. Tell me when it's over.
```

Look at what you can do now:

- A pulse of 10 microseconds on `TRIG` asks, and `pulseIn(ECHO, HIGH)` hears the answer.
- 58 microseconds are one centimetre, because the sound goes there and comes back.
- About 650 centimetres means "I heard nothing". Use a type that has room for it.
- Look, decide, act, again. Often, because between two looks Dusty is blind.
- The speed can follow the distance.

### A simple rule is enough

How does a rover get through a field of rocks without a map? With one small rule, again
and again:

- Is the way free? Drive.
- Is there something near? Turn on the spot until the way is free.

That's all. It doesn't find the shortest way, and it doesn't know where it is going. But
it doesn't get stuck, and it doesn't touch anything. The first robot vacuums cleaned
whole homes with a rule not much smarter than this.

### Two things to think about

**How near is near?** Dusty needs room for its nose when it turns. Its corners stick out.
If it waits until a rock is 20 centimetres away, it may touch it while it turns. Half a
metre or more gives it room.

**Always turn to the same side.** If Dusty turns right at one look and left at the next,
it can stand between two rocks and shake its head forever. Choose one side and stay with
it.

You don't have to know how far to turn. Turn a little, look, turn a little more, look.
The rule does it by itself, if each round is short.

---

## Mission: Through the Field

Let Dusty drive through a field of rocks for **20 seconds**. It must drive at least
**seven metres**, and it must not touch a single rock. Every test has another field.

**Expected result**

Dusty winds its way between the rocks, and it never stops for long.

```found-in
Simple rules, followed many times a second, can look almost clever.
- robot: The first robot vacuums only drove, felt a wall, turned a bit, and drove on.
- toy: Small toy robots find their way over a table with one rule: never over the edge.
- tractor: A lawn mower robot cuts a whole garden with straight lines and turns.
```
