import java.util.*;

class MinStack {
    private final List<Integer> values = new ArrayList<>();

    void push(int v) {
        values.add(v);
    }

    String pop() {
        if (values.isEmpty()) return "Empty";
        return String.valueOf(values.remove(values.size() - 1));
    }

    String min() {
        if (values.isEmpty()) return "Empty";
        int smallest = values.get(0);
        for (int v : values) smallest = Math.min(smallest, v);
        return String.valueOf(smallest);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = Integer.parseInt(in.nextLine().trim());
        MinStack s = new MinStack();
        StringBuilder out = new StringBuilder();
        for (int i = 0; i < n; i++) {
            String[] w = in.nextLine().trim().split(" ");
            if (w[0].equals("push")) s.push(Integer.parseInt(w[1]));
            else if (w[0].equals("pop")) out.append(s.pop()).append('\n');
            else out.append(s.min()).append('\n');
        }
        System.out.print(out);
    }
}
