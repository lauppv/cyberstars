```java
import java.util.ArrayList;
import java.util.List;
import java.util.Scanner;

interface Payable {
    long getPayment();
}

class SalariedEmployee implements Payable {
    private final long salary;

    SalariedEmployee(long salary) {
        this.salary = salary;
    }

    @Override
    public long getPayment() {
        return salary;
    }
}

class HourlyEmployee implements Payable {
    private final long hours;
    private final long rate;

    HourlyEmployee(long hours, long rate) {
        this.hours = hours;
        this.rate = rate;
    }

    @Override
    public long getPayment() {
        if (hours <= 40) {
            return hours * rate;
        }
        // Every hour over 40 is paid double.
        return 40 * rate + (hours - 40) * rate * 2;
    }
}

class Invoice implements Payable {
    private final long quantity;
    private final long price;

    Invoice(long quantity, long price) {
        this.quantity = quantity;
        this.price = price;
    }

    @Override
    public long getPayment() {
        return quantity * price;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        int n = Integer.parseInt(sc.nextLine().trim());

        List<String> names = new ArrayList<>();
        List<Payable> payments = new ArrayList<>();

        for (int i = 0; i < n; i++) {
            String[] parts = sc.nextLine().trim().split(" ");
            names.add(parts[1]);
            if (parts[0].equals("salaried")) {
                payments.add(new SalariedEmployee(Long.parseLong(parts[2])));
            } else if (parts[0].equals("hourly")) {
                payments.add(new HourlyEmployee(Long.parseLong(parts[2]), Long.parseLong(parts[3])));
            } else {
                payments.add(new Invoice(Long.parseLong(parts[2]), Long.parseLong(parts[3])));
            }
        }

        long total = 0;
        for (int i = 0; i < n; i++) {
            // The loop does not care which class it is: every Payable has getPayment().
            long amount = payments.get(i).getPayment();
            System.out.println(names.get(i) + ": " + amount);
            total += amount;
        }
        System.out.println("Total: " + total);
    }
}
```
