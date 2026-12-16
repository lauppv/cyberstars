```message
Omar: F, B, S. After ten minutes I had used up the alphabet. Can I write whole words?
```

Words are for people, and Dusty wants letters. The word comes in piece by piece: first
`L`, a millisecond later `I`, then `G`. When your program looks in the box, maybe only
half of the word is there. If you answer now, you answer to half a word.

How do you know that a word is complete? Think of somebody who tells you a phone number.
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

There's one small thing. The array has 21 boxes, and the word has maybe five letters. How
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

### The box is full

What if Omar falls asleep on his keyboard and sends a line with 200 letters? The array has
21 boxes. The chip doesn't stop you from writing to box 57. It writes there, over
something else that had nothing to do with it. Then strange things happen, at a place
where you'd never look.

So before you put in a letter, ask if there's still room. One box must stay free for the
zero: 20 letters, and the zero makes 21.

---

## Mission: The Parrot

Dusty answers each line it gets, as soon as it is complete:

```text
You said: LIGHT ON
```

If a line is longer than **20 letters**, keep the first 20 and forget the rest.

**Expected result**

You get one answer for each line, with all its letters and its spaces.

```found-in
Wait until it's complete, then read it: this rule holds for everything that talks.
- router: Data on the internet comes in pieces, and a computer waits for the last one.
- printer: A printer waits for a whole line before it moves its head.
- phone: When you type a message, nobody sees it until you send it.
```
