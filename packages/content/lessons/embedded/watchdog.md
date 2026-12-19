```message
Omar: Dusty asks me every second if the way ahead is still clear, and drives on while it waits for my yes. Yesterday I went to get a sandwich. Dusty waited for my yes, and drove, and waited, and drove, right into a rock.
```

Look at this small loop. You've written many like it:

```cpp
while (Serial.available() == 0) {
}
```

"Wait until an answer comes." And if none comes? Then it waits. Forever. The program isn't
broken, and it will never go on.

Mostly you can prevent that with a timeout, and you should. But nobody finds every place. A
part breaks that always worked. A wire gets loose. And somewhere there's a loop that you forgot.

### The dog

Now you'll see why the second clock in the chip is called **watchdog**. Imagine a dog that has
to be patted every two seconds. As long as somebody pats it, it's quiet. If nobody does, then
something must have happened to its owner. It barks so loudly that everybody wakes up.

Patting means: "I'm still here." Barking means: the chip is **reset**. It starts again from
the beginning, with `setup`, as if you had taken the power away and given it back.

```cpp
#include <avr/wdt.h>

wdt_enable(WDTO_2S);    // the dog comes: two seconds
wdt_reset();            // pat the dog
```

Run this one and look how the dog barks, again and again:

```cpp run
#include <avr/wdt.h>

void setup() {
  Serial.begin(9600);
  Serial.println("Good morning");
  wdt_enable(WDTO_2S);
}

void loop() {
  Serial.println("working");
  delay(300);

  if (millis() > 1500) {
    Serial.println("stuck");
    while (true) {
    }
  }

  wdt_reset();
}
```

### Where do you pat it?

In one place, where your program passes by when all is well. At the end of `loop` is good. Never
put it inside the loop that could get stuck. There it says "I'm still here" although nobody is
at home.

And all normal work has to fit in between. If `loop` sometimes needs three seconds, a dog with
two seconds barks for no reason.

After a reset everything is forgotten. All variables start again. It's not nice. But a rover
that forgets something is better than one that is stuck forever.

That's also why Dusty's `setup` stops the wheels first. Whatever happened before the reset,
it starts again standing still.

---

## Mission: The Dog on Duty

Here is the program. Dusty asks base `Clear?`, waits for an answer, and then drives for a
second with `drive(150, 150)`. While it waits for the next answer, the wheels keep turning.
If base doesn't answer, Dusty is stuck in the waiting loop, and drives on and on.

Add a watchdog of **2 seconds**. The program itself stays as it is.

**Expected result**

When base is quiet for too long, Dusty starts again: the wheels stop before the rock, and
Dusty asks once more. As long as base answers, the dog stays quiet and Dusty drives on.

```found-in
A watchdog is in nearly every machine that nobody can walk up to.
- router: Many routers start again by themselves when they get stuck.
- train: A train driver has to press a pedal again and again, or the train brakes.
- satellite: A satellite that doesn't hear from its program switches it off and on.
```
