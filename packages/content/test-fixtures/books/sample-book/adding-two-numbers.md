# Adding two numbers

To add, a computer needs no table of sums. It adds one place at a time, from the right, as you learned to do on paper, and the rules for one place are short.

## One bit at a time

Two bits can add up to 0, 1 or 2. Two is `10` in binary (see [what a row of bits is worth](counting-in-binary.md#what-a-row-of-bits-is-worth)), so the place keeps a 0 and **carries** a 1 to the place on its left:

| a | b | sum | carry |
| - | - | --- | ----- |
| 0 | 0 | 0   | 0     |
| 0 | 1 | 1   | 0     |
| 1 | 0 | 1   | 0     |
| 1 | 1 | 0   | 1     |

The sum is 1 when exactly one bit is 1: that is *exclusive or*, written $a \oplus b$. The carry is 1 when both are: that is *and*, written $a \land b$. A circuit that does both is a **half adder**.

![A half adder: the two bits go into an XOR gate, which gives the sum, and into an AND gate, which gives the carry](pictures/half-adder.svg "A half adder")

The [half adder](#half-adder) has no room for a carry coming from the right. A **full adder** takes three bits, and two half adders make one.

## The whole program

This program adds two numbers with nothing but these rules. Read it from `main` at the bottom up.

```python numbers title="adder.py"
# Adds two numbers the way the computer does: one bit at a time,
# from the right, carrying a 1 to the next place when it has to.


def half_adder(a, b):
    """Adds two bits. Gives back the sum bit and the carry bit."""
    total = a ^ b  # 1 when exactly one of them is 1
    carry = a & b  # 1 when both are 1
    return total, carry


def full_adder(a, b, carry_in):
    """Adds two bits and the carry from the place on the right."""
    first_sum, first_carry = half_adder(a, b)
    total, second_carry = half_adder(first_sum, carry_in)
    carry_out = first_carry | second_carry
    return total, carry_out


def to_bits(number, width):
    """The bits of a number, the one on the right first."""
    bits = []
    for _ in range(width):
        bits.append(number % 2)
        number = number // 2
    return bits


def from_bits(bits):
    """The number a list of bits is worth, the one on the right first."""
    number = 0
    for place, bit in enumerate(bits):
        number = number + bit * 2**place
    return number


def add(x, y, width=8):
    """Adds two numbers bit by bit, with as many bits as width says."""
    x_bits = to_bits(x, width)
    y_bits = to_bits(y, width)
    result = []
    carry = 0
    for a, b in zip(x_bits, y_bits):
        total, carry = full_adder(a, b, carry)
        result.append(total)
    if carry == 1:
        print("  The sum does not fit in", width, "bits!")
    return from_bits(result)


def show(bits):
    """The bits as we write them: the one on the right last."""
    return "".join(str(bit) for bit in reversed(bits))


def main():
    pairs = [(1, 1), (3, 5), (25, 17), (100, 155), (200, 100)]
    for x, y in pairs:
        print(show(to_bits(x, 8)), "+", show(to_bits(y, 8)))
        total = add(x, y)
        print("  ", x, "+", y, "=", total)


main()
```

It prints:

```text title="Output"
00000001 + 00000001
   1 + 1 = 2
00000011 + 00000101
   3 + 5 = 8
00011001 + 00010001
   25 + 17 = 42
01100100 + 10011011
   100 + 155 = 255
11001000 + 01100100
  The sum does not fit in 8 bits!
   200 + 100 = 44
```

## Where the carry goes

The loop that walks the places, and the check after it, are lines 43 to 48:

```python numbers=43 title="adder.py, the loop in add"
    for a, b in zip(x_bits, y_bits):
        total, carry = full_adder(a, b, carry)
        result.append(total)
    if carry == 1:
        print("  The sum does not fit in", width, "bits!")
    return from_bits(result)
```

> [!WARNING]
> Eight bits hold numbers up to 255. Past that the last carry has no place left, and the sum wraps around: 200 + 100 gives 44, which is 300 - 256.
