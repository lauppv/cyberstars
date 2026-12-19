```message
Ines: At night I sometimes go and look if Dusty is all right. I press its button, and it should say something, and roll one short step, so I know its wheels haven't frozen. But it doesn't have to wake up every second just for me.
```

Waking up every second to look at a button is like getting up every minute to see if somebody
is at the door. There's a better way. Put a bell on the door, and stay in bed.

You know the bell already. It's the interrupt. A pin changes, and the chip jumps into your
function, whatever it's doing. And "whatever" includes sleeping.

### What can wake it from deep sleep?

In deep sleep most of the chip is off, and can't ring. Only a few can:

- the watchdog
- pins 2 and 3 with `attachInterrupt`
- any pin with a pin-change interrupt

The button is on pin 12, so it has to be the third one. You've set one up before. You need
three things: the group, the pin, and the function.

```cpp
PCICR |= (1 << PCIE0);       // the group: pins 8 to 13
PCMSK0 |= (1 << PCINT4);     // in it: pin 12

ISR(PCINT0_vect) {
}
```

The function may stay empty. It only has to wake the chip. The rest happens after
`sleep_mode()`, where your program goes on.

### Pressed or let go?

A pin change is **any** change. Ines presses, the chip wakes up. Ines lets go, it wakes up
again. It also doesn't know which pin it was, if you watch several.

So when Dusty wakes up, it first has to ask: is the button really down? If not, turn around and
go back to sleep. You do the same when you dream of the alarm clock.

```cpp run button 30s
volatile int changes = 0;

ISR(PCINT0_vect) {
  changes++;
}

void setup() {
  pinMode(12, INPUT_PULLUP);
  Serial.begin(9600);
  PCICR |= (1 << PCIE0);
  PCMSK0 |= (1 << PCINT4);
}

void loop() {
  Serial.print("changes: ");
  Serial.println(changes);
  delay(1000);
}
```

Press the button once, quickly, and look at the number. It's 2, or even more. Do you remember
why it can be more?

---

## Mission: The Bell on the Door

Your program has the `drive()` function from Part 3 ready. Dusty sleeps in deep sleep. When
somebody presses the button:

1. Wait **20 milliseconds** first. The button bounces, and you want to read it after it
   has settled.
2. If it is really down, send `I am fine`, turn on the lamp on pin 13, and roll one short
   step: `drive(150, 150)` for half a second.
3. Stop the wheels, turn off the lamp, and sleep again.

One press, one step. A rock lies a few steps ahead. After **20 seconds**, at least **30
percent** of the battery must be left.

**Expected result**

A dark rover. You press, it answers and rolls a step, and it's dark again. A Dusty that
also answers when the button is let go takes two steps for each press, and soon it meets
the rock.

```found-in
Sleep until somebody needs you: that's how a battery lasts for years.
- car: The key of a car sleeps until you press its button.
- tv: A remote control does nothing at all until you touch it.
- bell: A doorbell without a wire wakes up when somebody presses it.
```
