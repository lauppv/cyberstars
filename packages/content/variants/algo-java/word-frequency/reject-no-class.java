import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int k = in.nextInt();
        in.nextLine();
        Map<String, Integer> counts = new TreeMap<>();
        for (int i = 0; i < n; i++) {
            for (String w : in.nextLine().trim().toLowerCase().split(" +")) {
                if (!w.isEmpty()) counts.merge(w, 1, Integer::sum);
            }
        }
        List<String> words = new ArrayList<>(counts.keySet());
        words.sort((a, b) -> counts.get(b) - counts.get(a));
        for (int i = 0; i < k && i < words.size(); i++) {
            System.out.println(words.get(i) + " " + counts.get(words.get(i)));
        }
    }
}
