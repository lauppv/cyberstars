```message
Omar: The glass tube is ready, and the place where we need it is three metres ahead and two metres to the right. There are rocks on the way. Will Dusty bring it there?
```

This is the longest drive so far, and you know everything it needs:

- Each side has a direction pin and a speed pin. Set the direction first.
- A motor stays as you left it. It stops only when you say so.
- `analogWrite(pin, 0 to 255)` sets the power. On the pin it is very fast on and off, PWM.
- Both sides forward: straight. One back: a turn on the spot. One slower: a curve.
- The way is speed times time, and so is an angle.
- `drive(left, right)` hides four lines behind two numbers.

And the numbers you need:

- at full power Dusty drives 0.9 metres in a second
- at a power of 100, on the spot, it turns 46 degrees in a second

### Draw the map first

Before you write code, draw this on paper. Dusty stands at the bottom and looks up.

```text
        rock
                        target     rock
         |------------->
         |
         |      rock
         |
       Dusty
```

There is a rock right behind the corner, one between Dusty and the target, and one right
behind the target. So don't cut the corner, and don't drive too far.

Plan the moves and work out each time. How long is three metres at the power you choose?
Choose a power that isn't too high. You'll be slower, and your mistakes will be smaller.

Then write it move by move. Run it after each one, and go on only when Dusty stands where
you want it.

---

## Mission: The First Delivery

1. Drive to the place **three metres ahead and two metres to the right**, without touching
   a rock. Keep the light off while Dusty drives.
2. Stop there.
3. Flash the light **three times**, 200 milliseconds each time, to say that the tube has
   arrived. After that the light stays off.

**Expected result**

Dusty drives to the place, stops, and flashes three times.

```found-in
Robots that carry things from one place to another are already at work.
- robot: In some hospitals, small robots bring medicine from room to room.
- forklift: In big warehouses, machines without a driver carry boxes all night.
- plant: Robots in greenhouses drive between the rows and bring water to the plants.
```
