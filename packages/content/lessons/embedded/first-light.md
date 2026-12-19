Far away on Mars, a small rover has just landed. Its name is Dusty. It has six wheels, a few
sensors, a battery and a brain the size of a fingernail. Right now it does nothing at all,
because nobody has told it what to do.

```message
Ines: Hi! I'm Ines, I built Dusty's electronics.
Omar: And I'm Omar. I plan where Dusty goes. Look at the map: Dusty came down in the wrong place. Our station is on the other side of a rocky field.
Ines: Dusty can't get there alone. Somebody has to write the program that drives it. That's you.
```

### The mission of this course

By the last lesson, Dusty drives all the way to the station on its own. It crosses the field,
goes around the rocks, follows the road and stops in front of the door. Nobody steers it from
base: every move comes from your program.

To get there, you teach Dusty one thing at a time:

1. **Signs of Life**: tell base it's alive, with its lamp and with messages.
2. **Buttons and Switches**: feel a touch on its bumper.
3. **Wheels**: drive forward and back, slower and faster.
4. **Seeing Rocks**: measure how far away the next rock is.
5. **Light, Heat, Battery**: read the world around it.
6. **Doing Two Things at Once**: drive and watch at the same time.
7. **Never Miss a Signal**: count every turn of its wheels.
8. **Talking to Base**: send reports and take orders.
9. **Staying on Course**: keep its direction and follow a road.
10. **Surviving the Night**: save the battery until the sun comes back.
11. **The Long Drive**: the whole trip, from where it landed to the door.

But first, base doesn't even know if Dusty survived the landing. That's your first job.

You should already know a little C: variables, `if`, loops and functions. If those words are
new, take the C course first, then come back. Dusty will wait.

### A very small computer

Dusty's brain is a **microcontroller**: a whole computer in one small chip. It has no
screen, no keyboard and no Windows or Linux on it. It has only your program, which
starts by itself when the chip gets power.

So how does a program without a screen do anything? Look at the edges of the chip. It
has metal legs, called **pins**, and a wire can go from each pin to something else: a
light, a motor, a sensor. Your program can put electricity on a pin or take it away.
That is how code moves things in the real world.

```chip

```

Dusty's chip sits on a board called Arduino Uno, which you can buy in a shop. The same
code would run on it. On top of Dusty's antenna there is a small lamp, wired to pin 13:

```wiring
13 -> +
```

This kind of light is called an **LED**. It needs very little power and lasts for years.

### Telling a pin what to do

Here is a whole program for the light. Run it and look at the board under it:

```cpp run led
void setup() {
  pinMode(13, OUTPUT);
  digitalWrite(13, LOW);
}

void loop() {
}
```

Nothing happens? That's right, this program keeps the light off. Let's read it:

- `setup()` is the first function the chip runs, once, when it gets power. You don't
  call it yourself.
- `pinMode(13, OUTPUT)` says that your program will **send** on pin 13. A pin can also
  listen, so you have to say which one you want.
- `digitalWrite(13, LOW)` takes the electricity off the pin. The other word is `HIGH`,
  which puts 5 volts on it.
- `loop()` is empty for now. You'll need it in the next lesson, but it must be there.

### Give the pin a name

A program full of 13s is hard to read. So we give the number a name at the top, once:

```cpp
#define LED 13
```

From then on you write `LED`, and everybody can see what the line is about. In the
missions, this part is already written for you.

---

## Mission: A Sign of Life

Omar is waiting. Turn Dusty's light on, and leave it on.

Press Run to try your program on the board. When the light does what you want, press
Run Tests.

**Expected result**

The LED goes on as soon as Dusty gets power, and it stays on.

```found-in
Almost every machine has a small light that says it has power.
- tv: The small red light on a TV shows that it is plugged in and waiting.
- coffee: A coffee machine turns a light on when the water is hot.
- keyboard: The Caps Lock light on a keyboard is an LED on a pin of a small chip.
```
