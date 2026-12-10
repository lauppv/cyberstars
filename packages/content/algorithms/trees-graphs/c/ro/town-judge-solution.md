```c
int gaseste_judecator(void) {
    int incredere_primita[MAX_N] = {0};
    for (int u = 0; u < n; u++) {
        for (int i = 0; i < numar[u]; i++) {
            incredere_primita[vecini[u][i]]++;
        }
    }
    for (int v = 0; v < n; v++) {
        if (numar[v] == 0 && incredere_primita[v] == n - 1) {
            return v;
        }
    }
    return -1;
}
```
