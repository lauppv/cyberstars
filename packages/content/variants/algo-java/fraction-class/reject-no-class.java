import java.util.*;

public class Main {
    static int gcd(int a, int b) {
        return b == 0 ? a : gcd(b, a % b);
    }

    static String show(int n, int d) {
        if (d < 0) {
            n = -n;
            d = -d;
        }
        int g = gcd(Math.abs(n), d);
        n /= g;
        d /= g;
        return d == 1 ? "" + n : n + "/" + d;
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        String[] x = in.nextLine().trim().split("/");
        String[] y = in.nextLine().trim().split("/");
        int a = Integer.parseInt(x[0]), b = Integer.parseInt(x[1]);
        int c = Integer.parseInt(y[0]), d = Integer.parseInt(y[1]);
        System.out.println(show(a * d + c * b, b * d));
        System.out.println(show(a * d - c * b, b * d));
        System.out.println(show(a * c, b * d));
        System.out.println(c == 0 ? "Undefined" : show(a * d, b * c));
    }
}
