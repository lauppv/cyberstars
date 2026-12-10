```c
int cele_mai_putine_zboruri(int s, int t) {
    int zboruri[MAX_N];
    int coada[MAX_N];
    int inceput = 0;
    int sfarsit = 0;
    for (int v = 0; v < n; v++) {
        zboruri[v] = -1;
    }
    zboruri[s] = 0;
    coada[sfarsit++] = s;
    while (inceput < sfarsit) {
        int u = coada[inceput++];
        for (int i = 0; i < numar[u]; i++) {
            int v = vecini[u][i];
            if (zboruri[v] == -1) {
                zboruri[v] = zboruri[u] + 1;
                coada[sfarsit++] = v;
            }
        }
    }
    return zboruri[t];
}
```
