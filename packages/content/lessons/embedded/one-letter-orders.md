```message
Omar: Dusty talks and talks. When can I finally say something?
```

Now. Serial goes both ways. The chip sends on pin 1 and listens on pin 0. Whatever base
sends arrives there, letter by letter.

And where does a letter go if your program is busy? It isn't lost. The chip puts it in a
small box, like a letter in a mailbox. The box has room for 64 letters. Your program opens
it when it has time.

### Is there something in the box?

You need two functions:

- `Serial.available()` tells you how many letters are waiting. 0 means the box is empty.
- `Serial.read()` takes out the oldest letter and gives it to you.

Always ask first. If you read from an empty box, you get -1, and that isn't a letter.

```cpp run led 30s
#define LED 13

void setup() {
  pinMode(LED, OUTPUT);
  Serial.begin(9600);
  Serial.println("Send me a letter");
}

void loop() {
  if (Serial.available() > 0) {
    char letter = Serial.read();
    Serial.print("I got: ");
    Serial.println(letter);
    digitalWrite(LED, !digitalRead(LED));
  }
}
```

Press Run, type a letter in the field under the monitor, and send it. Now send a whole
word. Each letter comes out one by one.

Did you see an empty line after your letter? When you send something, the monitor adds an
invisible sign at the end. It is called a **newline**, and in C you write it `'\n'`. Your
program gets it like any other letter. For orders with one letter, you can ignore it.

### Letters in C

A single letter stands between single quotes: `'F'`. Double quotes are for texts. `'F'`
and `"F"` look almost the same, and to the compiler they are completely different things.

Inside the chip a letter is only a number. `'F'` is 70. And `'f'` is 102, so a small letter
isn't the same as a big one.

To choose between many letters, `switch` is perfect. You already know it, and you know
what must not be missing at the end of each `case`.

---

## Mission: F, B, S

Dusty obeys orders with one letter:

- `F`: drive forward with a power of 100
- `B`: drive back with a power of 100
- `S`: stop

It goes on with the last order until a new one comes. It ignores everything else, also the
newline.

**Expected result**

Dusty moves the way Omar tells it. When he sends an `X`, nothing changes.

```found-in
Very short orders are still used between machines, because they are fast and simple.
- printer: A printer gets orders as short codes: move there, print this, next line.
- satellite: Orders to a satellite are short, because every bit needs power.
- projector: Projectors in schools turn on when they get a short text over a wire.
```
