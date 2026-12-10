import java.util.*;

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int x1 = in.nextInt(), y1 = in.nextInt(), x2 = in.nextInt(), y2 = in.nextInt();
        int dx = x2 - x1, dy = y2 - y1;
        System.out.println(String.format("%.2f", Math.sqrt(dx * dx + dy * dy)));
        System.out.println(Math.abs(dx) + Math.abs(dy));
    }
}
