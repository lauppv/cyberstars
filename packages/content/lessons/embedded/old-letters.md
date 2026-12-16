```message
Omar: I wrote "FORWARD" and Dusty answered "FORWARD". Very good. Then I wrote "STOP", and it answered "STOPARD". Who is Stopard?
```

Nobody is. But look at the two words, one above the other:

```text
F O R W A R D
S T O P A R D
```

Do you see it? The first four letters are new. The last three are old. `STOP` was written
over `FORW`, and `ARD` was still lying there from the time before.

### An array doesn't clean up

When you write a new word in the array, the chip changes only the boxes you write to. All
the others keep what they had. It's like a whiteboard on which somebody wrote a long word
yesterday, and today you write a short one at the same place, without wiping it first.

Is that a problem? Not at all, as long as everybody knows **where the new word ends**.

### Who says where it ends?

`Serial.print` doesn't count letters. It takes one box after the other and stops when it
finds a certain sign. You learned which one in the last lesson. In this program, that sign
is found, but not where it should be. It comes from the very beginning: a global array is
full of zeros before anybody writes to it.

That's why the first word is always right, and why the mistake hides so well. If you test
with one word, all is fine. If you test with a short word and then a longer one, still
fine. Only a long one **and then** a short one show it.

Remember this for your own tests. Don't only try one thing. Try one thing **after**
another.

---

## Mission: Goodbye, Mister Stopard

Here is the program. It should answer each line with exactly that line. Find what is
missing, and add it. One line is enough.

**Expected result**

`STOP` is answered with `STOP`, whatever came before it.

```found-in
Old data that shines through has made a lot of trouble.
- phone: Old phones showed parts of an earlier message at the end of a short one.
- train: If a sign at a station isn't wiped, a short name gets the end of a long one.
```
