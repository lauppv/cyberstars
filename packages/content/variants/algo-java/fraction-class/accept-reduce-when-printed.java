import java.util.*;

class Fraction {
    private final long top;
    private final long bottom;

    Fraction(long top, long bottom) {
        this.top = top;
        this.bottom = bottom;
    }

    Fraction add(Fraction f) {
        return new Fraction(top * f.bottom + f.top * bottom, bottom * f.bottom);
    }

    Fraction subtract(Fraction f) {
        return add(new Fraction(-f.top, f.bottom));
    }

    Fraction multiply(Fraction f) {
        return new Fraction(top * f.top, bottom * f.bottom);
    }

    Fraction divide(Fraction f) {
        return multiply(new Fraction(f.bottom, f.top));
    }

    boolean isZero() {
        return top == 0;
    }

    @Override
    public String toString() {
        long a = top, b = bottom;
        if (b < 0) {
            a = -a;
            b = -b;
        }
        long x = Math.abs(a), y = b;
        while (y != 0) {
            long t = x % y;
            x = y;
            y = t;
        }
        a /= x;
        b /= x;
        return b == 1 ? Long.toString(a) : a + "/" + b;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        Fraction[] f = new Fraction[2];
        for (int i = 0; i < 2; i++) {
            String[] p = in.nextLine().trim().split("/");
            f[i] = new Fraction(Long.parseLong(p[0]), Long.parseLong(p[1]));
        }
        System.out.println(f[0].add(f[1]));
        System.out.println(f[0].subtract(f[1]));
        System.out.println(f[0].multiply(f[1]));
        System.out.println(f[1].isZero() ? "Undefined" : f[0].divide(f[1]));
    }
}
