```c
int find_judge(void) {
    int trusted_by[MAX_N] = {0};
    for (int u = 0; u < n; u++) {
        for (int i = 0; i < count[u]; i++) {
            trusted_by[adj[u][i]]++;
        }
    }
    for (int v = 0; v < n; v++) {
        if (count[v] == 0 && trusted_by[v] == n - 1) {
            return v;
        }
    }
    return -1;
}
```
