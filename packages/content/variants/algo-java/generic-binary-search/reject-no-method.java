import java.io.*;
import java.util.*;

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        String type = in.readLine().trim();
        int n = Integer.parseInt(in.readLine().trim());
        String[] values = in.readLine().trim().split(" ");
        int q = Integer.parseInt(in.readLine().trim());
        String[] queries = in.readLine().trim().split(" ");
        boolean ints = type.equals("int");
        StringBuilder out = new StringBuilder();
        for (int k = 0; k < q; k++) {
            int low = 0, high = n - 1, found = -1;
            while (low <= high) {
                int mid = (low + high) / 2;
                int c = ints
                    ? Integer.compare(Integer.parseInt(values[mid]), Integer.parseInt(queries[k]))
                    : values[mid].compareTo(queries[k]);
                if (c == 0) {
                    found = mid;
                    break;
                }
                if (c < 0) low = mid + 1;
                else high = mid - 1;
            }
            out.append(found).append("\n");
        }
        System.out.print(out);
    }
}
