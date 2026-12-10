```c
#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int r, c;
    scanf("%d %d", &r, &c);

    // An array of r row pointers, then an array of c integers for each row.
    int **m = malloc(r * sizeof(int *));
    for (int i = 0; i < r; i++) {
        m[i] = malloc(c * sizeof(int));
        for (int j = 0; j < c; j++) {
            scanf("%d", &m[i][j]);
        }
    }

    // Row j of the rotated matrix is column j of m, read from the bottom up.
    for (int j = 0; j < c; j++) {
        for (int i = r - 1; i >= 0; i--) {
            printf("%d", m[i][j]);
            if (i > 0) {
                printf(" ");
            }
        }
        printf("\n");
    }

    // Free each row first, then the array of row pointers.
    for (int i = 0; i < r; i++) {
        free(m[i]);
    }
    free(m);
    return 0;
}
```
