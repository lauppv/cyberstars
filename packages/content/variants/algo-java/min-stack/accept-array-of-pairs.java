import java.util.*;

class MinStack {
    private int[] vals = new int[16];
    private int[] lows = new int[16];
    private int size = 0;

    void push(int v) {
        if (size == vals.length) {
            vals = Arrays.copyOf(vals, size * 2);
            lows = Arrays.copyOf(lows, size * 2);
        }
        lows[size] = size == 0 ? v : Math.min(v, lows[size - 1]);
        vals[size++] = v;
    }

    String pop() {
        if (size == 0) return "Empty";
        return String.valueOf(vals[--size]);
    }

    String min() {
        if (size == 0) return "Empty";
        return String.valueOf(lows[size - 1]);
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
