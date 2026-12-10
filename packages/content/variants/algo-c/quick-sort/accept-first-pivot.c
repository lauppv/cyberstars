#include <stdio.h>

void quick_sort(int *v, int n) {
    if (n < 2) return;
    int pivot = v[0], store = 0;
    for (int k = 1; k < n; k++) {
        if (v[k] <= pivot) {
            store++;
            int t = v[store];
            v[store] = v[k];
            v[k] = t;
        }
    }
    v[0] = v[store];
    v[store] = pivot;
    quick_sort(v, store);
    quick_sort(v + store + 1, n - store - 1);
}

int main(void) {
    static int v[5000];
    int n;
    scanf("%d", &n);
    for (int k = 0; k < n; k++) scanf("%d", &v[k]);
    quick_sort(v, n);
    for (int k = 0; k < n; k++) printf("%d%c", v[k], k + 1 < n ? ' ' : '\n');
    return 0;
}
