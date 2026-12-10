import java.util.*;

class CircularBuffer {
    private final int[] a;
    private int head = 0;
    private int tail = 0;
    private int size = 0;

    CircularBuffer(int k) {
        a = new int[k];
    }

    void write(int x) {
        a[tail] = x;
        tail = (tail + 1) % a.length;
        if (size == a.length) head = (head + 1) % a.length;
        else size++;
    }

    String read() {
        if (size == 0) return "Empty";
        int x = a[head];
        head = (head + 1) % a.length;
        size--;
        return Integer.toString(x);
    }

    String all() {
        if (size == 0) return "Empty";
        StringJoiner j = new StringJoiner(" ");
        for (int i = 0, p = head; i < size; i++, p = (p + 1) % a.length) j.add(Integer.toString(a[p]));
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
