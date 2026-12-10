class Solution {
    // words is the list, sorted the alien way.
    static String alienOrder(String[] words) {
        boolean[] present = new boolean[26];
        int letters = 0;
        for (String word : words) {
            for (char letter : word.toCharArray()) {
                if (!present[letter - 'a']) {
                    present[letter - 'a'] = true;
                    letters++;
                }
            }
        }
        boolean[][] before = new boolean[26][26];
        int[] waiting = new int[26];
        for (int i = 0; i < words.length - 1; i++) {
            String upper = words[i];
            String lower = words[i + 1];
            int k = 0;
            while (k < upper.length() && k < lower.length() && upper.charAt(k) == lower.charAt(k)) {
                k++;
            }
            // no difference found, so nothing to learn
            if (k == upper.length() || k == lower.length()) {
                continue;
            }
            int x = upper.charAt(k) - 'a';
            int y = lower.charAt(k) - 'a';
            if (!before[x][y]) {
                before[x][y] = true;
                waiting[y]++;
            }
        }
        StringBuilder order = new StringBuilder();
        boolean[] done = new boolean[26];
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
            order.append((char) ('a' + pick));
            for (int y = 0; y < 26; y++) {
                if (before[pick][y]) {
                    waiting[y]--;
                }
            }
        }
        if (order.length() < letters) {
            return "";
        }
        return order.toString();
    }
}
