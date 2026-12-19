```message
Omar: I sent FFFFFF, and Dusty drove six steps, up to the rock. Very good. Then I sent BB to back off. Dusty said "Route: BBFFFF", went two steps back, and then four steps ahead, right into the rock. I never sent those four F's!
```

Nobody did. But look at the two routes, one above the other:

```text
F F F F F F
B B F F F F
```

Do you see it? The first two letters are new. The last four are old. `BB` was written
over `FF`, and `FFFF` was still lying there from the time before.

### An array doesn't clean up

When you write a new route in the array, the chip changes only the boxes you write to. All
the others keep what they had. It's like a whiteboard on which somebody wrote a long word
yesterday, and today you write a short one at the same place, without wiping it first.

Is that a problem? Not at all, as long as everybody knows **where the new route ends**.

### Who says where it ends?

`Serial.print` doesn't count letters, and neither does the loop that drives the steps.
Both take one box after the other and stop when they find a certain sign. You learned which
one in the last lesson. In this program, that sign is found, but not where it should be. It
comes from the very beginning: a global array is full of zeros before anybody writes to it.

That's why the first route is always right, and why the mistake hides so well. If you test
with one route, all is fine. If you test with a short route and then a longer one, still
fine. Only a long one **and then** a short one show it. On Mars, that's a rock.

Remember this for your own tests. Don't only try one thing. Try one thing **after**
another.

---

## Mission: Only the New Steps

Here is the program from the last lesson. It should say each route back exactly as it came,
and drive only that. Find what is missing, and add it. One line is enough.

**Expected result**

`BB` takes Dusty two steps back, whatever came before it, and it stays clear of the rock.

```found-in
Old data that shines through has made a lot of trouble.
- phone: Old phones showed parts of an earlier message at the end of a short one.
- train: If a sign at a station isn't wiped, a short name gets the end of a long one.
```
