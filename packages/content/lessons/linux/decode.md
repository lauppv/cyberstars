Not every secret is locked. Some are only scrambled, so a quick look doesn't read them.
Two tools undo the most common tricks.

**tr** (translate) swaps characters for others, one by one. It reads its input, so a
file comes in through `<` or a pipe:

Try it in the practice folder below:

```playground
tr
```

```bash
tr 'a-z' 'A-Z' < note.txt
```

```text
MEET AT NOON, ROOM 12
```

turns every small letter into a capital. The first set is replaced, letter for letter,
by the second. `tr -d '0-9'` deletes every digit instead: try it, and `room 12` loses its number.

**ROT13** is an old trick: every letter moves 13 places along the alphabet, so `a`
becomes `n` and `n` becomes `a`. Doing it twice gives the text back, which makes `tr`
both the lock and the key:

```playground
rot13
```

```bash
echo 'Uryyb' | tr 'A-Za-z' 'N-ZA-Mn-za-m'
```

```text
Hello
```

Run it on `Hello` instead, `echo 'Hello' | tr 'A-Za-z' 'N-ZA-Mn-za-m'`, and you get
`Uryyb` back: the same line locks and unlocks.

**base64** writes any data as letters, digits, `+` and `/`, often ending in `=`. It is
how emails carry pictures, and how people "hide" passwords in config files. It hides
nothing: `-d` decodes it.

```playground
base64
```

```bash
echo 'SGVsbG8=' | base64 -d
```

```text
Hello
```

Five letters hid behind eight signs, and one command brought them back.

Text that is all letters and digits and ends in `=` is very often base64.

---

## Mission: Two Notes

Two odd files sit in Owen Pryce's folder, `ops/pryce`. Read both:

1. `note.txt` looks like nonsense words: it is ROT13.
2. `pin.txt` is one line of letters and digits that ends in `=`.

**Expected result**

The text of both notes is on the screen, decoded.
