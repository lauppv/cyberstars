import java.io.*;
import java.util.*;

public class Main {
    static <T extends Comparable<T>> int binarySearch(T[] items, T target) {
        int i = Arrays.binarySearch(items, target);
        if (i >= 0 && items[i].compareTo(target) == 0) return i;
        return -1;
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
