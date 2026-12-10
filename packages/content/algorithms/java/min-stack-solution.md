```java
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

class MinStack {
    private final List<Integer> values = new ArrayList<>();
    // mins.get(i) is the smallest of values 0..i, so the top of mins is always the answer.
    private final List<Integer> mins = new ArrayList<>();

    void push(int value) {
        values.add(value);
        if (mins.isEmpty()) {
            mins.add(value);
        } else {
            mins.add(Math.min(value, mins.get(mins.size() - 1)));
        }
    }

    // Integer (not int) so we can return null when the stack is empty.
    Integer pop() {
        if (values.isEmpty()) {
            return null;
        }
        mins.remove(mins.size() - 1);
        return values.remove(values.size() - 1);
    }

    Integer min() {
        if (mins.isEmpty()) {
            return null;
        }
        return mins.get(mins.size() - 1);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = Integer.parseInt(sc.nextLine().trim());

        MinStack stack = new MinStack();
        StringBuilder out = new StringBuilder();

        for (int i = 0; i < n; i++) {
            String[] parts = sc.nextLine().trim().split(" ");

            if (parts[0].equals("push")) {
                stack.push(Integer.parseInt(parts[1]));
            } else {
                Integer value = parts[0].equals("pop") ? stack.pop() : stack.min();
                out.append(value == null ? "Empty" : value).append('\n');
            }
        }

        System.out.print(out);
    }
}
```
