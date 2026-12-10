#include <stdio.h>
#include <string.h>

int main(void) {
    static char w[100001];
    scanf("%100000s", w);
    int ok = 1;
    for (char *l = w, *r = w + strlen(w) - 1; l < r; l++, r--) {
        if (*l != *r) {
            ok = 0;
            break;
        }
    }
    printf("%s\n", ok ? "true" : "false");
    return 0;
}
