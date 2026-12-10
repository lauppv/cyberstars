#include <stdio.h>
#include <stdlib.h>

int main(void) {
    int rows, cols;
    scanf("%d %d", &rows, &cols);
    int *cells = malloc(sizeof(int) * rows * cols);
    for (int k = 0; k < rows * cols; k++) scanf("%d", &cells[k]);
    for (int j = 0; j < cols; j++) {
        for (int i = rows - 1; i >= 0; i--) printf("%d%c", cells[i * cols + j], i ? ' ' : '\n');
    }
    free(cells);
    return 0;
}
