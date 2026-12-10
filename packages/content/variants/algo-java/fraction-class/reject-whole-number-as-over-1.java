import java.util.*;

class Fraction {
    int num, den;

    Fraction(int num, int den) {
        if (den < 0) {
            num = -num;
            den = -den;
        }
        int g = gcd(Math.abs(num), den);
        this.num = num / g;
        this.den = den / g;
    }

    Fraction add(Fraction o) {
        return new Fraction(num * o.den + o.num * den, den * o.den);
    }

    Fraction subtract(Fraction o) {
        return new Fraction(num * o.den - o.num * den, den * o.den);
    }

    Fraction multiply(Fraction o) {
        return new Fraction(num * o.num, den * o.den);
    }

    Fraction divide(Fraction o) {
        return new Fraction(num * o.den, den * o.num);
    }

    static int gcd(int a, int b) {
        return b == 0 ? a : gcd(b, a % b);
    }

    public String toString() {
        return num + "/" + den;
    }
}

public class Main {
    static Fraction read(String s) {
        String[] p = s.trim().split("/");
        return new Fraction(Integer.parseInt(p[0]), Integer.parseInt(p[1]));
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        Fraction a = read(in.nextLine());
        Fraction b = read(in.nextLine());
        System.out.println(a.add(b));
        System.out.println(a.subtract(b));
        System.out.println(a.multiply(b));
        System.out.println(b.num == 0 ? "Undefined" : a.divide(b).toString());
    }
}
