```java
import java.util.Scanner;

class Fraction {
    private final int num;
    private final int den;

    Fraction(int num, int den) {
        // Keep the sign on the numerator, so the denominator is always positive.
        if (den < 0) {
            num = -num;
            den = -den;
        }
        int g = gcd(Math.abs(num), den);
        this.num = num / g;
        this.den = den / g;
    }

    private static int gcd(int a, int b) {
        while (b != 0) {
            int t = a % b;
            a = b;
            b = t;
        }
        return a;
    }

    boolean isZero() {
        return num == 0;
    }

    Fraction add(Fraction other) {
        return new Fraction(num * other.den + other.num * den, den * other.den);
    }

    Fraction subtract(Fraction other) {
        return new Fraction(num * other.den - other.num * den, den * other.den);
    }

    Fraction multiply(Fraction other) {
        return new Fraction(num * other.num, den * other.den);
    }

    Fraction divide(Fraction other) {
        return new Fraction(num * other.den, den * other.num);
    }

    @Override
    public String toString() {
        if (den == 1) {
            return String.valueOf(num);
        }
        return num + "/" + den;
    }
}

public class Main {
    static Fraction read(String line) {
        String[] parts = line.trim().split("/");
        return new Fraction(Integer.parseInt(parts[0]), Integer.parseInt(parts[1]));
    }

    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        Fraction a = read(sc.nextLine());
        Fraction b = read(sc.nextLine());

        System.out.println(a.add(b));
        System.out.println(a.subtract(b));
        System.out.println(a.multiply(b));
        if (b.isZero()) {
            System.out.println("Undefined");
        } else {
            System.out.println(a.divide(b));
        }
    }
}
```
