import java.util.*;

class WordCounter {
    private final TreeMap<String, Integer> counts = new TreeMap<>();

    void addLine(String line) {
        for (String w : line.toLowerCase().split("\\s+")) {
            if (!w.isEmpty()) counts.merge(w, 1, Integer::sum);
        }
    }

    List<String> top(int k) {
        List<Map.Entry<String, Integer>> entries = new ArrayList<>(counts.entrySet());
        // The TreeMap is already alphabetical, and a stable sort keeps that order for ties
        entries.sort((a, b) -> b.getValue() - a.getValue());
        List<String> out = new ArrayList<>();
        for (Map.Entry<String, Integer> e : entries.subList(0, Math.min(k, entries.size()))) {
            out.add(e.getKey() + " " + e.getValue());
        }
        return out;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int k = in.nextInt();
        in.nextLine();
        WordCounter wc = new WordCounter();
        for (int i = 0; i < n; i++) wc.addLine(in.nextLine());
        for (String s : wc.top(k)) System.out.println(s);
    }
}
