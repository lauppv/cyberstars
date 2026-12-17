Most servers in the world have no screen and no mouse, and most of the web runs on
Linux. People reach these machines through a **terminal**: a window where you type a
command and the computer answers in text. A typed command can also be saved and run
again tomorrow, or on a hundred machines at once. A click can't.

The line where you type is the **prompt**. You type a command, press Enter, and the
answer appears under it. Then a new prompt waits for the next command.

The first command is **echo**. It prints back the words you give it. Below is a
practice terminal, just for trying: start it, type the command and press Enter.

```playground
echo
```

```bash
echo Good morning
```

```text
Good morning
```

The first line is what you typed, the second is the answer. Change the words and run it
again: `echo` prints whatever you give it.

The words after the command are its **arguments**. `echo` prints them as they are,
with one space between them. To keep several spaces, or signs the terminal reads in its
own way, put the words in quotes:

```playground
quotes
```

```bash
echo "Two   spaces   stay"
```

```text
Two   spaces   stay
```

Now run it without the quotes, `echo Two   spaces   stay`: the answer is
`Two spaces stay`, with one space between the words.

Upper and lower case letters are different for Linux: `echo` works, `Echo` and `ECHO`
don't. Try `Echo Good morning`: the terminal answers `command not found`.

### A word before you start

In this course you play an intruder in the computer of a made-up company. In real life,
getting into a computer without permission is against the law. People who test a
company's security for a living do it with that company's written permission.

---

## Mission: You Are In

Halvenor is a small online bank. Its ads say _Your money, safe with us_. A message
reached you last week: Halvenor moves its clients' money where it shouldn't, and the
account of an intern who left was never closed. You used that account, and the terminal
on the right is now open on one of Halvenor's servers.

First, make sure your commands reach the server: make it answer with the line
`Halvenor, I am in.`

**Expected result**

The line `Halvenor, I am in.` appears under your command, exactly as written here.
