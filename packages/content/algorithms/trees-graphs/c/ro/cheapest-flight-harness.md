```c
#include <stdio.h>

#define MAX_N 500

int n, m;
// Zborurile din u merg la vecini[u][i] si costa preturi[u][i], pentru i de la 0 la numar[u] - 1.
int vecini[MAX_N][MAX_N];
int preturi[MAX_N][MAX_N];
int numar[MAX_N];

#line 1 "main.c"
{{code: cel_mai_ieftin_zbor}}

int main(void) {
    scanf("%d %d", &n, &m);
    for (int i = 0; i < m; i++) {
        int u, v, pret;
        scanf("%d %d %d", &u, &v, &pret);
        vecini[u][numar[u]] = v;
        preturi[u][numar[u]] = pret;
        numar[u]++;
    }
    int s, t, k;
    scanf("%d %d %d", &s, &t, &k);
    printf("%d\n", cel_mai_ieftin_zbor(s, t, k));
    return 0;
}
```
