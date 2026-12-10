```java
import java.util.Scanner;

class CircularBuffer {
    private final int[] values;
    private int start = 0;
    private int count = 0;

    CircularBuffer(int capacity) {
        values = new int[capacity];
    }

    void write(int value) {
        if (count == values.length) {
            // Full: drop the oldest value to make room.
            start = (start + 1) % values.length;
            count--;
        }
        // The newest value goes right after the last one, going round the array.
        values[(start + count) % values.length] = value;
        count++;
    }

    // Integer (not int) so we can return null when the buffer is empty.
    Integer read() {
        if (count == 0) {
            return null;
        }
        int value = values[start];
        start = (start + 1) % values.length;
        count--;
        return value;
    }

    String show() {
        if (count == 0) {
            return "Empty";
        }
        StringBuilder line = new StringBuilder();
        for (int i = 0; i < count; i++) {
            if (i > 0) {
                line.append(' ');
            }
            line.append(values[(start + i) % values.length]);
        }
        return line.toString();
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int k = Integer.parseInt(sc.nextLine().trim());
        int n = Integer.parseInt(sc.nextLine().trim());

        CircularBuffer buffer = new CircularBuffer(k);

        for (int i = 0; i < n; i++) {
            String[] parts = sc.nextLine().trim().split(" ");

            if (parts[0].equals("write")) {
                buffer.write(Integer.parseInt(parts[1]));
            } else if (parts[0].equals("read")) {
                Integer value = buffer.read();
                System.out.println(value == null ? "Empty" : value.toString());
            } else {
                System.out.println(buffer.show());
            }
        }
    }
}
```
