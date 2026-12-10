```c
#include <stdio.h>

#define MAX_N 500
#define MAX_LUNG 20

int n;
// cuvinte[0], ..., cuvinte[n - 1] e lista, sortata dupa regula extraterestra.
char cuvinte[MAX_N][MAX_LUNG + 1];

#line 1 "main.c"
{{code: ordinea_literelor}}

int main(void) {
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%s", cuvinte[i]);
    }
    char ordine[27];
    int marime = ordinea_literelor(ordine);
    if (marime == 0) {
        printf("-1\n");
        return 0;
    }
    ordine[marime] = '\0';
    printf("%s\n", ordine);
    return 0;
}
```
