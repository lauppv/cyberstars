#include <pthread.h>
#include <stdio.h>
#include <unistd.h>

int r, c;
int m[10][1000];
int sums[10];

void *row_sum(void *arg) {
    int row = *(int *)arg;
    for (int j = 0; j < c; j++) sums[row] += m[row][j];
    return NULL;
}

int main(void) {
    scanf("%d %d", &r, &c);
    for (int i = 0; i < r; i++)
        for (int j = 0; j < c; j++) scanf("%d", &m[i][j]);
    pthread_t threads[10];
    int ids[10];
    for (int i = 0; i < r; i++) {
        ids[i] = i;
        pthread_create(&threads[i], NULL, row_sum, &ids[i]);
    }
    sleep(1);
    for (int i = 0; i < r; i++) printf("%d\n", sums[i]);
    return 0;
}
