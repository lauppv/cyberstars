```message
Omar: I wrote a program! All by myself! Dusty should drive in a square and guard the camp. It drives the first side perfectly. And then it stands there and trembles, as if it were cold.
Ines: Show me.
Omar: It's a bit long.
```

Most programs that engineers work on were written by somebody else. And often that somebody
isn't there any more to ask.

You don't have to like the program. You have to understand it. Begin with what you can see:
what does Dusty do right, and when exactly does it start to go wrong? Then look for the
place in the program where just that happens.

Don't change anything before you have an idea. If you change five things and it works, you
don't know why. And then it isn't fixed, it's only quiet.

---

## Mission: The Guard

Omar's program should do this:

- drive **1 metre**, turn **90 degrees** to the right, and again and again, in a square
- stop when there's something less than **40 centimetres** ahead, and go on when it is gone
- blink the lamp on pin 13 all the time, half a second on, half a second off

There is **one** mistake in it. Find it and fix it.

**Expected result**

Dusty walks its square, and the lamp blinks.

```found-in
Reading code is half of the work, and the more important half.
- rocket: Before a rocket starts, its program is checked by people who didn't write it.
- plane: The program of a plane is cared for over thirty years, by many people.
```
