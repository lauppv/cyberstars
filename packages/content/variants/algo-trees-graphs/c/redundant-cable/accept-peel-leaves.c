#include <stdbool.h>

int adj[MAX_N][MAX_N];
int count[MAX_N];

int extra_cable(void) {
    int degree[MAX_N];
    bool removed[MAX_N] = {false};
    int leaves[MAX_N];
    int top = 0;
    for (int i = 0; i < m; i++) {
        int u = cables[i][0];
        int v = cables[i][1];
        adj[u][count[u]++] = v;
        adj[v][count[v]++] = u;
    }
    for (int v = 0; v < n; v++) {
        degree[v] = count[v];
        if (degree[v] == 1) {
            leaves[top++] = v;
        }
    }
    while (top > 0) {
        int u = leaves[--top];
        removed[u] = true;
        for (int i = 0; i < count[u]; i++) {
            int v = adj[u][i];
            if (!removed[v]) {
                degree[v]--;
                if (degree[v] == 1) {
                    leaves[top++] = v;
                }
            }
        }
    }
    // what is left is the circle
    for (int i = m - 1; i >= 0; i--) {
        if (!removed[cables[i][0]] && !removed[cables[i][1]]) {
            return i;
        }
    }
    return -1;
}
