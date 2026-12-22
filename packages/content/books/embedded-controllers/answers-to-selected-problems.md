# Answers to Selected Problems

## Chapter 3

1\.

```c
/* Ralph Johnson, June 31, 2112 */
// Ralph Johnson, June 31, 2112
```

3\.

```c
#include <stdio.h>

int main(void)
{
   printf("Ralph Johnson");
}
```

## Chapter 4

1\.

```c
printf("The result is %f volts", output_voltage);
```

3\.

```c
int x;

x = sizeof(POWER_SUPPLY);
```

5\.

```c
Y = Y|0x01;
```

7\.

```c
W = ~W;
```

9\. a) 0xf1, b) 0x10, c) 0x0f, d) 0x11

## Chapter 7

1\.

```c
if(X<0)
   printf("negative value");
```

3\.

```c
// This assumes the variables are integers
if(X>Y)
   printf("%d",X);
else
   printf("%d",Y);
```

5\.

```c
for(i=0;i<6;i++)
   printf("Error!");
```

7\.

```c
for(R=100;R<=200;R+=5)
```

## Chapter 8

1\.

```c
float *fptr;
```

3\. `c` is an unsigned character, an eight bit (one byte) variable. `p` is a pointer to an unsigned character meaning that it contains the address of a variable which is an unsigned character (such as `c`). `p` could be two, four or eight bytes in size, depending on the operating system.

5\. `&` is the “address of” operator. It returns the address of the associated variable. `*` is the dereferencing operator. It returns the value which is at the memory address referenced by the associated variable.

7\. This multiplies `b` by the value referenced by `c` (i.e., `c` is a pointer). It may be more clear to show the pointer dereference explicitly:

```c
a = b * (*c);
```

## Chapter 10

1\.

```c
// structure definition
struct Quest {
   float X;
   long Y;
   unsigned char Z;
};

// declaration of an instance
struct Quest Grail;
```

## Chapter 12

1\.

```c
char *x;
x = malloc(1000);
```

3\.

```c
free(x);
free(f);
```
