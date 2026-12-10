import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int k = Integer.parseInt(in.nextLine().trim());
        int n = Integer.parseInt(in.nextLine().trim());
        int[] a = new int[k];
        int start = 0, count = 0;
        for (int i = 0; i < n; i++) {
            String[] w = in.nextLine().trim().split(" ");
            if (w[0].equals("write")) {
                if (count == k) {
                    start = (start + 1) % k;
                    count--;
                }
                a[(start + count) % k] = Integer.parseInt(w[1]);
                count++;
            } else if (w[0].equals("read")) {
                if (count == 0) System.out.println("Empty");
                else {
                    System.out.println(a[start]);
                    start = (start + 1) % k;
                    count--;
                }
            } else {
                if (count == 0) System.out.println("Empty");
                else {
                    StringBuilder sb = new StringBuilder();
                    for (int j = 0; j < count; j++) sb.append(j > 0 ? " " : "").append(a[(start + j) % k]);
                    System.out.println(sb);
                }
            }
        }
    }
}
