```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int r, c;
    scanf("%d %d", &r, &c);

    // Un array de r pointeri la randuri, apoi cate un array de c intregi pentru fiecare rand.
    int **m = malloc(r * sizeof(int *));
    for (int i = 0; i < r; i++) {
        m[i] = malloc(c * sizeof(int));
        for (int j = 0; j < c; j++) {
            scanf("%d", &m[i][j]);
        }
    }

    // Randul j al matricei rotite este coloana j din m, citita de jos in sus.
    for (int j = 0; j < c; j++) {
        for (int i = r - 1; i >= 0; i--) {
            printf("%d", m[i][j]);
            if (i > 0) {
                printf(" ");
            }
        }
        printf("\n");
    }

    // Eliberam intai fiecare rand, apoi array-ul de pointeri.
    for (int i = 0; i < r; i++) {
        free(m[i]);
    }
    free(m);
    return 0;
}
```
