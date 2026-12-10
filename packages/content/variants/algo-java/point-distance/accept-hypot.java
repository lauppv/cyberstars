import java.util.*;

class Point {
    int px, py;

    Point(int px, int py) {
        this.px = px;
        this.py = py;
    }

    double distanceTo(Point o) {
        return Math.hypot(o.px - px, o.py - py);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        Point p = new Point(in.nextInt(), in.nextInt());
        Point q = new Point(in.nextInt(), in.nextInt());
        System.out.printf("%.2f%n", p.distanceTo(q));
        System.out.println(Math.abs(q.px - p.px) + Math.abs(q.py - p.py));
    }
}
