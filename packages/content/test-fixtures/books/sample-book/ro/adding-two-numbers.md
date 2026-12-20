# Adunarea a două numere {#adding-two-numbers}

Ca să adune, un calculator nu are nevoie de un tabel de sume. Adună câte un loc o dată, de la dreapta, cum ai învățat pe hârtie, iar regulile pentru un loc sunt scurte.

## Câte un bit o dată {#one-bit-at-a-time}

Doi biți pot da 0, 1 sau 2. Doi este `10` în binar (vezi [cât valorează un șir de biți](counting-in-binary.md#what-a-row-of-bits-is-worth)), deci locul păstrează un 0 și **transportă** un 1 la locul din stânga lui:

| a | b | suma | transport |
| - | - | ---- | --------- |
| 0 | 0 | 0    | 0         |
| 0 | 1 | 1    | 0         |
| 1 | 0 | 1    | 0         |
| 1 | 1 | 0    | 1         |

Suma este 1 când exact un bit este 1: acesta e *sau exclusiv*, scris $a \oplus b$. Transportul este 1 când amândoi sunt: acesta e *și*, scris $a \land b$. Un circuit care le face pe amândouă este un **semi-sumator**.

![Un semi-sumator: cei doi biți intră într-o poartă XOR, care dă suma, și într-o poartă AND, care dă transportul](pictures/half-adder.svg "Un semi-sumator")

[Semi-sumatorul](#half-adder) nu are loc pentru un transport venit din dreapta. Un **sumator complet** ia trei biți, iar două semi-sumatoare fac unul.

## Tot programul {#the-whole-program}

Acest program adună două numere doar cu aceste reguli. Citește-l de la `main`, de jos în sus.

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

Afișează:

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

## Unde merge transportul {#where-the-carry-goes}

Bucla care parcurge locurile și verificarea de după ea sunt rândurile 43-48:

```python numbers=43 title="adder.py, the loop in add"
    for a, b in zip(x_bits, y_bits):
        total, carry = full_adder(a, b, carry)
        result.append(total)
    if carry == 1:
        print("  The sum does not fit in", width, "bits!")
    return from_bits(result)
```

> [!WARNING]
> Opt biți țin numere până la 255. Peste atât, ultimul transport nu mai are loc, iar suma o ia de la capăt: 200 + 100 dă 44, adică 300 - 256.
