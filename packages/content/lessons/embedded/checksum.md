```message
Ines: There was a storm on the sun last night. One bit changed on the way, and "DRIVE 20" became "DRIVE 60". Dusty checked it. It is a known word, and 60 is a fine number. So it drove.
```

Your checks find nonsense. But a damaged message doesn't have to look like nonsense. It can
look perfect and still be wrong. Dusty has no way to see that. Or has it?

### Count the marbles

You give a friend a bag of marbles for your cousin. You write "42 marbles" on the bag. Your
cousin counts them. 42? Nothing was lost. 41? Something happened on the way. Your cousin
doesn't know **what** happened. But it's enough to say: please send it again.

With messages we do the same. Every letter is a number inside the chip: `A` is 65, `B` is
66, and so on. Add up all the letters, and write the sum at the end of the message, after a
star:

```text
GO*150        71 (G) + 79 (O) = 150
```

Dusty adds up the letters that arrived and compares the result with the number after the
star. This extra number is called a **checksum**.

```cpp run
void setup() {
  Serial.begin(9600);

  char text[] = "GO";
  uint8_t sum = 0;
  for (int i = 0; text[i] != '\0'; i++) {
    Serial.println((int)text[i]);
    sum = sum + text[i];
  }
  Serial.print("Sum: ");
  Serial.println(sum);
}

void loop() {
}
```

Change the text and look what happens to the sum. One changed letter, and the sum is
another one.

### A byte is enough

The sum is kept in one byte, a `uint8_t`. With a long message it overflows and begins again
at 0. For once that's fine! Base calculates in the same way, so both get the same result.
The sum has to be **equal**, it doesn't have to be big.

Does this find every mistake? No. If one letter grows by one and another one shrinks by
one, the sum stays the same. There are cleverer checksums for that. But this one finds
every message in which only a single letter was damaged.

### Cut at the star

To compare, you have to split the line at the star. `strchr(line, '*')` finds it and gives
you its place. If there is no star, it gives you `NULL`, which means "nothing". Then the
message is damaged too.

When you put a `'\0'` where the star is, the text ends there. And the digits begin one
place after it.

---

## Mission: Only Whole Messages

Base now sends its orders with a checksum: `LED ON*146` and `LED OFF*208`. The checksum is
the sum of all letters **before** the star, in one byte.

- If the checksum is right, obey and answer `OK`.
- If it is wrong or missing, do nothing and answer `DAMAGED`.

Base sends only these two orders.

**Expected result**

Whole messages are obeyed. Damaged ones are noticed, even when they look good.

```found-in
There is a check number hidden in many things around you.
- printer: The last digit under a barcode is there to check all the others.
- phone: A bank card has a check digit too. One wrong digit, and the shop says no.
- router: Every packet on the internet carries a number that shows if it was damaged.
```
