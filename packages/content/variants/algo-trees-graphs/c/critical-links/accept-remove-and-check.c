#include <stdbool.h>

// can u reach v without the link u v
bool still_linked(int u, int v) {
    bool seen[MAX_N] = {false};
    int queue[MAX_N];
    int head = 0;
    int tail = 0;
    seen[u] = true;
    queue[tail++] = u;
    while (head < tail) {
        int a = queue[head++];
        for (int i = 0; i < count[a]; i++) {
            int b = adj[a][i];
            if (a == u && b == v) {
                continue;
            }
            if (b == v) {
                return true;
            }
            if (!seen[b]) {
                seen[b] = true;
                queue[tail++] = b;
            }
        }
    }
    return false;
}

int critical_links(int links[][2]) {
    int size = 0;
    for (int u = 0; u < n; u++) {
        for (int i = 0; i < count[u]; i++) {
            int v = adj[u][i];
            if (u < v && !still_linked(u, v)) {
                links[size][0] = u;
                links[size][1] = v;
                size++;
            }
        }
    }
    return size;
}
