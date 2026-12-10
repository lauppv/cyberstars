```java
import java.util.Scanner;

class Point {
    private final int x;
    private final int y;

    Point(int x, int y) {
        this.x = x;
        this.y = y;
    }

    double distanceTo(Point other) {
        int dx = other.x - x;
        int dy = other.y - y;
        return Math.sqrt(dx * dx + dy * dy);
    }

    int taxiDistanceTo(Point other) {
        return Math.abs(other.x - x) + Math.abs(other.y - y);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        Point a = new Point(sc.nextInt(), sc.nextInt());
        Point b = new Point(sc.nextInt(), sc.nextInt());

        System.out.println(String.format("%.2f", a.distanceTo(b)));
        System.out.println(a.taxiDistanceTo(b));
    }
}
```
