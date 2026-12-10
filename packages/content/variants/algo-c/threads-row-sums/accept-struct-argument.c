#include <pthread.h>
#include <stdio.h>

typedef struct {
    int *values;
    int count;
    long long total;
} Row;

static int cells[10][1000];

void *add_row(void *arg) {
    Row *row = arg;
    row->total = 0;
    for (int j = 0; j < row->count; j++) row->total += row->values[j];
    return NULL;
}

int main(void) {
    int r, c;
    scanf("%d %d", &r, &c);
    Row rows[10];
    pthread_t workers[10];
    for (int i = 0; i < r; i++) {
        for (int j = 0; j < c; j++) scanf("%d", &cells[i][j]);
        rows[i] = (Row){cells[i], c, 0};
    }
    for (int i = 0; i < r; i++) pthread_create(&workers[i], NULL, add_row, &rows[i]);
    for (int i = 0; i < r; i++) pthread_join(workers[i], NULL);
    for (int i = 0; i < r; i++) printf("%lld\n", rows[i].total);
    return 0;
}
