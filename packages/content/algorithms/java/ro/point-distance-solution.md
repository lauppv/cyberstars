```java
import java.util.Scanner;

class Punct {
    private final int x;
    private final int y;

    Punct(int x, int y) {
        this.x = x;
        this.y = y;
    }

    double distantaPana(Punct altul) {
        int dx = altul.x - x;
        int dy = altul.y - y;
        return Math.sqrt(dx * dx + dy * dy);
    }

    int distantaTaxiPana(Punct altul) {
        return Math.abs(altul.x - x) + Math.abs(altul.y - y);
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        Punct a = new Punct(sc.nextInt(), sc.nextInt());
        Punct b = new Punct(sc.nextInt(), sc.nextInt());

        System.out.println(String.format("%.2f", a.distantaPana(b)));
        System.out.println(a.distantaTaxiPana(b));
    }
}
```
