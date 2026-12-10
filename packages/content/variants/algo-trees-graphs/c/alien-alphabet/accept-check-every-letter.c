#include <stdbool.h>

int alien_order(char order[]) {
    bool left[26] = {false};
    int letters = 0;
    for (int i = 0; i < n; i++) {
        for (int k = 0; words[i][k] != '\0'; k++) {
            if (!left[words[i][k] - 'a']) {
                left[words[i][k] - 'a'] = true;
                letters++;
            }
        }
    }
    // before[x][y] is true when letter x comes before letter y
    bool before[26][26] = {{false}};
    for (int i = 0; i < n - 1; i++) {
        const char *upper = words[i];
        const char *lower = words[i + 1];
        int k = 0;
        while (upper[k] != '\0' && upper[k] == lower[k]) {
            k++;
        }
        if (upper[k] != '\0' && lower[k] != '\0') {
            before[upper[k] - 'a'][lower[k] - 'a'] = true;
        } else if (upper[k] != '\0') {
            return 0;
        }
    }
    for (int size = 0; size < letters; size++) {
        // a letter is free when no letter left has to come before it
        int pick = -1;
        for (int y = 0; y < 26 && pick == -1; y++) {
            if (!left[y]) {
                continue;
            }
            bool blocked = false;
            for (int x = 0; x < 26; x++) {
                if (left[x] && before[x][y]) {
                    blocked = true;
                }
            }
            if (!blocked) {
                pick = y;
            }
        }
        if (pick == -1) {
            return 0;
        }
        order[size] = 'a' + pick;
        left[pick] = false;
    }
    return letters;
}
