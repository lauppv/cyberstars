```c
bool se_pot_imparti(void) {
    int echipa[MAX_N];
    int coada[MAX_N];
    for (int v = 0; v < n; v++) {
        echipa[v] = -1;
    }
    for (int start = 0; start < n; start++) {
        if (echipa[start] != -1) {
            continue;
        }
        int inceput = 0;
        int sfarsit = 0;
        echipa[start] = 0;
        coada[sfarsit++] = start;
        while (inceput < sfarsit) {
            int u = coada[inceput++];
            for (int i = 0; i < numar[u]; i++) {
                int v = vecini[u][i];
                if (echipa[v] == -1) {
                    echipa[v] = 1 - echipa[u];
                    coada[sfarsit++] = v;
                } else if (echipa[v] == echipa[u]) {
                    return false;
                }
            }
        }
    }
    return true;
}
```
