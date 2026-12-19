```message
Ines: Dusty has to back away from another rock. A rover that backs up blinks, so I sent it a new program last night, with a slower blink. Dusty backs up, and it says it is blinking. But the light is dark! The LED isn't broken, I checked it twice.
Omar: Can you have a look? I have a meeting and no signal from Mars.
```

This is your first "fix it" mission. The program is already written, and one thing in it
is wrong. Your job is to find it. Programmers spend a lot of their time like this, so it
is a good thing to learn early.

### Think like a detective

Don't start by changing lines to see what happens. Start with what you know:

- Does the program run at all? Press Run. If the serial monitor shows lines, the chip is
  awake and `loop()` goes round and round.
- Does it reach the place where the light goes on? The lines tell you that too.
- Dusty backs up, so its wheels get their orders. Look at the wheel functions at the bottom
  of the program. What do they do for their pins that the program never does for the light?
- So what is left between "the program says HIGH" and "the light is on"?

### A pin has two jobs

You already know that a pin can send. It can also **listen**, for example to a button.
It cannot do both at the same time, so each pin has a **mode**:

| Mode     | What the pin does                                 |
| -------- | ------------------------------------------------- |
| `INPUT`  | It listens. It only measures what is on the wire. |
| `OUTPUT` | It sends. It is strong enough to light an LED.    |

Which mode does a pin have when the chip wakes up? Always `INPUT`, for every pin. There
is a good reason for it. The chip doesn't know what is wired to it. If it started sending
on a wire where another part is sending too, the two would push against each other, and
one of them could burn. Listening is always safe, so that is how every pin starts.

And here is the part that surprises people. If you write `HIGH` to a pin that only
listens, the chip doesn't complain. There is no error and no message. The line runs, and
the light stays dark.

A chip never tells you "you forgot something". It does what you wrote, and you look at
the result. That's why engineers check the mode of a pin first when a part seems dead.

---

## Mission: Bring the Light Back

Find out why the light stays dark while Dusty backs up, and fix the program. You need to
change or add only one line. Leave the messages, the times and the wheels as they are.

**Expected result**

Dusty backs away from the rock. Its LED is on for one second and off for one second, and
the messages say what the light is doing.

```found-in
Every chip has pins that can listen or send, and somebody has to choose.
- phone: A phone's chip listens on the pins of its buttons and sends on the one of its motor.
- microwave: In a microwave, the door's pin listens and the lamp's pin sends.
```
