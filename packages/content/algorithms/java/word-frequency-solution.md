```java
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Scanner;

class WordCounter {
    private final Map<String, Integer> counts = new HashMap<>();

    void addLine(String line) {
        // trim() removes the spaces at the ends, and " +" splits on one or more spaces.
        String text = line.trim();
        if (text.isEmpty()) {
            return;
        }
        for (String word : text.split(" +")) {
            String lower = word.toLowerCase();
            counts.put(lower, counts.getOrDefault(lower, 0) + 1);
        }
    }

    List<String> top(int k) {
        List<String> words = new ArrayList<>(counts.keySet());
        // More frequent first; equal counts in alphabetical order.
        words.sort((a, b) -> {
            int byCount = Integer.compare(counts.get(b), counts.get(a));
            if (byCount != 0) {
                return byCount;
            }
            return a.compareTo(b);
        });
        List<String> result = new ArrayList<>();
        for (int i = 0; i < k && i < words.size(); i++) {
            String word = words.get(i);
            result.add(word + " " + counts.get(word));
        }
        return result;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        String[] first = sc.nextLine().trim().split(" ");
        int n = Integer.parseInt(first[0]);
        int k = Integer.parseInt(first[1]);

        WordCounter counter = new WordCounter();
        for (int i = 0; i < n; i++) {
            counter.addLine(sc.nextLine());
        }

        for (String line : counter.top(k)) {
            System.out.println(line);
        }
    }
}
```
