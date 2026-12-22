# Răspunsuri la o parte din probleme {#answers-to-selected-problems}

## Capitolul 3 {#chapter-3}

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

## Capitolul 4 {#chapter-4}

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

## Capitolul 7 {#chapter-7}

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

## Capitolul 8 {#chapter-8}

1\.

```c
float *fptr;
```

3\. `c` este un caracter fără semn, o variabilă pe opt biți (un byte). `p` este un pointer către un caracter fără semn, adică conține adresa unei variabile care e un caracter fără semn (cum e `c`). `p` ar putea avea doi, patru sau opt bytes, în funcție de sistemul de operare.

5\. `&` este operatorul „adresa lui”. Returnează adresa variabilei asociate. `*` este operatorul de dereferențiere. Returnează valoarea aflată la adresa de memorie la care se referă variabila asociată.

7\. Aici `b` se înmulțește cu valoarea la care se referă `c` (adică `c` este un pointer). Poate fi mai clar să arăți explicit dereferențierea pointerului:

```c
a = b * (*c);
```

## Capitolul 10 {#chapter-10}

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

## Capitolul 12 {#chapter-12}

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
