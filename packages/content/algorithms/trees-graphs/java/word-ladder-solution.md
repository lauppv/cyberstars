```java
import java.util.ArrayDeque;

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
        // size[i] is the number of words in the shortest ladder to words[i], 0 if not reached yet
        int[] size = new int[words.length];
        ArrayDeque<Integer> queue = new ArrayDeque<>();
        for (int i = 0; i < words.length; i++) {
            if (oneLetterApart(begin, words[i])) {
                size[i] = 2;
                queue.add(i);
            }
        }
        while (!queue.isEmpty()) {
            int u = queue.remove();
            if (words[u].equals(end)) {
                return size[u];
            }
            for (int i = 0; i < words.length; i++) {
                if (size[i] == 0 && oneLetterApart(words[u], words[i])) {
                    size[i] = size[u] + 1;
                    queue.add(i);
                }
            }
        }
        return -1;
    }
}
```
