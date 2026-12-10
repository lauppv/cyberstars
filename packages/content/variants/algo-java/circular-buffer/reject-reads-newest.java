import java.util.*;

class CircularBuffer {
    private final int[] a;
    private int start = 0;
    private int count = 0;

    CircularBuffer(int k) {
        a = new int[k];
    }

    void write(int x) {
        if (count == a.length) {
            start = (start + 1) % a.length;
            count--;
        }
        a[(start + count) % a.length] = x;
        count++;
    }

    String read() {
        if (count == 0) return "Empty";
        int x = a[(start + count - 1) % a.length];
        count--;
        return String.valueOf(x);
    }

    String all() {
        if (count == 0) return "Empty";
        StringJoiner j = new StringJoiner(" ");
        for (int i = 0; i < count; i++) j.add(String.valueOf(a[(start + i) % a.length]));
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
