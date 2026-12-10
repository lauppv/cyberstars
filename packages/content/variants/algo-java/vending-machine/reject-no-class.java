import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        Map<String, int[]> products = new HashMap<>();
        int p = Integer.parseInt(in.nextLine().trim());
        for (int i = 0; i < p; i++) {
            String[] w = in.nextLine().trim().split(" ");
            products.put(w[0], new int[] {Integer.parseInt(w[1]), Integer.parseInt(w[2])});
        }
        int credit = 0;
        int n = Integer.parseInt(in.nextLine().trim());
        for (int i = 0; i < n; i++) {
            String[] w = in.nextLine().trim().split(" ");
            if (w[0].equals("insert")) {
                credit += Integer.parseInt(w[1]);
            } else if (w[0].equals("refund")) {
                System.out.println("Refund " + credit);
                credit = 0;
            } else {
                int[] pr = products.get(w[1]);
                if (pr == null) System.out.println("Unknown product");
                else if (pr[1] == 0) System.out.println("Sold out");
                else if (credit < pr[0]) System.out.println("Insert " + (pr[0] - credit) + " more");
                else {
                    credit -= pr[0];
                    pr[1]--;
                    System.out.println("Dispensed " + w[1]);
                }
            }
        }
    }
}
