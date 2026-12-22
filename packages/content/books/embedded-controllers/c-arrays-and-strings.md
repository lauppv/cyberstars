# C Arrays and Strings

## 6.1 Introduction

Up to now we haven’t talked much about character strings, that is, variables that contain non-numeric data such as a person’s name or address. There is no string variable type in C (unlike Python). In C, strings are nothing more than arrays of characters. Arrays are a simple grouping of like variables in a sequence, each with the same name and accessed via an index number. They behave similarly to arrays in most other languages (or lists in Python). C arrays may have one, two, or more dimensions. Here are a few example declarations:

|  |  |
| --- | --- |
| `float results[10];` | An array of 10 floats |
| `long int x[20];` | An array of 20 longs, or 80 bytes |
| `char y[10][15];` | A two-dimension array, 10 by 15 chars each, 150 bytes total |

Note the use of square brackets and the use of multiple sets of square brackets for higher dimension arrays. Also, C arrays are counted from index 0 rather than 1.[^1] For example, the first item of `results[]` is `results[0]`. The last item is `results[9]`. There is no such item here as `results[10]`. That would constitute an illegal access. You can pre-initialize arrays by listing values within braces, each separated by a comma:

```c
double a[5] = {1.0, 2.0, 4.7, -177.0, 6.3e4};
```

If you leave the index out, you get as many elements as you initialize:

```c
short int b[] = {1, 5, 6, 7};	/* four elements */
```

If you declare more than you initialize, the remainder are set to zero if the array is global or static (but not if auto).

```c
short int c[10] = {1, 3, 20};	/* remaining 7 are set to 0 */
```

If you are dealing with character strings you could enter the ASCII codes for the characters, but this would be tedious in most cases. C let’s you specify the character in single quotes and it will do the translation:

```c
char m[20] = {‘m’, ‘y’, ‘ ’, ‘d’, ‘o’, ‘g’, 0};
```

(The reason for the trailing 0 will be evident in a moment.) Even easier is to specify the string within double quotes:

```c
char n[20]={“Bill the cat”};
```

Consider the string `n[]` above. It contains 12 characters but was declared to hold 20. Why do this? Well, you may need to copy some other string into this variable at a future time. By declaring a larger value, the variable can hold a larger string later. At this point you might be wondering how the C library functions “know” to use just a portion of the allocated space at any given time (in this case, just the first 12 characters). This is possible through a simple rule: **All strings must be null terminated.** That is, the character after the final character in use must be null, numerically 0. In the case of the direct string initialization of `n[]`, the null is automatically added after the final character, *t*. In the case of the character-by-character initialization of `m[]`, we had to do it manually. The null is extremely important. Functions that manipulate or print strings look for the trailing null in order to determine when their work is done. Without a null termination, the functions will just churn through memory until they eventually hit a null, which may cause system violations and even application or operating system crashes. Note that

```c
char my_pet[] = {“fido”};
```

actually declares five characters, not four (four letters plus the terminating null). As C counts from index 0, this declaration is equivalent to:

```c
my_pet[0]= ‘f’;
my_pet[1]= ‘i’;
my_pet[2]= ‘d’;
my_pet[3]= ‘o’;
my_pet[4]=  0;
```

The trailing null may also be written as `‘\0’`. It is important to note that without the backslash, this has an entirely different meaning! `‘\0’` means null, but `‘0’`means the numeral 0.

## 6.2 String Manipulation

A confusing aspect of C strings for beginners (especially those coming from BASIC or even Python) is how to manipulate them. That is, how do you copy one string to another, compare strings, extract a substring, and so forth? As strings are really arrays, you can’t assign one to the other as in `a[] = b[];` Instead, we rely on a series of string functions found in the string library. To use these functions, you need to link your code with the string library and use `#include <string.h>` at the start of your code. To copy one string to another, use `strcpy()`. The template is:

```c
strcpy( destination, source );
```

So, if you wanted to copy the contents of `my_pet[]` into `n[]`, you could write:

```c
strcpy( &n[0], &my_pet[0] );
```

If you’re awake at this point, you might ask “What’s with the ampersand?” Good question! What the string copy function needs are the starting addresses of the two arrays. In essence, all it does is copy a character at a time from the source to the destination. When it hits the trailing null it’s done. We’ve already seen the “address of” (`&`) operator earlier when we looked at `scanf()`. So, all we’re saying here is “For the source, start at the address of the first character of `my_pet[]`, and for the destination, start at the first character of `n[]`.” This can be a little cumbersome, so C offers a shortcut. You can think of `&` and `[]` as sort of canceling each other out. We’d normally write:

```c
strcpy( n, my_pet );
```

Note that it is perfectly acceptable to use an index other than zero if you need to copy over just a chunk of the string. You could start copying from index 2 if you’d like, and just get “do” instead of “fido”:

```c
strcpy( n, &my_pet[2] );
```

This can also be shortcut by using:

```c
strcpy( n, my_pet+2 );
```

that is, don’t start at the address of the first element of `my_pet[]`, start 2 characters later. We’ll look at this sort of manipulation much closer when we examine addresses and pointers.

What happens if the source string has more characters than the destination string was allocated to? For example, what if you did this?

```c
strcpy( my_pet, n );
```

This results in a memory overwrite that can accidentally destroy other variables or functions. Very bad! Your program may crash, and in some cases, your operating system my crash. To protect against this, you can use `strncpy()`. This places a limit on the number of characters copied by adding a third argument. As the destination only has space for 5 characters, you’d use:

```c
strncpy( my_pet, n, 5 );
```

This function will stop at 5 characters. Unfortunately, it won’t automatically null terminate the string if the limit is reached. To be safe, you’d need to add the following line:

```c
my_pet[4] = 0; /* force null termination */
```

Remember, as C counts from 0, index 4 is the fifth (and final) element. There are many functions available to manipulate strings as well as individual characters. Here is a short list:

|  |  |
| --- | --- |
| `strcmp()` | Compares two strings (alphabetically) |
| `strcmpi()` | As above, but case insensitive |
| `strncmp()` | Compares two strings with max length |
| `strncat()` | Concatenate two strings with max length |
| `strlen()` | Find length of string (count of chars before null) |

*Figure 6.1, string functions*

The following work on single characters. Again this is just a sampling to give you an idea of what’s out there. Use `#include <ctype.h>`

|  |  |
| --- | --- |
| `isupper()` | Determines if character is upper case |
| `isalpha()` | Determines if character is alphabetic (not numeral, punctuation, etc.) |
| `tolower()` | Turns character into lower case version |

*Figure 6.2, character functions*

If you don’t have library documentation, it can be very instructive to simply open various header files and look at the function prototypes to see what’s available. Whatever you do though, **don’t edit these files!**

Finally, if you need to convert numeric strings into integer or floating point values, use the functions `atoi()`, `atol()` and `atof()`. (ASCII to int or long int in stdlib.h, ASCII to float in math.h).

## 6.3 Exercises

1. Write the code to declare an array of 12 single precision real numbers.

2. Write the code to declare an array of 15 eight bit signed integers.

3. Assume that an array of 100 double precision real numbers has been declared and is named `points`. Write the code to print out the first item of `points`. Also, write the code to set the last item of `points` to 0.0.

4. Declare a string called `mammal` and initialize it to the word *woodchuck*.

5. Do you see any potential problems with this snippet of initialization code? If so, explain the issues and how they might be corrected.

   ```c
   char bird;

   bird[0]=’s’
   bird[1]=’w’
   bird[2]=’a’
   bird[3]=’l’
   bird[4]=’l’
   bird[5]=’o’
   bird[6]=’w’
   ```

[^1]: The reason for this will be apparent when we cover addresses and pointers.
