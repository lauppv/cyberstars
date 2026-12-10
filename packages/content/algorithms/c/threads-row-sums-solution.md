```c
#include <stdio.h>
#include <pthread.h>

int r, c;
int m[10][1000];
int sums[10];

void *row_sum(void *arg) {
    int row = *(int *)arg;
    int total = 0;
    for (int j = 0; j < c; j++) {
        total += m[row][j];
    }
    // Only this thread writes sums[row], so no mutex is needed.
    sums[row] = total;
    return NULL;
}

int main(void) {
    scanf("%d %d", &r, &c);
    for (int i = 0; i < r; i++) {
        for (int j = 0; j < c; j++) {
            scanf("%d", &m[i][j]);
        }
    }

    // One thread per row. Each gets its own ids[i], which the loop doesn't change later.
    pthread_t threads[10];
    int ids[10];
    for (int i = 0; i < r; i++) {
        ids[i] = i;
        pthread_create(&threads[i], NULL, row_sum, &ids[i]);
    }
    for (int i = 0; i < r; i++) {
        pthread_join(threads[i], NULL);
    }

    for (int i = 0; i < r; i++) {
        printf("%d\n", sums[i]);
    }
    return 0;
}
```
