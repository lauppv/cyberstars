import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int[] sorted = a.clone();
        Arrays.sort(sorted);
        for (int i = 0; i < n - 1; i++) {
            int m = i;
            for (int j = i; j < n; j++) {
                if (a[j] == sorted[i]) {
                    m = j;
                    break;
                }
            }
            int t = a[i];
            a[i] = a[m];
            a[m] = t;
            StringJoiner line = new StringJoiner(" ");
            for (int k = 0; k < n; k++) line.add(String.valueOf(a[k]));
            System.out.println(line);
        }
    }
}
