class Solution {
    static boolean oneLetterApart(String a, String b) {
        int diff = 0;
        for (int i = 0; i < a.length(); i++) {
            if (a.charAt(i) != b.charAt(i)) {
                diff++;
            }
        }
        return diff == 1;
    }

    static int climb(String word, int size, String end, String[] words, boolean[] seen) {
        if (word.equals(end)) {
            return size;
        }
        for (int i = 0; i < words.length; i++) {
            if (!seen[i] && oneLetterApart(word, words[i])) {
                seen[i] = true;
                int found = climb(words[i], size + 1, end, words, seen);
                if (found > 0) {
                    return found;
                }
            }
        }
        return -1;
    }

    // words lists the words a step can land on.
    static int ladderLength(String begin, String end, String[] words) {
        return climb(begin, 1, end, words, new boolean[words.length]);
    }
}
