```c
#include <stdio.h>
#include <string.h>

int main(void) {
    static char word[100001];
    scanf("%100000s", word);

    // left points at the first character, right at the last one.
    char *left = word;
    char *right = word + strlen(word) - 1;

    // Walk both pointers toward the middle and compare their characters.
    while (left < right) {
        if (*left != *right) {
            printf("false\n");
            return 0;
        }
        left++;
        right--;
    }

    printf("true\n");
    return 0;
}
```
