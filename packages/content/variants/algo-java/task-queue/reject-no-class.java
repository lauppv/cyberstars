import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = Integer.parseInt(in.nextLine().trim());
        PriorityQueue<Object[]> q = new PriorityQueue<>((a, b) -> (int) b[1] != (int) a[1] ? (int) b[1] - (int) a[1] : (int) a[2] - (int) b[2]);
        int order = 0;
        for (int i = 0; i < n; i++) {
            String[] w = in.nextLine().trim().split(" ");
            if (w[0].equals("add")) q.add(new Object[] {w[1], Integer.parseInt(w[2]), order++});
            else if (w[0].equals("next")) System.out.println(q.isEmpty() ? "Empty" : (String) q.poll()[0]);
            else System.out.println(q.size());
        }
    }
}
