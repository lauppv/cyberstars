```message
Ines: You asked how a pin can give half of its power. I'll let you see it with your own eyes. I put my favourite tool on your page: a scope.
```

Under the board you have a new window today, the **scope**. It draws what happens on a
pin over time. Engineers use it every day, because it shows things that are much too fast
for the eye.

### On and off, very fast

Here is the secret: the pin never gives half. It gives everything, then nothing, then
everything again, about a thousand times a second. At half power it is HIGH for half of
the time:

```signal
caption: The same pin with three different numbers in analogWrite
step: analogWrite(pin, 64). It is HIGH for a quarter of the time
SPEED: (HIGH 250us, LOW 750us) x4
step: analogWrite(pin, 128). It is HIGH for half of the time
SPEED: (HIGH 500us, LOW 500us) x4
step: analogWrite(pin, 191). It is HIGH for three quarters of the time
SPEED: (HIGH 750us, LOW 250us) x4
```

Think of a child on a swing. You push a little each time it comes back, and the swing
moves smoothly, even though your pushes are short. A motor is heavy too. It can't start
and stop a thousand times a second, so it feels only the **average** of all these pushes.

This way of making "half" from on and off is called **PWM**. The letters mean pulse
width modulation: you change how wide each pulse is. The share of the time when the pin
is HIGH is called the **duty**. So `analogWrite(pin, 128)` gives a duty of 50%.

An LED does the same trick on your eye. It is fully on, then fully off, and you see a
light that is half as bright.

### Reading the scope

Press Run and look at the two lines, one for each side. The scope waits until a pin goes
HIGH and starts the picture there, so the picture stands still. Under it you can read the
duty in percent. With the buttons you can show more time or less.

Try other numbers in your program and watch the pulses get wider. The distance from one
rise to the next stays the same, whatever the number is. Only the width changes.

---

## Mission: Two Different Pulses

Make the scope show two different duties at the same time, both sides going forward:

- **75%** on the left side, pin 5
- **25%** on the right side, pin 6

Leave them like this. What do you think Dusty will do?

**Expected result**

Under the scope you read 75% and 25%. And on the ground, Dusty drives in a circle to the
right.

```found-in
PWM is how small chips control how much, with a pin that knows only yes and no.
- lightbulb: LED lamps that can change their brightness turn on and off very fast.
- drone: The motors of a small drone get their power from pulses like these.
- heater: An electric cooker turns its heat on and off to keep a pan at "medium".
```
