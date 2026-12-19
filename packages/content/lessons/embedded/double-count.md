```message
Ines: I wrote my own switch for the twin's wheels, with the waiting you told me about, and it still goes wrong! When I press the button, Dusty starts, as it should. Then I let go, and it stops by itself. It is as if it counted one press more.
```

Read that message again, slowly. Ines tells you **when** it goes wrong, and that is half
of the answer. Dusty does the right thing when she presses. It changes its mind when she
lets go.

A good description of a bug is worth a lot. "It doesn't work" helps nobody. "It is right
until I let go of the button" points at one place in the program.

### A release is a change too

In the last lesson the metal jumped when you pressed. What about when you let go? The two
pieces come apart, and they do it in the same shaky way: apart, together, apart,
together, apart.

```signal
caption: Letting go of the button. Each short LOW looks like a new press
BUTTON: LOW 3ms, HIGH 300us, LOW [200us], HIGH 400us, LOW [300us], HIGH 4ms
```

Look at it with the eyes of a program that searches for "it was HIGH, and now it is LOW".
There are two of those in the picture, and nobody pressed anything.

### Follow the program with your finger

When a program is small, the best tool is your finger. Put it on the first line of
`loop()`, and play the chip. Write the value of every variable on paper, and change it
when the program changes it. Do it for a press, then for a release.

At each step ask: does the chip wait here until the button is quiet? For the press the
answer is yes. For the release, find out.

This is slow, and it feels a little silly. It also finds bugs that an hour of guessing
doesn't.

---

## Mission: One Press, Counted Once

Here is Ines's program. Find the moment when the bouncing can still get in, and close it.
You can do it by adding one line or by moving one.

**Expected result**

The first press starts Dusty, and it keeps driving when the button is let go. The next
press stops it in front of the rock, and letting go changes nothing.

```found-in
Counting the same thing twice is an old problem, with or without buttons.
- door: A door that counts visitors must not count you again when you step back.
- bike: A bike computer that counts a wheel's turns twice shows double the speed.
```
