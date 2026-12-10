```c
#include <stdio.h>

int my_strcmp(const char *a, const char *b) {
    // Move forward while the characters match and the words haven't ended.
    while (*a != '\0' && *a == *b) {
        a++;
        b++;
    }
    // The first difference decides. If a word ended, its '\0' is the smaller character.
    return (unsigned char)*a - (unsigned char)*b;
}

int main(void) {
    char first[101], second[101];
    scanf("%100s %100s", first, second);

    int result = my_strcmp(first, second);
    if (result < 0) {
        printf("-1\n");
    } else if (result > 0) {
        printf("1\n");
    } else {
        printf("0\n");
    }
    return 0;
}
```
