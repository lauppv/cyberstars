class Solution {
    // words lists the words a step can land on.
    static int ladderLength(String begin, String end, String[] words) {
        HashSet<String> unused = new HashSet<>(Arrays.asList(words));
        HashMap<String, Integer> size = new HashMap<>();
        ArrayDeque<String> queue = new ArrayDeque<>();
        unused.remove(begin);
        size.put(begin, 1);
        queue.add(begin);
        while (!queue.isEmpty()) {
            String word = queue.remove();
            if (word.equals(end)) {
                return size.get(word);
            }
            int current = size.get(word);
            char[] letters = word.toCharArray();
            for (int i = 0; i < letters.length; i++) {
                char saved = letters[i];
                for (char letter = 'a'; letter <= 'z'; letter++) {
                    letters[i] = letter;
                    String next = new String(letters);
                    if (unused.remove(next)) {
                        size.put(next, current + 1);
                        queue.add(next);
                    }
                }
                letters[i] = saved;
            }
        }
        return -1;
    }
}
