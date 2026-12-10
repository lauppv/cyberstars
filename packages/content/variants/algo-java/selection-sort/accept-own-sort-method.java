import java.util.*;

public class Main {
    static void sort(int[] a) {
        for (int i = 0; i < a.length - 1; i++) {
            int smallest = i;
            for (int j = i + 1; j < a.length; j++) {
                if (a[j] < a[smallest]) smallest = j;
            }
            int t = a[i];
            a[i] = a[smallest];
            a[smallest] = t;
            StringJoiner line = new StringJoiner(" ");
            for (int v : a) line.add(String.valueOf(v));
            System.out.println(line);
        }
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        int[] values = new int[n];
        for (int i = 0; i < n; i++) values[i] = in.nextInt();
        sort(values);
    }
}
