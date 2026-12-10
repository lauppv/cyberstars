class Solution {
    // words is the list, sorted the alien way.
    static String alienOrder(String[] words) {
        TreeSet<Character> left = new TreeSet<>();
        for (String word : words) {
            for (char letter : word.toCharArray()) {
                left.add(letter);
            }
        }
        // before[x][y] is true when letter x comes before letter y
        boolean[][] before = new boolean[26][26];
        for (int i = 0; i < words.length - 1; i++) {
            String upper = words[i];
            String lower = words[i + 1];
            int shorter = Math.min(upper.length(), lower.length());
            int k = 0;
            while (k < shorter && upper.charAt(k) == lower.charAt(k)) {
                k++;
            }
            if (k < shorter) {
                before[upper.charAt(k) - 'a'][lower.charAt(k) - 'a'] = true;
            } else if (upper.length() > lower.length()) {
                return "";
            }
        }
        StringBuilder order = new StringBuilder();
        while (!left.isEmpty()) {
            // a letter is free when no letter left has to come before it
            Character free = null;
            for (char y : left) {
                boolean blocked = false;
                for (char x : left) {
                    if (before[x - 'a'][y - 'a']) {
                        blocked = true;
                    }
                }
                if (!blocked) {
                    free = y;
                    break;
                }
            }
            if (free == null) {
                return "";
            }
            order.append(free);
            left.remove(free);
        }
        return order.toString();
    }
}
