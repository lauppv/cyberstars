```message
Omar: Every drive so far went where we told it to. But what if there is a rock in front of Dusty? It can't see yet.
Ines: It can feel! There is a bumper on its nose.
```

A bumper is a bar at the front of the rover, with a switch behind it. When the bar
touches a rock, the switch closes. To the chip it is a button like any other. But this
time no finger presses it. The world does.

```wiring
8 <- OUT
4 -> DIR
5 -> SPEED
7 -> DIR
6 -> SPEED
```

Pin 8 works exactly like the button: it goes to ground when the bumper touches something.
So it needs a pull-up, and `LOW` means "I'm touching a rock".

### Wheels you can borrow

You know `forward()` and `stop()`. But a bumper only works if Dusty touches the rock
slowly, and rolling slowly is something `forward()` can't do. You'll learn how in the next
part of the course. For today, two small functions are already in your program. You don't have to
understand what is inside. You only call them:

- `driveSlowly()` makes Dusty roll forward
- `stopWheels()` makes it stop

Notice that `driveSlowly()` doesn't wait. It starts the wheels and comes back at once.
The wheels go on turning while your program does other things, and they turn until
somebody calls `stopWheels()`. The light was the same: you turned it on, and it stayed on.

### Drive and look, all the time

Here is a plan that sounds good and isn't:

```cpp
driveSlowly();
delay(3000);
stopWheels();
```

For three seconds the chip only waits. If there is a rock after one second, Dusty pushes
against it for two more, and nobody reads the bumper. How far away is the rock? We don't
know, so no number in that `delay` is right.

When you can't know how long something takes, don't wait for a time. Wait for the thing
itself. `loop()` runs thousands of times a second, so it can ask the bumper each time, and
answer in less than a millisecond.

At this speed a touch does no harm. Faster than about 30 centimetres a second, the same
touch would be a crash, and no bumper can help.

---

## Mission: Stop When You Touch

Let Dusty roll forward slowly. As soon as the bumper touches a rock, stop the wheels, and
keep them stopped.

The rock is at another distance in every test, so don't count on the time.

**Expected result**

Dusty rolls up to the rock, touches it gently, and stands still.

```found-in
Feeling the world by touching it is simple, and it still works very well.
- robot: A robot vacuum has a bumper in front and turns when it touches a chair.
- printer: A 3D printer finds the end of its track by touching a small switch.
- door: A lift's door opens again when something touches its edge.
```
