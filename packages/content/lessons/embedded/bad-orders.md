```message
Omar: I wanted to write DRIVE 100 and I wrote DRIVE 10000. I noticed it when Dusty was over the hill. Could it please ask me if I'm serious?
```

Everything that comes from outside can be wrong. A finger slips. A storm on the sun
changes a letter. Somebody presses Enter too early. Your program can't prevent this. But
it can **check** before it moves.

A good rover never believes an order just because it came.

### Three questions

1. **Do I know this word?** If not, say so. Silence is the worst answer. Base would wait
   and not know if the order got lost.
2. **Is the number possible?** Between 1 and 200 is fine. 10000 isn't.
3. **Is it a number at all?** With `DRIVE fast`, `atoi` finds no digits and gives 0. If 0
   isn't allowed anyway, the second question catches this too. That's lucky, and you
   should know that it is.

Only if all three answers are yes, Dusty moves.

```cpp run
bool goodAge(const char text[]) {
  int age = atoi(text);
  return age >= 1 && age <= 120;
}

void check(const char text[]) {
  Serial.print(text);
  Serial.println(goodAge(text) ? ": OK" : ": ERROR");
}

void setup() {
  Serial.begin(9600);
  check("12");
  check("500");
  check("twelve");
  check("-3");
}

void loop() {
}
```

### Say no early

Look at how an experienced programmer writes such a function. First come all the reasons to
say no, one by one, and each one ends the function with `return`. When you get to the last
line, you know that everything is fine. The good case stands alone at the end, and it's
easy to read.

### Two words are enough

`OK` and `ERROR`. Not "Sorry, I couldn't understand your last message". Remember what you
learned about formats: base has a computer too, and it wants always the same words. And
every line gets exactly **one** answer, so that base can count.

When do you say `OK`? In this lesson, as soon as Dusty has understood the order, before it
drives.

---

## Mission: Think First

Dusty knows three orders:

- `LED ON` turns on the light
- `LED OFF` turns it off
- `DRIVE` and a number from **1 to 200** drives that many centimetres forward

Answer every line with `OK` when the order is good, and then do it. Answer with `ERROR`
when it isn't, and do nothing.

`driveCentimetres` is in your program already.

**Expected result**

Good orders are obeyed. Bad ones get an `ERROR`, and Dusty doesn't move a centimetre.

```found-in
Good machines don't trust what people type.
- microwave: A microwave won't start while its door is open, whatever you press.
- plane: The computer of a plane refuses a turn that would break its wings.
- drill: A machine in a factory won't start when the number makes no sense.
```
