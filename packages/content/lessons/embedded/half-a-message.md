```message
Omar: Dusty has started to talk in its sleep. It says "Ni", and then nothing. A second later, "gh". Is it sick?
```

Dusty isn't sick. It falls asleep in the middle of the word.

### print doesn't send

You write `Serial.println("Night 1")`, and the next line of your program starts at once.
But the message isn't gone yet. Sending takes time. At 9600 bits a second, each letter needs
about a millisecond.

So `println` is more like putting letters in a mailbox. It drops them all in, and leaves.
The postman, a small part of the chip, takes them out one by one and carries them away, while
your program does other things.

Normally that's great. Nobody has to wait for the postman.

### And then the lights go out

In deep sleep **everything** stops. The postman too. He stands there with a letter in his
hand, in the middle of the road, and waits until the chip wakes up again.

```text
println("Night 1: all is well")     into the box
sleepOneSecond()                    good night, postman!
```

In a nap this doesn't happen. There the serial port stays awake. Only deep sleep is so deep.

### Wait for the postman

You could write `delay(30)` before you sleep. It works, until somebody writes a longer message.
Then you need to calculate again, and somebody forgets it.

There's a function that waits until the box is empty, and not a moment longer:

```cpp run
void setup() {
  Serial.begin(9600);

  unsigned long start = millis();
  Serial.println("This is quite a long message from Mars");
  unsigned long written = millis();
  Serial.flush();
  unsigned long sent = millis();

  Serial.print("Written after ");
  Serial.print(written - start);
  Serial.print(" ms, sent after ");
  Serial.println(sent - start);
}

void loop() {
}
```

The message was in the box at once. It took about 40 milliseconds until it was really gone.

The same question comes up whenever you turn something off. Is it really finished? Or did it
only say yes?

---

## Mission: Let It Finish

Dusty should send one line every second, and sleep in between. But it only gets out a letter or
two before it sleeps. Find the right place, and let it finish.

**Expected result**

Every second one whole line.

```found-in
Don't turn off the light before everybody is out of the room.
- printer: A printer that you switch off too early still has half a page in its memory.
- camera: If you take the card out too early, the last photo may be cut in half.
- phone: A phone saves what's still open before it turns off.
```
