```message
Ines: I changed your strength from 5 to 1, and Dusty fell asleep on the way. Then I tried 100, and it shook its head like somebody who doesn't want to eat spinach.
```

The strength is only a number, and you have to choose it. Both ends are bad, and in
different ways.

**Too weak**, and Dusty does too little. It gets there, but it takes forever. When only two
degrees are left, the steering is so small that nearly nothing happens.

**Too strong**, and Dusty overdoes it. It rushes to the right place, can't stop in time, and
shoots past. Now it is wrong on the other side, and it rushes back. And again.

### Try it without a rover

You know this program. It wants to get from 0 to 100. Run it, then change `STRENGTH` to 1.8,
and then to 2.1:

```cpp run
#define STRENGTH 0.1

float place = 0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  float error = 100 - place;
  place = place + error * STRENGTH;
  Serial.println(place);
  delay(300);
}
```

With 0.1 it crawls. With 1.8 it jumps over the goal, and back, and over it again, a bit less
each time. With 2.1 each jump is bigger than the one before, and it never ends.

### Why can't it just stop?

Because the world is slow. Dusty's motors need a moment to get faster, and a moment to get
slower. In this lesson the gyroscope is asked four times a second, and between two questions
Dusty is blind. When your program hears "you are there", Dusty is already past it.

The more often you look, the stronger you can be. Four times a second isn't often, and that's
on purpose: here you can see the shaking well.

### How do engineers find the number?

They try. Really. Begin with a small number and double it until it starts to shake. Then go
back to about half of it. There are books about better ways, and most people still do it
like this.

---

## Mission: Turn and Stay

Turn on the spot by **90 degrees** to the right, with a P controller: the bigger the error,
the faster the turn. There's no driving forward here, only turning.

Three seconds after the turn begins, at 4 seconds of the run, Dusty must be there. From then
on it may be off by **3 degrees** at most, and it must not shake.

The skeleton in `loop` looks four times a second. Leave it like that, and find a good strength.

**Expected result**

Dusty swings to the right, slows down by itself, and stops at 90.

```found-in
Somebody had to find this number for every machine that moves by itself.
- printer: The head of a 3D printer shakes if its controller is too strong, and you see waves.
- camera: A camera that holds itself still begins to tremble if you set it too strong.
- door: A door closer has a screw for this: too weak, and it stays open, too strong, and it slams.
```
