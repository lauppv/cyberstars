import java.util.*;

class Point {
    int x, y;

    Point(int x, int y) {
        this.x = x;
        this.y = y;
    }

    double distanceTo(Point other) {
        int dx = other.x - x;
        int dy = other.y - y;
        return (int) Math.sqrt(dx * dx + dy * dy);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        Point a = new Point(in.nextInt(), in.nextInt());
        Point b = new Point(in.nextInt(), in.nextInt());
        System.out.println(String.format("%.2f", a.distanceTo(b)));
        System.out.println(Math.abs(b.x - a.x) + Math.abs(b.y - a.y));
    }
}
