```message
Omar: I measured the way to the big rock: ten seconds at power 100, and Dusty stands right in front of it. So Dusty drives by its own clock and stops when it says ten. Today it drove straight into the rock. Is time slower on Mars?
Ines: No. I think my program is.
```

Dusty's program counts the seconds and measures the light at the same time. It has no
long `delay`, everything looks as you learned it. And still the clock runs late. Not once,
but a little in every second. When Dusty's clock said ten, it had driven for more than
twelve, and the rock was there long before.

Small mistakes that add up are hard to see. One second of testing looks fine. Ten seconds
look almost fine. You have to let it run for a while.

### When do you really look at the clock?

Say you want to do something every 100 milliseconds. But in this program, one round of
`loop()` takes 30, because measuring the light takes some time. So you don't look at the
clock all the time. You look at 30, 60, 90, 120.

At 90 it's too early. At 120 you see that it is time. You are 20 milliseconds late. That's
no tragedy, it can happen.

The question is what comes next. **When is the next time?** There are two answers:

```signal
caption: The same job, remembered in two ways. One round takes 30 ms
step: "100 after I did it." The 20 ms are lost, each time again
DONE: LOW 120ms, HIGH [10ms], LOW 110ms, HIGH [10ms], LOW 110ms, HIGH [10ms], LOW 30ms
step: "100 after I should have done it." Late sometimes, but never more and more
DONE: LOW 120ms, HIGH [10ms], LOW 80ms, HIGH [10ms], LOW 80ms, HIGH [10ms], LOW 90ms
```

It's like catching a bus. If you come five minutes late today, the bus tomorrow still
comes at eight. You don't move the whole timetable by five minutes because you overslept.

### Two kinds of jobs

For a blinking light, the first way is fine. Nobody notices a few milliseconds. But when
you **count** something, so that a hundred small steps must make exactly ten seconds, the
steps have to follow the timetable.

---

## Mission: Back on Time

Here is the program. Dusty starts with `drive(100, 100)`. Ten steps of 100 milliseconds
make one second, and at each second it sends a line. At second 10 it stops the wheels. Its
clock runs late. Find the line that moves the timetable, and fix it. Leave the measuring
of the light as it is.

**Expected result**

Dusty drives for ten real seconds and stops in front of the rock. After twelve seconds it
says `Second: 12`, and not `Second: 10`.

```found-in
Small mistakes in a clock grow with every day.
- watch: A cheap watch is a few seconds late each week, and nobody notices for a month.
- satellite: GPS satellites carry the best clocks we have. A tiny error would put you in a river.
- bell: The clock of an old church has to be set again by hand, for the same reason.
```
