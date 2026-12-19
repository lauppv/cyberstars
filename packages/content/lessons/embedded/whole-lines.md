```message
Omar: F, B, S. To get Dusty round one rock, I sent forty letters, one by one, and waited after each. Can I send the whole way at once?
```

You can. A whole way is a **route**: a line of letters, like `FFFFBB`. Four steps ahead,
two back. Dusty says the route back to Omar before it drives, so he sees that it
understood.

But the route comes in piece by piece: first `F`, a millisecond later the next `F`. When
your program looks in the box, maybe only half of the route is there. If you answer now,
you answer to half a route.

How do you know that a line is complete? Think of somebody who tells you a phone number.
You write down digit by digit, and you wait until they say "that's it". For Dusty, "that's
it" is the **newline**, the invisible sign at the end of a line.

### Collect the letters

You need a place to write them down, and a number that says how many there are:

```cpp
char line[21];
int length = 0;
```

`line` is an **array**, a row of 21 boxes for letters, from `line[0]` to `line[20]`. Each
letter goes to the next free place, and then `length` grows by one.

When the newline comes, the line is complete. Now you can work with it. And then you set
`length` back to 0, and the next line starts at the first box.

### Where does a text end?

There's one small thing. The array has 21 boxes, and the route has maybe six letters. How
does `Serial.println(line)` know where to stop? It walks along the boxes until it finds a
special sign, a **zero**. Not the digit `'0'`, but the number 0, written `'\0'`. You put
it after the last letter, and then it is a text, a **string**.

```cpp run
char planet[10];

void setup() {
  Serial.begin(9600);
  planet[0] = 'M';
  planet[1] = 'A';
  planet[2] = 'R';
  planet[3] = 'S';
  planet[4] = '\0';
  Serial.println(planet);
  planet[3] = '\0';
  Serial.println(planet);
}

void loop() {
}
```

A zero in an earlier box, and the word is shorter. The `S` is still there, but nobody
reads past the zero.

### Walk along the line

Your program can walk along the boxes the same way `println` does: start at box 0, and go
on until the zero.

```cpp
for (int i = 0; line[i] != '\0'; i++) {
  step(line[i]);
}
```

`line[i]` is the letter in box `i`. For `FFBB` the loop runs four times, and then it finds
the zero and stops.

### The box is full

What if Omar falls asleep on his keyboard and sends a line with 200 letters? The array has
21 boxes. The chip doesn't stop you from writing to box 57. It writes there, over
something else that had nothing to do with it. Then strange things happen, at a place
where you'd never look.

So before you put in a letter, ask if there's still room. One box must stay free for the
zero: 20 letters, and the zero makes 21. So a route never has more than 20 steps, and a
finger stuck on Omar's keyboard can't send Dusty across the whole field.

---

## Mission: The Route

Your program has the `drive()` function from Part 3 ready, and one more: `step(letter)`.
For an `F` it drives a short step forward, for a `B` a short step back, and any other
letter does nothing.

Collect each line Dusty gets. As soon as it is complete, say it back:

```text
Route: FFFFBB
```

Then drive it, one step for each letter, from the first to the last. If a line is longer
than **20 letters**, keep the first 20 and forget the rest.

**Expected result**

Each route comes back whole, and Dusty drives it. Thirty `F`s in a row take Dusty only 20
steps, and it stops in front of the rock.

```found-in
Wait until it's complete, then read it: this rule holds for everything that talks.
- router: Data on the internet comes in pieces, and a computer waits for the last one.
- printer: A printer waits for a whole line before it moves its head.
- phone: When you type a message, nobody sees it until you send it.
```
