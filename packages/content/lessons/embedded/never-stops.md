```message
Omar: I asked for one metre. Dusty is at the horizon!
Ines: It counts the pulses, I checked. It counts them all. It just doesn't care.
```

This is one of the strangest bugs in the whole course. The counting function works. The
number in the variable is right. The line that waits for the number is right. And it
waits forever.

To understand it, you have to know what happens to your program before it gets to the chip.

### A helper who is too clever

The program that translates your code into the chip's language is called the **compiler**.
It doesn't translate word for word. It looks for ways to make the code faster. Reading a
variable from memory takes time. So if you read the same one again and again, it says: "I
know this number already, why should I fetch it every time?"

Look at this with the eyes of the compiler:

```cpp
while (pulses < 25) {
}
```

There is nothing in the loop. Nobody changes `pulses` here. So the compiler reads it
once, sees 0, and turns the whole thing into: "if it is smaller than 25 now, stay here
forever."

It's like a person who looks out of the window in the morning, sees rain, and stays in bed
all day, because it rains. Nobody told them to look again.

### What it can't know

You know that somebody changes `pulses`: your interrupt function, in the middle of the
loop. The compiler doesn't see this. For it, that function is never called by anybody.

So you have to tell it. There is one word for this, and you've used it in the last lesson.
It means: **this variable can change behind your back, so read it fresh every time.**

With a bug of this kind, nothing in the code is wrong, only something is missing. You can
read it twenty times and you won't find it, unless you know what to look for. Now you do.

---

## Mission: Only One Metre

Here is the program. Dusty should drive until it has counted 25 pulses, which is about a
metre, and then stop and send the number. Add the missing word.

**Expected result**

Dusty drives about one metre and stops.

```found-in
Values that change behind a program's back are everywhere in small machines.
- heart: The chip in a pulse watch gets each heartbeat through an interrupt.
- coffee: A machine counts the turns of its pump to fill your cup to the same line.
```
