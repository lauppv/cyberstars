import java.util.*;

class SalariedEmployee {
    long s;
    SalariedEmployee(long s) { this.s = s; }
    long getPayment() { return s; }
}

class HourlyEmployee {
    long h, r;
    HourlyEmployee(long h, long r) { this.h = h; this.r = r; }
    long getPayment() { return h <= 40 ? h * r : 40 * r + (h - 40) * 2 * r; }
}

class Invoice {
    long q, p;
    Invoice(long q, long p) { this.q = q; this.p = p; }
    long getPayment() { return q * p; }
}

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        long total = 0;
        for (int i = 0; i < n; i++) {
            String kind = in.next();
            String name = in.next();
            long amount;
            if (kind.equals("salaried")) amount = new SalariedEmployee(in.nextLong()).getPayment();
            else if (kind.equals("hourly")) amount = new HourlyEmployee(in.nextLong(), in.nextLong()).getPayment();
            else amount = new Invoice(in.nextLong(), in.nextLong()).getPayment();
            System.out.println(name + ": " + amount);
            total += amount;
        }
        System.out.println("Total: " + total);
    }
}
