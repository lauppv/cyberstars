```java
import java.io.BufferedReader;
import java.io.IOException;
import java.io.InputStreamReader;

public class Main {
    // One method for every type T whose values can be compared with each other.
    static <T extends Comparable<T>> int binarySearch(T[] items, T target) {
        int low = 0;
        int high = items.length - 1;
        while (low <= high) {
            int mid = low + (high - low) / 2;
            int order = items[mid].compareTo(target);
            if (order == 0) {
                return mid;
            } else if (order < 0) {
                // The middle value is smaller, so the target can only be on the right.
                low = mid + 1;
            } else {
                high = mid - 1;
            }
        }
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
            for (int i = 0; i < n; i++) {
                items[i] = Integer.parseInt(values[i]);
            }
            for (int i = 0; i < q; i++) {
                out.append(binarySearch(items, Integer.parseInt(queries[i]))).append('\n');
            }
        } else {
            for (int i = 0; i < q; i++) {
                out.append(binarySearch(values, queries[i])).append('\n');
            }
        }

        System.out.print(out);
    }
}
```
