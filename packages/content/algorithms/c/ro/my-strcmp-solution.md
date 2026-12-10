```c
#include <stdio.h>

int strcmp_propriu(const char *a, const char *b) {
    // Mergem inainte cat timp caracterele se potrivesc si cuvintele nu s-au terminat.
    while (*a != '\0' && *a == *b) {
        a++;
        b++;
    }
    // Prima diferenta decide. Daca un cuvant s-a terminat, '\0' al lui este caracterul mai mic.
    return (unsigned char)*a - (unsigned char)*b;
}

int main(void) {
    char primul[101], al_doilea[101];
    scanf("%100s %100s", primul, al_doilea);

    int rezultat = strcmp_propriu(primul, al_doilea);
    if (rezultat < 0) {
        printf("-1\n");
    } else if (rezultat > 0) {
        printf("1\n");
    } else {
        printf("0\n");
    }
    return 0;
}
```
