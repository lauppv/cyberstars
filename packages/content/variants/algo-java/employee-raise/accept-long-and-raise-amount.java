import java.util.*;

class Employee {
    String who;
    long pay;

    Employee(String who, long pay) {
        this.who = who;
        this.pay = pay;
    }

    void raise(int percent) {
        pay += pay * percent / 100;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = in.nextInt();
        Employee[] staff = new Employee[n];
        for (int i = 0; i < n; i++) {
            staff[i] = new Employee(in.next(), in.nextLong());
        }
        int p = in.nextInt();
        for (Employee e : staff) {
            e.raise(p);
            System.out.println(e.who + " " + e.pay);
        }
    }
}
