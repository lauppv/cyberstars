import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = Integer.parseInt(in.nextLine().trim());
        Map<String, Integer> total = new HashMap<>();
        Map<String, Integer> free = new HashMap<>();
        for (int i = 0; i < n; i++) {
            String[] p = in.nextLine().trim().split(" ");
            String id = p[1];
            if (p[0].equals("add")) {
                total.merge(id, 1, Integer::sum);
                free.merge(id, 1, Integer::sum);
            } else if (p[0].equals("borrow")) {
                if (!total.containsKey(id)) System.out.println("No such book");
                else if (free.get(id) == 0) System.out.println("Not available");
                else {
                    free.merge(id, -1, Integer::sum);
                    System.out.println("Borrowed " + id);
                }
            } else if (p[0].equals("return")) {
                if (!total.containsKey(id) || free.get(id).equals(total.get(id))) System.out.println("Not borrowed");
                else {
                    free.merge(id, 1, Integer::sum);
                    System.out.println("Returned " + id);
                }
            } else {
                if (!total.containsKey(id)) System.out.println("No such book");
                else System.out.println(id + ": " + free.get(id) + " of " + total.get(id) + " available");
            }
        }
    }
}
