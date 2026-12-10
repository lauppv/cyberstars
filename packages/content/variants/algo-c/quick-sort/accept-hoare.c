#include <stdio.h>

static int a[5000];

void sort(int lo, int hi) {
    if (lo >= hi) return;
    int pivot = a[lo + (hi - lo) / 2];
    int i = lo, j = hi;
    while (i <= j) {
        while (a[i] < pivot) i++;
        while (a[j] > pivot) j--;
        if (i <= j) {
            int t = a[i];
            a[i] = a[j];
            a[j] = t;
            i++;
            j--;
        }
    }
    sort(lo, j);
    sort(i, hi);
}

int main(void) {
    int n;
    scanf("%d", &n);
    for (int k = 0; k < n; k++) scanf("%d", &a[k]);
    sort(0, n - 1);
    for (int k = 0; k < n; k++) printf(k ? " %d" : "%d", a[k]);
    printf("\n");
    return 0;
}
