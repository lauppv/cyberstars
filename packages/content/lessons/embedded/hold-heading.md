```message
Omar: I drew a straight line on the map and told Dusty to drive along it. Dusty drew a banana.
Ines: There's a hill on the right. It pushes the nose down the slope.
```

On flat ground, equal power left and right means straight on. On a slope it doesn't. The
nose slides downhill, a little bit, all the time. You can't calculate that before, because
every slope is different.

But Dusty knows now which way it looks. So it can **notice** that it's wrong, and do
something against it.

### How wrong am I?

Think of riding a bike. You don't hold the handlebars still and hope. You look ahead, and
when you drift to the left, you steer to the right. A little if it's only a little. More if
it's more. You do this all the time and don't even think about it.

For Dusty this is one subtraction and one multiplication:

> error = where I want to look - where I look
>
> steering = error \* strength

Then you put the steering on top of the left wheels and take it off the right wheels. If
the error is 0, both sides get the same, and Dusty drives straight. If Dusty looks too far
left, the error is above zero, the left side gets faster, and the nose comes back to the
right.

No `if` at all. Left, right, a little, a lot: all in one line.

### Closer and closer

Look what happens when you do this again and again:

```cpp run
float place = 0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  float error = 100 - place;
  place = place + error * 0.3;
  Serial.println(place);
  delay(500);
}
```

Big steps at the beginning, small ones at the end. It gets closer to 100 and never jumps
past it. Change `place` to 300, and it comes from the other side.

Engineers call this a **P controller**. The P stands for "proportional": the more wrong you
are, the more you do about it.

---

## Mission: No More Bananas

Drive straight on with a power of **100**, for the whole time. Beside you there's a hill that
pushes the nose away. Dusty must never look more than **8 degrees** to the side.

The function that measures the drift is in your program already. Call it before you drive.

**Expected result**

Dusty passes the hill and still looks straight ahead.

```found-in
Measure, compare, correct: this is one of the most useful ideas in all of engineering.
- car: Cruise control gives more gas when the car gets slower on a hill.
- ship: The autopilot of a ship turns the rudder the more, the more the ship is off.
- drone: A drone that the wind pushes leans against it, just as much as it must.
```
