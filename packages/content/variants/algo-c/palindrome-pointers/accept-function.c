#include <stdio.h>

static char word[100001];

int is_palindrome(const char *s) {
    const char *end = s;
    while (*end) end++;
    end--;
    while (s < end) {
        if (*s++ != *end--) return 0;
    }
    return 1;
}

int main(void) {
    scanf("%100000s", word);
    puts(is_palindrome(word) ? "true" : "false");
    return 0;
}
