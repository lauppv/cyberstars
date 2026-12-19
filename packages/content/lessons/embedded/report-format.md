```message
Omar: Dusty drove into the evening yesterday and talked the whole way. I have 4,000 lines like "It is quite light, minus 20 degrees, and I'm driving". I want a graph: the light going down, and the moment Dusty stopped. My computer looks at this and has no idea what to do.
```

You've written all your messages for people. People can read almost anything. If you write
"Temp: -20" today and "temperature is -20" tomorrow, Omar understands both. A computer
doesn't. It wants the same thing at the same place, in every line, always.

### Decide once, then keep it

Such an agreement is called a **format**. For lists of numbers there is a very simple one,
and almost every program in the world can read it. You put the values in a fixed order and
write a comma between them:

```text
12,614,61
13,613,61
14,601,62
```

No words, no units, no spaces. What do the numbers mean? You agree on it once, on paper:
first the second, then the light, then the temperature. After that nobody has to say it
again.

A file with such lines is called a CSV file, for "comma-separated values". Save it, open
it in a spreadsheet, and each number is in its own cell.

### print and println

You know both, and here you see why there are two. `print` stays on the line. `println`
ends it. A line with three values is five small steps:

```cpp run
int lap = 0;

void setup() {
  Serial.begin(9600);
}

void loop() {
  lap++;
  Serial.print(lap);
  Serial.print(",");
  Serial.print(random(300, 360) / 10.0, 1);
  Serial.print(",");
  Serial.println(random(60, 180));
  delay(1000);
}
```

This is a runner: the lap, the time, the heartbeat. One line for each lap.

The last value is the place where people make mistakes. After it comes no comma, only the
end of the line. `3,32.5,120,` has an empty fourth value, and some programs stumble over
it.

### Raw or finished?

Should Dusty send degrees, or the raw number from `analogRead`? Both are fine, if you
write it down. Raw numbers have one advantage. If you find a mistake in your formula next
month, you can still work out everything again. With finished degrees you can't go back.

---

## Mission: A Line for the Computer

Your program has the `drive()` function from Part 3 ready. Dusty drives on with
`drive(200, 200)` while the light reading is **300** or more, the `DARK` at the top of your
program. Below it, it is too dark to see the stones, and the wheels stop. When it gets light
again, Dusty drives on.

Once every second, send one line with four values and commas between them, nothing else:

1. the seconds since the start, the first line after one second: `1`, `2`, `3`...
2. the raw reading of the light, from A0
3. the raw reading of the temperature, from A1
4. the wheels: `1` while Dusty drives, `0` while it stands

```text
1,614,61,1
```

**Expected result**

Dusty drives until it gets dark, and the lines say so. They all look the same. Only the
numbers change, and the last one turns to 0 when the wheels stop.

```found-in
Simple lines of values travel between machines all day long.
- satellite: A GPS receiver sends lines with commas, many times a second.
- scale: A scale in a shop sends the weight to the cash desk as a line of text.
- heart: Hospitals keep the numbers of their machines in files like this.
```
