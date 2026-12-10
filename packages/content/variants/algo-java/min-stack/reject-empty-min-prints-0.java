import java.util.*;

class MinStack {
    private final List<Integer> values = new ArrayList<>();
    private final List<Integer> mins = new ArrayList<>();

    void push(int v) {
        values.add(v);
        mins.add(mins.isEmpty() ? v : Math.min(v, mins.get(mins.size() - 1)));
    }

    String pop() {
        if (values.isEmpty()) return "Empty";
        mins.remove(mins.size() - 1);
        return String.valueOf(values.remove(values.size() - 1));
    }

    String min() {
        if (mins.isEmpty()) return "0";
        return String.valueOf(mins.get(mins.size() - 1));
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
