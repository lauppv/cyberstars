import java.util.*;

class Time {
    private int h;
    private int m;

    Time(int h, int m) {
        this.h = h;
        this.m = m;
    }

    void addMinutes(int k) {
        for (int i = 0; i < k; i++) {
            m++;
            if (m == 60) {
                m = 0;
                h = (h + 1) % 24;
            }
        }
    }

    public String toString() {
        return (h < 10 ? "0" : "") + h + ":" + (m < 10 ? "0" : "") + m;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        Time t = new Time(in.nextInt(), in.nextInt());
        int n = in.nextInt();
        for (int i = 0; i < n; i++) {
            t.addMinutes(in.nextInt());
            System.out.println(t);
        }
    }
}
