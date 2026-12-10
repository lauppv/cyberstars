```c
#include <stdio.h>

#define MAX_N 500
#define MAX_LUNG 10

int n;
char inceput[MAX_LUNG + 1], sfarsit[MAX_LUNG + 1];
// cuvinte[0], ..., cuvinte[n - 1] sunt cuvintele pe care poate ajunge un pas.
char cuvinte[MAX_N][MAX_LUNG + 1];

#line 1 "main.c"
{{code: lungime_scara}}

int main(void) {
    scanf("%s %s", inceput, sfarsit);
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%s", cuvinte[i]);
    }
    printf("%d\n", lungime_scara());
    return 0;
}
```
