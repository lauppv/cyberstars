```message
Omar: Minus fifty at night. Minus fifty at noon. Minus fifty next to the warm motor. And Dusty hasn't moved all day. It thinks its grease is frozen, and it waits for a warm moment that never comes.
Ines: I changed one small thing in the formula. It looked nicer.
```

A sensor that always says the same thing is very suspicious. The real world is never so
still. Either the wire is loose, or the program throws the reading away somewhere on the
way.

How do you find out which? Follow the number, step by step, and look at it after each
one. Ines did half of this work already. Her program sends the raw reading too, and it is
fine: it goes up and down with the temperature. So the wire is good and the sensor is
good. The number gets lost in the formula.

### What is left of a pizza

Share 7 pizzas among 2 people. Everybody gets 3 and a half. Now ask the chip:

```cpp run
void setup() {
  Serial.begin(9600);
  Serial.println(7 / 2);
  Serial.println(7 / 2.0);
  float half = 7 / 2;
  Serial.println(half);
}

void loop() {
}
```

The first answer is 3. When both numbers are whole, the chip divides in whole numbers,
and whatever is left over is thrown away. The second one is 3.50. One of the two has a
point, so now the chip counts with the part after it.

The third one is the trap. There is a `float` on the left, and still you get 3.00. The
chip works out the right side first, with whole numbers, and gets 3. Only then it looks
where to put it. The half was already gone.

### What happens with a small number?

Now take a small number and divide it by a big one, both whole. 61 / 1023, for example.
The real answer is 0.06. What does the chip keep of it?

And if you multiply that by 5, or by a million, what do you get?

---

## Mission: Give Omar His Weather Back

Here is the program. It is yours from the last lesson, with Ines's nicer formula: it
sends the reading and the degrees, and drives when it is warmer than -30. The formula has
all the right numbers in it, and still it always says -50. Fix it, so that Dusty sends the
real temperature, and drives again. Two characters are enough.

**Expected result**

The second number on each line follows the temperature, about -20 on a normal day, and
Dusty drives. On a cold morning it waits, and sets off when it gets warmer.

```found-in
A whole number divided by a bigger one gives zero, and no warning. It catches everybody once.
- calculator: A calculator always shows the part after the point. Most programs don't.
- gamepad: A game where you won 3 of 4 rounds can show "0%" for the same reason.
```
