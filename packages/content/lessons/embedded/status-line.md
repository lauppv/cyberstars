```message
Omar: We heard it! Everybody here is clapping. Now I need numbers: the battery, the temperature outside, and how many wheels touch the ground. All on one line, please, I have a long table to fill in.
```

Until now you sent words that never change. But a report is a mix: some words that stay
the same, and some numbers that come from the program. How do you put them on one line?

### print and println

There are two ways to send, and they look almost the same:

- `Serial.print(x)` sends `x` and stays on the same line
- `Serial.println(x)` sends `x` and then starts a new line

So you build a line from pieces. You send each piece with `print`, and the last one with
`println`:

```cpp run
int rocks = 3;
int photos = 12;

void setup() {
  Serial.begin(9600);
  Serial.print("Rocks: ");
  Serial.print(rocks);
  Serial.print(", photos: ");
  Serial.println(photos);
}

void loop() {
}
```

Base reads `Rocks: 3, photos: 12`. From the other side nobody can see that it came in four
pieces.

Look at the difference between the first two `print` lines. `"Rocks: "` has quotes, so it
is text and it is sent exactly as it is. `rocks` has no quotes, so it is the variable, and
its **value** is sent. If you write `Serial.print("rocks")`, base gets the word rocks, and
Omar asks you how many a "rocks" is.

### Mind the spaces

The chip adds nothing by itself. If you send `"Rocks:"` without the space at the end, you
get `Rocks:3`. Every space and comma between two pieces has to be inside one of the
texts. Take the space out in the example and run it again.

Where does the symbol after a number go? In the next piece. To get `45%`, send the number
first, then a text that starts with `%`:

```cpp
Serial.print(charge);
Serial.print("% left");
```

---

## Mission: Dusty's First Report

Ines measured these values for you. Put them in variables:

- `battery` is 87
- `temperature` is -12
- `wheels` is 6

Then send them, once, in this form:

```text
Battery: 87%, temperature: -12 C, wheels: 6
```

**Expected result**

One single line in the serial monitor, exactly like the one above.

```found-in
A short line of words and numbers is how many machines report how they are.
- scale: A shop's scale sends the weight and "kg" to the till as one line of text.
- thermometer: A weather station sends its numbers in lines just like this one.
- plane: Planes send their height and speed to the ground in short reports.
```
