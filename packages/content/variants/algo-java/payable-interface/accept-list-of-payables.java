import java.util.*;

interface Payable {
    int getPayment();
}

class SalariedEmployee implements Payable {
    int s;
    SalariedEmployee(int s) { this.s = s; }
    public int getPayment() { return s; }
}

class HourlyEmployee implements Payable {
    int h, r;
    HourlyEmployee(int h, int r) { this.h = h; this.r = r; }
    public int getPayment() { return Math.min(h, 40) * r + Math.max(h - 40, 0) * 2 * r; }
}

class Invoice implements Payable {
    int q, p;
    Invoice(int q, int p) { this.q = q; this.p = p; }
    public int getPayment() { return q * p; }
}

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        String[] names = new String[n];
        Payable[] items = new Payable[n];
        for (int i = 0; i < n; i++) {
            String kind = in.next();
            names[i] = in.next();
            if (kind.equals("salaried")) items[i] = new SalariedEmployee(in.nextInt());
            else if (kind.equals("hourly")) items[i] = new HourlyEmployee(in.nextInt(), in.nextInt());
            else items[i] = new Invoice(in.nextInt(), in.nextInt());
        }
        int total = 0;
        for (int i = 0; i < n; i++) {
            System.out.println(names[i] + ": " + items[i].getPayment());
            total += items[i].getPayment();
        }
        System.out.println("Total: " + total);
    }
}
