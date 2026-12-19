```message
Ines: I wrote the program for the button myself. One press in the morning, and Dusty wakes up and drives to work. It went to sleep very nicely. That was yesterday. I have pressed the button forty times, and it hasn't moved a wheel.
```

This is the mistake that every engineer is most afraid of. A program that crashes can tell you
something. A program that sleeps and doesn't wake up says nothing at all. It isn't broken. It's
waiting, patiently, for a bell that nobody connected.

On your desk you take the power away and start again. On Mars you can't.

### First the bell, then the bed

Before you go to sleep in a hotel, you set the alarm and look at it once more. The same rule
goes for a chip. Before `sleep_mode()`, everything that can wake it must be switched on:

1. The **pin** must be chosen.
2. Its **group** must be switched on.
3. Interrupts must be allowed at all. Between `noInterrupts()` and `interrupts()`, they aren't.
4. The **function** for the interrupt must exist.

If one of them is missing, there's no bell. No compiler tells you. All the lines that are there
are right. Wrong is only the one that isn't there.

### How do you look for something missing?

Put what you have next to what you need, and go through it point by point. This is boring, and
it's the fastest way. Pilots do it before every flight, with a list on paper. Also those who
have flown for thirty years.

And there's a second trick: don't sleep for the first minute. Let Dusty look first if the bell
works while it's awake. If it doesn't ring now, it won't ring at night.

---

## Mission: The Missing Bell

Dusty should sleep deeply. When somebody presses the button, it sends `I am awake` and
drives ahead for one second, then it stops and sleeps again. It never wakes up. Go through
the list, and add what's missing.

**Expected result**

Dusty sleeps, and one press on the button wakes it up and sends it on its way.

```found-in
A machine far away must never fall asleep without a bell.
- satellite: Satellites have a part that never sleeps and listens for a wake-up call.
- alarm-clock: An alarm that you set but didn't switch on is very quiet.
```
