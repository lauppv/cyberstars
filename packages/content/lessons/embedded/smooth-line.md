```message
Ines: It works! But it wags so much that I get seasick from watching. And it's slow. The station closes at six.
```

"Too far left" and "too far right". With only two answers, you can only do two things, and
both are always too much. But look at what the sensor really tells you.

### Half of a spot

The sensor looks at a spot, not at a point. When the spot lies half on the line and half on
the sand, it sees something between dark and bright:

```text
all on sand      about  82
half and half    about 512
all on the line  about 942
```

So the number doesn't only say **if** you're wrong. It says **how much**. 512 means perfect:
right on the edge. 600 means a tiny bit too far left. 900 means a lot.

And what do you do with an error that has a size? You know it already. You did it with the
heading.

> error = reading - 512
>
> steering = error \* strength

### A small strength

The heading had errors like 3 or 10. Here they go up to 430. So the strength must be much
smaller this time, less than 1. How much? Think backwards. When the error is as big as it
gets, how much steering do you want? If it's 80, then 80 / 430 is about 0.2.

```cpp run
#define STRENGTH 0.2

void setup() {
  Serial.begin(9600);
  for (int reading = 82; reading <= 942; reading = reading + 86) {
    float steering = (reading - 512) * STRENGTH;
    Serial.print(reading);
    Serial.print(" left ");
    Serial.print(100 + steering, 0);
    Serial.print(" right ");
    Serial.println(100 - steering, 0);
  }
}

void loop() {
}
```

Read it from top to bottom. On the sand the right side is strong, and Dusty turns left. On
the line it's the other way round. In the middle both are equal. No jump anywhere.

Because `STRENGTH` has a point, the steering has to be a `float`. With an `int`, small errors
would be cut to 0, and Dusty wouldn't see them.

---

## Mission: Before the Station Closes

Follow the right edge of the line, more than **7 metres**, in **20 seconds**. You can't do it
at walking pace, and you can't do it if you wag.

**Expected result**

Dusty glides along the edge as if it were on rails.

```found-in
Half covered, half not: that's enough to follow an edge very exactly.
- printer: A printing machine follows the edge of the paper, so the picture sits right.
- train: The wheels of a train have a slope that always brings them back to the middle.
- car: A car that keeps its lane measures how far it is from the line, not just if.
```
