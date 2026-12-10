#include <stdbool.h>

int connect_cities(void) {
    int dist[MAX_N];
    int road[MAX_N] = {0};
    bool done[MAX_N] = {false};
    for (int v = 0; v < n; v++) {
        dist[v] = -1;
    }
    dist[0] = 0;
    for (int step = 0; step < n; step++) {
        int u = -1;
        for (int v = 0; v < n; v++) {
            if (!done[v] && dist[v] != -1 && (u == -1 || dist[v] < dist[u])) {
                u = v;
            }
        }
        if (u == -1) {
            return -1;
        }
        done[u] = true;
        for (int i = 0; i < count[u]; i++) {
            int v = adj[u][i];
            if (dist[v] == -1 || dist[u] + weight[u][i] < dist[v]) {
                dist[v] = dist[u] + weight[u][i];
                road[v] = weight[u][i];
            }
        }
    }
    int total = 0;
    for (int v = 0; v < n; v++) {
        total += road[v];
    }
    return total;
}
