import java.util.*;

class MinStack {
    private final List<Integer> values = new ArrayList<>();
    private final PriorityQueue<Integer> heap = new PriorityQueue<>();

    void push(int v) {
        values.add(v);
        heap.add(v);
    }

    String pop() {
        if (values.isEmpty()) return "Empty";
        Integer v = values.remove(values.size() - 1);
        heap.remove(v);
        return String.valueOf(v);
    }

    String min() {
        if (heap.isEmpty()) return "Empty";
        return String.valueOf(heap.peek());
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = Integer.parseInt(in.nextLine().trim());
        MinStack s = new MinStack();
        for (int i = 0; i < n; i++) {
            String[] w = in.nextLine().trim().split(" ");
            if (w[0].equals("push")) s.push(Integer.parseInt(w[1]));
            else if (w[0].equals("pop")) System.out.println(s.pop());
            else System.out.println(s.min());
        }
    }
}
