```message
Omar: Dusty asked me for the time, and I was getting a sandwich. I was gone for an hour. It stood there the whole time and didn't move. Like a dog in front of a supermarket.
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
that forgets something is better than one that stands still forever.

---

## Mission: The Dog on Duty

Dusty asks base for the time, waits for an answer, and says thanks. If base doesn't answer, it
gets stuck. Add a watchdog of **2 seconds**. The program itself stays as it is.

**Expected result**

When base is quiet for too long, Dusty starts again and asks once more.

```found-in
A watchdog is in nearly every machine that nobody can walk up to.
- router: Many routers start again by themselves when they get stuck.
- train: A train driver has to press a pedal again and again, or the train brakes.
- satellite: A satellite that doesn't hear from its program switches it off and on.
```
