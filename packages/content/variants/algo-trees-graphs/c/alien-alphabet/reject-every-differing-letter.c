#include <stdbool.h>
#include <string.h>

int alien_order(char order[]) {
    bool present[26] = {false};
    int letters = 0;
    for (int i = 0; i < n; i++) {
        for (int k = 0; words[i][k] != '\0'; k++) {
            int x = words[i][k] - 'a';
            if (!present[x]) {
                present[x] = true;
                letters++;
            }
        }
    }
    bool before[26][26] = {{false}};
    int waiting[26] = {0};
    for (int i = 0; i < n - 1; i++) {
        const char *upper = words[i];
        const char *lower = words[i + 1];
        if (strlen(upper) > strlen(lower) && strncmp(upper, lower, strlen(lower)) == 0) {
            return 0;
        }
        // learns from every place the words differ, not only the first
        for (int k = 0; upper[k] != '\0' && lower[k] != '\0'; k++) {
            int x = upper[k] - 'a';
            int y = lower[k] - 'a';
            if (x != y && !before[x][y]) {
                before[x][y] = true;
                waiting[y]++;
            }
        }
    }
    bool done[26] = {false};
    int size = 0;
    while (true) {
        int pick = -1;
        for (int x = 0; x < 26; x++) {
            if (present[x] && !done[x] && waiting[x] == 0) {
                pick = x;
                break;
            }
        }
        if (pick == -1) {
            break;
        }
        done[pick] = true;
        order[size++] = 'a' + pick;
        for (int y = 0; y < 26; y++) {
            if (before[pick][y]) {
                waiting[y]--;
            }
        }
    }
    if (size < letters) {
        return 0;
    }
    return size;
}
