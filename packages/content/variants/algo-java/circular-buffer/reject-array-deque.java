import java.util.*;

class CircularBuffer {
    private final ArrayDeque<Integer> q = new ArrayDeque<>();
    private final int k;

    CircularBuffer(int k) {
        this.k = k;
    }

    void write(int x) {
        if (q.size() == k) q.pollFirst();
        q.addLast(x);
    }

    String read() {
        return q.isEmpty() ? "Empty" : String.valueOf(q.pollFirst());
    }

    String all() {
        if (q.isEmpty()) return "Empty";
        StringJoiner j = new StringJoiner(" ");
        for (int x : q) j.add(String.valueOf(x));
        return j.toString();
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int k = Integer.parseInt(in.nextLine().trim());
        int n = Integer.parseInt(in.nextLine().trim());
        CircularBuffer b = new CircularBuffer(k);
        for (int i = 0; i < n; i++) {
            String[] w = in.nextLine().trim().split(" ");
            if (w[0].equals("write")) b.write(Integer.parseInt(w[1]));
            else if (w[0].equals("read")) System.out.println(b.read());
            else System.out.println(b.all());
        }
    }
}
