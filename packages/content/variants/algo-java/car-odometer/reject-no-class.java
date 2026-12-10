import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = Integer.parseInt(in.nextLine().trim());
        int total = 0, trip = 0;
        for (int i = 0; i < n; i++) {
            String[] p = in.nextLine().trim().split(" ");
            if (p[0].equals("drive")) {
                int k = Integer.parseInt(p[1]);
                total = (total + k) % 1000000;
                trip += k;
            } else if (p[0].equals("reset")) {
                trip = 0;
            } else {
                System.out.printf("%06d %d%n", total, trip);
            }
        }
    }
}
