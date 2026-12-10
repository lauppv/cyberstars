import java.io.*;
import java.util.*;

public class Main {
    static <T extends Comparable<? super T>> int binarySearch(T[] items, T target) {
        return search(items, target, 0, items.length - 1);
    }

    static <T extends Comparable<? super T>> int search(T[] items, T target, int lo, int hi) {
        if (lo > hi) return -1;
        int mid = (lo + hi) >>> 1;
        int c = target.compareTo(items[mid]);
        if (c == 0) return mid;
        return c < 0 ? search(items, target, lo, mid - 1) : search(items, target, mid + 1, hi);
    }

    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        String type = in.readLine().trim();
        int n = Integer.parseInt(in.readLine().trim());
        String[] values = in.readLine().trim().split(" ");
        int q = Integer.parseInt(in.readLine().trim());
        String[] queries = in.readLine().trim().split(" ");
        StringBuilder out = new StringBuilder();
        if (type.equals("int")) {
            Integer[] items = new Integer[n];
            for (int i = 0; i < n; i++) items[i] = Integer.parseInt(values[i]);
            for (int i = 0; i < q; i++) out.append(binarySearch(items, Integer.parseInt(queries[i]))).append("\n");
        } else {
            for (int i = 0; i < q; i++) out.append(binarySearch(values, queries[i])).append("\n");
        }
        System.out.print(out);
    }
}
