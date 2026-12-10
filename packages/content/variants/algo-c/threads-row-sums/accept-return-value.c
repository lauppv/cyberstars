#include <pthread.h>
#include <stdint.h>
#include <stdio.h>

static int R, C;
static int grid[10][1000];

void *sum_row(void *arg) {
    intptr_t row = (intptr_t)arg;
    intptr_t s = 0;
    for (int j = 0; j < C; j++) s += grid[row][j];
    return (void *)s;
}

int main(void) {
    scanf("%d %d", &R, &C);
    for (int i = 0; i < R; i++)
        for (int j = 0; j < C; j++) scanf("%d", &grid[i][j]);
    pthread_t t[10];
    for (intptr_t i = 0; i < R; i++) pthread_create(&t[i], NULL, sum_row, (void *)i);
    for (int i = 0; i < R; i++) {
        void *result;
        pthread_join(t[i], &result);
        printf("%ld\n", (long)(intptr_t)result);
    }
    return 0;
}
