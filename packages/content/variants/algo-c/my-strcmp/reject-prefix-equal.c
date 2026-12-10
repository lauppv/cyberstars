#include <stdio.h>

int my_strcmp(const char *a, const char *b) {
    while (*a && *b) {
        if (*a != *b) return *a - *b;
        a++;
        b++;
    }
    return 0;
}

int main(void) {
    char a[101], b[101];
    scanf("%100s %100s", a, b);
    int r = my_strcmp(a, b);
    printf("%d\n", r < 0 ? -1 : r > 0);
    return 0;
}
