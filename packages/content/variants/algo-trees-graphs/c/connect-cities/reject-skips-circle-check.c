#include <stdlib.h>

int costs[2000];

int smaller(const void *a, const void *b) {
    return *(const int *)a - *(const int *)b;
}

int connect_cities(void) {
    int size = 0;
    for (int u = 0; u < n; u++) {
        for (int i = 0; i < count[u]; i++) {
            if (u < adj[u][i]) {
                costs[size++] = weight[u][i];
            }
        }
    }
    if (size < n - 1) {
        return -1;
    }
    qsort(costs, size, sizeof costs[0], smaller);
    int total = 0;
    for (int i = 0; i < n - 1; i++) {
        total += costs[i];
    }
    return total;
}
