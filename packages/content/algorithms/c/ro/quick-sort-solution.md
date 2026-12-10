```c
#include <stdio.h>

void interschimba(int *x, int *y) {
    int t = *x;
    *x = *y;
    *y = t;
}

// Pune pivotul (ultimul element) pe locul lui final si intoarce acel loc.
int partitioneaza(int a[], int st, int dr) {
    int pivot = a[dr];
    // a[st..i-1] tine elementele mai mici decat pivotul.
    int i = st;
    for (int j = st; j < dr; j++) {
        if (a[j] < pivot) {
            interschimba(&a[i], &a[j]);
            i++;
        }
    }
    interschimba(&a[i], &a[dr]);
    return i;
}

void quick_sort(int a[], int st, int dr) {
    // Cazul de baza: 0 sau 1 elemente sunt deja sortate.
    if (st >= dr) {
        return;
    }
    int p = partitioneaza(a, st, dr);
    quick_sort(a, st, p - 1);
    quick_sort(a, p + 1, dr);
}

int main(void) {
    static int a[5000];
    int n;
    scanf("%d", &n);
    for (int i = 0; i < n; i++) {
        scanf("%d", &a[i]);
    }

    quick_sort(a, 0, n - 1);

    for (int i = 0; i < n; i++) {
        if (i > 0) {
            printf(" ");
        }
        printf("%d", a[i]);
    }
    printf("\n");
    return 0;
}
```
