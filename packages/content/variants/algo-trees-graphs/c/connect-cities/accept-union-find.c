#include <stdlib.h>

int roads[2000][3];
int parent[MAX_N];

int by_cost(const void *a, const void *b) {
    return ((const int *)a)[0] - ((const int *)b)[0];
}

int find(int v) {
    while (parent[v] != v) {
        parent[v] = parent[parent[v]];
        v = parent[v];
    }
    return v;
}

int connect_cities(void) {
    int size = 0;
    for (int u = 0; u < n; u++) {
        for (int i = 0; i < count[u]; i++) {
            if (u < adj[u][i]) {
                roads[size][0] = weight[u][i];
                roads[size][1] = u;
                roads[size][2] = adj[u][i];
                size++;
            }
        }
    }
    qsort(roads, size, sizeof roads[0], by_cost);
    for (int v = 0; v < n; v++) {
        parent[v] = v;
    }
    int total = 0;
    int built = 0;
    for (int i = 0; i < size; i++) {
        int a = find(roads[i][1]);
        int b = find(roads[i][2]);
        if (a != b) {
            parent[a] = b;
            total += roads[i][0];
            built++;
        }
    }
    if (built < n - 1) {
        return -1;
    }
    return total;
}
