```c
#include <stdio.h>

int main(void) {
    static int a[20000];
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &a[i]);
    }

    // Prima valoare se pastreaza mereu. scriere = locul unde merge urmatoarea valoare noua.
    int scriere = 1;
    for (int citire = 1; citire < n; citire++) {
        // O valoare diferita de ultima pastrata este noua: o mutam in fata.
        if (a[citire] != a[scriere - 1]) {
            a[scriere] = a[citire];
            scriere++;
        }
    }

    printf("%d\n", scriere);
    for (int i = 0; i < scriere; i++) {
        if (i > 0) {
            printf(" ");
        }
        printf("%d", a[i]);
    }
    printf("\n");
    return 0;
}
```
