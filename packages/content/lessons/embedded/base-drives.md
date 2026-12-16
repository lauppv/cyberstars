```message
Omar: I have the map on my wall and Dusty has wheels. Today I drive!
Ines: Then Dusty has to understand you. And it has to be cleverer than you, when you steer it into a rock.
```

Omar sends his route as a list of orders. Dusty drives them one by one, and says after each
one how it went.

Omar's map isn't perfect. Sometimes there's a rock where he sees nothing. So Dusty must keep
its eyes open, even when base says "drive".

---

## Mission: Omar's Route

Dusty understands these orders, one on each line:

- `DRIVE` and a number from **1 to 300**: that many centimetres forward
- `TURN` and a number from **-180 to 180**, but not 0: that many degrees on the spot, to the
  right if it's above zero

After each order comes exactly one answer:

- `OK` when it's done
- `BLOCKED` when there was a rock less than **40 centimetres** ahead on the way. Dusty stops at
  once, and the rest of this order is forgotten.
- `ERROR` when Dusty doesn't understand the order. Then nothing moves.

Orders may come while Dusty still drives. It stands still for the first second, so that you can
measure the drift.

**Expected result**

Dusty drives Omar's route, and doesn't believe that the way is free.

```found-in
People far away give the orders, and the machine watches its own step.
- drone: A drone stops in front of a wall, even if you push the stick forward.
- tractor: A farmer sends a tractor out by phone, and it stops when somebody is in the way.
- robot: Robots that look at pipes under the street are driven from a van above.
```
