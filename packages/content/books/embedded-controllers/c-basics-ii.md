# C Basics II

## 4.1 Input and Output

We’ve seen the use of `printf()` to send information to the computer screen. `printf()` is a very large and complicated function with many possible variants of format specifiers. Format specifiers are the “% things” used as placeholders for values. Some examples are:

|  |  |
| --- | --- |
| `%f` | float |
| `%lf` | double (long float) |
| `%e` | float using exponent notation |
| `%g` | float using shorter of `e` or `f` style |
| `%d` | decimal integer |
| `%ld` | decimal long integer |
| `%x` | hexadecimal (hex or base 16) integer |
| `%o` | octal (base 8) integer |
| `%u` | unsigned integer |
| `%c` | single character |
| `%s` | character string |

*Figure 4.1, print format types*

Suppose that you wanted to print out the value of the variable `ans` in decimal, hex, and octal. The following instruction would do it all:

```c
printf(“The answer is %d, or hex %x, or octal %o.\n”, ans, ans, ans );
```

Note how the three variables are labeled. This is important. If you printed something in hex without some form of label, you might not know if it was hex or decimal. For example, if you just saw the number “23”, how would you know it’s 23 decimal or 23 hex (35 decimal)? For that matter, how would you set a hex constant in your C code? The compiler would have no way of “knowing” either. To get around this, hex values are prefixed with `0x`. Thus, we have `0x23` for hex 23. The `printf()` function does not automatically add the `0x` on output. The reason is because it may prove distracting if you have a table filled only with hex values. It’s easy enough to use `0x%d` instead of just `%d` for the output format.

You can also add a field width specifier. For example, `%5d` means print the integer in decimal with 5 spaces minimum. Similarly, `%6.2f` means print the floating point value using 6 spaces minimum. The “.2” portion is a precision specifier and in this case indicates 2 digits after the decimal point are to be used. As you can see, this is a very powerful and flexible function!

The mirror input function is `scanf().` This is similar to Python’s `input` statement. Although you can ask for several values at once, it is generally best to ask for a single value when using this function. It uses the same sort of format specifiers as `printf()`. There is one important point to note. The `scanf()` function needs to know where to place the entered value in computer memory. Simply informing it of the name of the variable is insufficient. You must tell it where in memory the variable is, in other words, you must specify the address of the variable. C uses the `&` operator to signify “address of”. For example, if you wish to obtain an integer from the user and place it in a variable called `voltage`, you might see a program fragment like so…

```c
printf(“Please enter the voltage:”);
scanf(“%d”, &voltage);
```

**It is very common for new programmers to forget the `&`. Be forewarned!**

## 4.2 Variable Sizes

A common question among new programers is “Why are there so many sizes of variables available?” We have two different sizes of reals; `float` at 32 bits, and `double` at 64 bits. We also have three different sizes of intgers at 8, 16, and 32 bits each[^1]. In many languages, there’s just real and integer with no size variation, so why does C offer so many choices? The reason is that “one size **doesn’t** fit all”. You have options in order to optimize your code. If you have a variable that ranges from say, 0 to 1000, there’s no need to use more than a short (16 bit) integer. Using a 32 bit integer simply uses more memory. Now, you might consider 2 extra bytes to be no big deal, but remember that we are talking about embedded controllers in some cases, not desktop systems. Some small controllers may have only a few hundred bytes of memory available for data. Even on desktop systems with gigabytes of memory, choosing the wrong size can be disastrous. For example, suppose you have a system with an analog to digital converter for audio. The CD standard sampling rate is 44,100 samples per second. Each sample is a 16 bit value (2 bytes), producing a data rate of 88,100 bytes per second. Now imagine that you need enough memory for a five minute song in stereo. That works out to nearly 53 megabytes of memory. If you had chosen long (32 bit) integers to hold these data, you’d need about 106 megabytes instead. As the values placed on an audio CD never exceed 16 bits, it would be foolish to allocate more than 16 bits each for the values. Data sizes are power-of-2 multiples of a byte though, so you can’t choose to have an integer of say, 22 bits length. It’s 8, 16, or 32 for the most part (some controllers have an upper limit of 16 bits).

In the case of `float` versus `double`, `float` is used where space is at a premium. It has a smaller range (size of exponent) and a lower precision (number of significant digits) than `double`. `double` is generally preferred and is the norm for most math functions. Plain floats are sometimes referred to as *singles* (that is, single precision versus double precision).

If you don’t know the size of a particular data item (for example an `int` might be either 16 or 32 bits depending on the hardware and compiler), you can use the `sizeof()` command. This looks like a function but it’s really built into the language. The argument is the item or expression you’re interested in. It returns the size required in bytes.

```c
size = sizeof( int );
```

`size` will be either 2 or 4 depending on the system.

## 4.3 More Math

OK, so what happens if you add or multiply two `short int` together and the result is more than 16 bits long? You wind up with an overrange condition. Note that the compiler cannot warn you of this because whether or not this happens will depend entirely on values entered by the user and subsequently computed within the program. Hopefully, you will always consider maximum value cases and choose appropriate data sizes and this won’t be a problem. But what actually happens? To put it simply, the top most bits will be ignored. Consider an 8 bit unsigned integer. It goes from 0 to 255. 255 is represented as eight 1s. What happens if you add the value 1 to this? You get a 9 bit number: a 1 followed by eight 0s. That ninth bit is thrown away as the variable only has eight bits. Thus, 255 plus 1 equals 0! This can create some serious problems! For example, suppose you wanted to use this variable as a loop counter. You want to go through a loop 500 times. The loop will never terminate because an 8 bit integer can’t go up that high. You keep adding one to it, but it keeps flipping back to 0 after it hits 255. This behavior is not all bad; it can, in fact, be put to good use with things like interrupts and timers, as we shall see.

What happens if you mix different types of variables? For example, what happens if you divide a `double` by an `int` or a `float` by `double`? C will *promote* the lesser size/precision types to the larger type and then do the operation. This can sometimes present a problem if you try to assign the result back to something smaller, even if you know it will always “fit”. The compiler will complain if you divide a `long int` by another `long int` and try to assign the result to a `short int`. You can get around this by using a *cast*. This is your way of telling the compiler that you know there is a potential problem, but to go ahead anyway (hopefully, because you know it will always work, not just because you want to defeat the compiler warning). Casting in C is similar to type conversion in Python (e.g., the `int()` function). Here’s an example.

```c
short int x, y=20;
long int z=3;

x=(short int)(y/z);
```

Note how you are directing the compiler to turn the division into a `short int`. Otherwise, the result is in fact a `long int` due to the promotion of `y` to the level of `z`. What’s the value of `x`? Why it’s 6 of course! Remember, the fractional part is meaningless, and thus lost, on integer divides.

Casting is also useful when using math functions. If you have to use `float`, you can cast them to/from `double` to make use of functions defined with `double`. For example, suppose `a`, `b`, and `c` are declared as `float` but you wish to use the `pow()` function to raise `a` to the `b` power. `pow()` is defined as taking two `double` arguments and returning a `double` answer.

```c
c = (float)pow( (double)a, (double)b );
```

This is a very explicit example. Many times you can rely on a “silent cast” promotion to do your work for you as in the integer example above. Sometimes being explicit is a good practice just as a form of documentation.

## 4.4 Bitwise Operations

Sometimes you’d like to perform bitwise operations rather than ordinary math. For example, what if you want to logically AND two variables, bit by bit? Bitwise operations are very common when programming microcontrollers as a means of setting, clearing and testing specific bits in control registers (for example, setting a specific pin on a digital port to read mode instead of write mode). C has a series of bitwise operators. They are:

|  |  |
| --- | --- |
| `&` | AND |
| `\|` | OR |
| `^` | XOR |
| `~` | One’s Complement |
| `>>` | Shift Right |
| `<<` | Shift Left |

*Figure 4.2, bitwise operators*

Note the double use of `&` for “address of” and now AND. The unary operation is always “address of”, and the binary operation is always AND, so `a & b` would **not** imply the address of `b`. If you wanted to AND `x` with `y`, shift the result 2 places to the left and assign the result to `z`, you’d use:

```c
z = (x&y)<<2;
```

Let’s look at a few examples. Suppose the variables `X`, `Y` and `Z` are `unsigned char`s. `X` and `Y` are set to 13 and 134, respectively. In hex, that’s 0x0d and 0x86 for bit patterns of 00001101 and 10000110.

```c
Z = X<<3;	// Z is 01101000 or 0x68
Z = X>>1;	// Z is 00000110 or 0x06
Z = ~X;	// Z is 11110010 or 0xf2
Z = X|Y;	// Z is 10001111 or 0x8f
Z = X&Y;	// Z is 00000100 or 0x04
Z = X^Y;	// Z is 10001011 or 0x8b
```

## 4.5 Setting, Clearing and Reading Register Bits

Bitwise operations may appear to be somewhat arcane to the uninitiated but are in fact commonly used. A prime use is in setting, clearing and testing specific bits in registers. One example involves configuring bidirectional ports for input or output mode via a *data direction register*, typically abbreviated DDR. Each bit of the DDR represents a specific output pin. A logic high might indicate output mode while a logic low would indicate input mode. Assuming DDR is an 8 bit register, if you wanted to set all bits except the 0ᵗʰ bit to input mode, you could write[^2]:

```c
DDR = 0x01;	// set bit zero to output mode
```

If sometime later you wanted to also set the 1ˢᵗ and 2ⁿᵈ bits to output mode while keeping everything else intact, the easy way to do it is simply to OR the bits you want:

```c
DDR = DDR | 0x06;
```

The prior operation may be performed using the more common shorthand:

```c
DDR |= 0x06;
```

Note that the preceding code does not affect any of the other bits so they stay in whatever mode they were originally. By the way, a set of specific bits (such as the 0x06 above) is often referred to as a *bit pattern* or *bitmask*.

To see if a specific bit is set, simply AND instead of OR. So, to see if the 1ˢᵗ bit of DDR is set for output mode, you could use something like:

```c
if ( DDR & 0x02 ) 	// true if set
```

Clearing bits requires ANDing with a bitmask that has been complemented. In other words, all 1s and 0s have been reversed in the bit pattern. If, for example, we want to clear the 0ᵗʰ and 4ᵗʰ bits, we’d first complement the bit pattern 0x11 yielding 0xee. Then we AND:

```c
DDR &= 0xee;
```

Often, it’s easier to just use the logical complement operator on the original bit pattern and then AND it:

```c
DDR &= (~0x11);
```

If you’re dealing with a single bit, you can use the left shift operator so you don’t even have to bother figuring out the bit pattern in hex. To set the 3ʳᵈ bit and then clear the 4ᵗʰ bit of DDR, you could use the following:

```c
DDR |=  (0x01<<3);
DDR &= ~(0x01<<4);
```

These operations are so common that they are often invoked using an in-line expansion via a `#define`.

## 4.6 #define

Very often it is desirable to use symbolic constants in place of actual values. For example, you’d probably prefer to use a symbol such as PI instead of the number 3.14159. You can do this with the `#define` preprocessor directive. These are normally found in header files (such as stdio.h or math.h) or at the top of a module of C source code. You might see something like:

```c
#define PI 3.14159
```

Once the compiler sees this, every time it comes across the token `PI` it will replace it with the value 3.14159. This directive uses a simple substitution but you can do many more complicated things than this. For example, you can also create something that looks like a function:

```c
#define parallel((x),(y))	((x)*(y))/((x)+(y))
```

The `x` and `y` serve as placeholders. Thus, the line

```c
a = parallel( b, c );
```

gets expanded to:

```c
a = (a*b)/(a+b);
```

Why do this? Because it’s an *in-line expansion* or *macro*. That means that there’s no function call overhead and the operation runs faster. At the same time, it reads like a function, so it’s easier for a programmer to follow. OK, but why all the extra parentheses? The reason is because `x` and `y` are placeholders, and those items might be expressions, not simple variables. If you did it this way you might get in trouble:

```c
#define parallel(x,y)	x*y/(x+y)
```

What if x is an expression, as in the following example?

```c
a = parallel(2+b,c);
```

This would expand to:

```c
a = 2+b*c/(2+b+c);
```

As multiplication is executed before addition, you wind up with `2` being added to the product of `b` times `c` *after* the division, which is not the same as the sum of `2` and `b` being multiplied by `c`, and that quantity then being divided. By using the extra parentheses, the order of execution is maintained.

Referring back to the bit field operations, here are some useful definitions for what appear to be functions but which are, in fact, bitwise operations expanded in-line:

```c
#define bitRead(value, bit)  (((value) >> (bit)) & 0x01)
#define bitSet(value, bit)   ((value) |= (1UL << (bit)))
#define bitClear(value, bit) ((value) &= ~(1UL << (bit)))
```

The `1UL` simply means 1 expressed as an unsigned long. Finally, `bit` could also be defined as a symbol which leads to some nice looking self-documenting code:

```c
#define LEDBIT 7

// more code here...

bitSet( DDR, LEDBIT );
```

`#define` expansions can get quite tricky because they can have nested references. This means that one `#define` may contain within it a symbol which is itself a `#define`. Following these can be a little tedious at times but ultimately are worth the effort. We shall look at a few down the road. Remember, these are done to make day-to-day programming easier, not to obfuscate the code. For now, start with simple math constant substitutions. They are extremely useful and easy to use. Just keep in the back of your mind that, with microcontrollers, specific registers and ports are often given symbolic names such as PORTB so that you don't have to remember the precise numeric addresses of them. The norm is to place these symbolic constants in ALL CAPS.

## 4.7 Keywords

Here is a list of keywords in the C language:

|  |  |  |  |  |
| --- | --- | --- | --- | --- |
| `auto` | `break` | `case` | `char` | `const` |
| `continue` | `do` | `default` | `double` | `else` |
| `entry` | `extern` | `float` | `for` | `goto` |
| `if` | `int` | `long` | `register` | `return` |
| `sizeof` | `short` | `static` | `struct` | `switch` |
| `typedef` | `union` | `unsigned` | `volatile` | `while` |

*Figure 4.3, C language keywords*

We’ve looked at quite a few of these already. Some that we haven’t you can probably guess the use of. As stated previously, C is a “skinny” language!

## 4.8 Exercises

1. Write a line of code that will print the statement “The result is *x* volts” where *x* is the value given by the floating point variable `output_voltage`.

2. Write a line of code to define a constant called `RECIP2PI` that is equal to 1/(2π).

3. Write the code to determine the number of bytes required for a variable called `POWER_SUPPLY`.

4. Assume the 8 bit variable `X` exists. Write the code to set the MSB (most significant bit), leaving all other bits unchanged.

5. Assume the 8 bit variable `Y` exists. Write the code to set the LSB (least significant bit), leaving all other bits unchanged.

6. Assume the 8 bit variable `Z` exists. Write the code to clear the MSB and LSB, leaving all other bits unchanged.

7. Assume the 8 bit variable `W` exists. Write the code to complement each bit (flip 0 to 1 and 1 to 0).

8. If `X` is 0x04 and `Y` is 0x09, what are a) `X|Y`, b) `X&Y`, c) `~X`, d) `0xf1&Y`?

9. If `X` is 0xf0 and `Y` is 0x11, what are a) `X|Y`, b) `X&Y`, c) `~X`, d) `0xf1&Y`?

[^1]: In some systems 80 bit doubles and/or 64 bit integers are also available.

[^2]: In C, bit position counting, like most sequences, starts from position 0 not position 1.
