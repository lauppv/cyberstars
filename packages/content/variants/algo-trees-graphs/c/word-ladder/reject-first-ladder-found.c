#include <stdbool.h>
#include <string.h>

bool seen[MAX_N];

bool one_letter_apart(const char *a, const char *b) {
    int diff = 0;
    for (int i = 0; a[i] != '\0'; i++) {
        if (a[i] != b[i]) {
            diff++;
        }
    }
    return diff == 1;
}

int climb(const char *word, int size) {
    if (strcmp(word, end) == 0) {
        return size;
    }
    for (int i = 0; i < n; i++) {
        if (!seen[i] && one_letter_apart(word, words[i])) {
            seen[i] = true;
            int found = climb(words[i], size + 1);
            if (found > 0) {
                return found;
            }
        }
    }
    return -1;
}

int ladder_length(void) {
    return climb(begin, 1);
}
