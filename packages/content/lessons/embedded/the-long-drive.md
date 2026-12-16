```message
Ines: The station is open. This is the last drive, and you get no second try. Across the field, to the road, along the road, to the door.
Omar: I'll send it off. I've been waiting for this since the first time the lamp went on.
Ines: Me too.
```

Do you remember? In your first program a lamp went on. That was all, and it was a lot.

Now you write the whole trip. It uses nearly everything from this course, and there isn't a
single line in it that you couldn't explain.

Build it in pieces, in the order of the trip. After each piece, press Run and look. When a piece
works, leave it alone and start the next.

### The trip

1. Dusty waits where it is. It moves only when base sends `GO`.
2. It drives **straight ahead** across the field. There's a rock on the way. Behind it, Dusty
   takes its old direction again.
3. Somewhere ahead, the road crosses its way, from left to right. Dusty turns **right** onto it
   and follows its **right edge**.
4. At the end of the road is the door of the station. It looks like a big rock. Dusty stops
   less than **60 centimetres** in front of it, without touching it.
5. Then it sends `Arrived`, and goes to sleep.

---

## Mission: To the Door

Bring Dusty to the station, in **20 seconds**, and don't touch anything. At the end at least
**40 percent** of the battery must be left. Detours cost power.

**Expected result**

A rover in front of a door. And at base, two people who can finally go to bed.

```found-in
You know now how these machines think. You could build one of them.
- robot: Robots in a warehouse cross halls, follow lines, and stop at the right shelf.
- tractor: Tractors drive out, follow their rows, and come home.
- rocket: Rovers on another planet do it all alone, because nobody is near to help.
```
