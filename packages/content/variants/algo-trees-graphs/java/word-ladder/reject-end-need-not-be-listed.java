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

    // words lists the words a step can land on.
    static int ladderLength(String begin, String end, String[] words) {
        boolean[] seen = new boolean[words.length];
        ArrayDeque<String> queue = new ArrayDeque<>();
        ArrayDeque<Integer> sizes = new ArrayDeque<>();
        queue.add(begin);
        sizes.add(1);
        while (!queue.isEmpty()) {
            String word = queue.remove();
            int size = sizes.remove();
            // steps straight onto end, even when end isn't in the list
            if (oneLetterApart(word, end)) {
                return size + 1;
            }
            for (int i = 0; i < words.length; i++) {
                if (!seen[i] && oneLetterApart(word, words[i])) {
                    seen[i] = true;
                    queue.add(words[i]);
                    sizes.add(size + 1);
                }
            }
        }
        return -1;
    }
}
