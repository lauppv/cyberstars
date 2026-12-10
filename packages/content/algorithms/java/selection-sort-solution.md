```java
import java.util.Scanner;

public class Main {
    static void printArray(int[] values) {
        StringBuilder line = new StringBuilder();
        for (int i = 0; i < values.length; i++) {
            if (i > 0) {
                line.append(' ');
            }
            line.append(values[i]);
        }
        System.out.println(line);
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = Integer.parseInt(sc.nextLine().trim());
        String[] parts = sc.nextLine().trim().split(" ");
        int[] values = new int[n];
        for (int i = 0; i < n; i++) {
            values[i] = Integer.parseInt(parts[i]);
        }

        for (int i = 0; i < n - 1; i++) {
            int smallest = i;
            for (int j = i + 1; j < n; j++) {
                // Strictly smaller, so the first of equal values stays the smallest.
                if (values[j] < values[smallest]) {
                    smallest = j;
                }
            }
            int temp = values[i];
            values[i] = values[smallest];
            values[smallest] = temp;
            printArray(values);
        }
    }
}
```
