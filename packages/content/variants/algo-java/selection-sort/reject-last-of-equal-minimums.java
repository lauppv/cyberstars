import java.util.*;

public class Main {
    static int firstSmallest(int[] a, int from) {
        int best = from;
        int j = from + 1;
        while (j < a.length) {
            if (a[j] <= a[best]) best = j;
            j++;
        }
        return best;
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int[] a = new int[n];
        for (int i = 0; i < n; i++) a[i] = in.nextInt();
        int i = 0;
        while (i < n - 1) {
            int m = firstSmallest(a, i);
            int t = a[i];
            a[i] = a[m];
            a[m] = t;
            StringJoiner line = new StringJoiner(" ");
            for (int k = 0; k < n; k++) line.add(String.valueOf(a[k]));
            System.out.println(line);
            i++;
        }
    }
}
