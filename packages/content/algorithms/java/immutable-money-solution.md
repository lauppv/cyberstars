```java
import java.util.Scanner;

final class Money {
    private final long cents;
    private final String currency;

    Money(long cents, String currency) {
        this.cents = cents;
        this.currency = currency;
    }

    // Reads an amount like 12.50 as 1250 cents.
    static Money parse(String amount, String currency) {
        String[] parts = amount.split("\\.");
        long cents = Long.parseLong(parts[0]) * 100 + Long.parseLong(parts[1]);
        return new Money(cents, currency);
    }

    boolean sameCurrency(Money other) {
        return currency.equals(other.currency);
    }

    Money plus(Money other) {
        return new Money(cents + other.cents, currency);
    }

    Money minus(Money other) {
        return new Money(cents - other.cents, currency);
    }

    Money times(int k) {
        return new Money(cents * k, currency);
    }

    @Override
    public String toString() {
        // Work with the value without its sign, then put the sign in front.
        String sign = cents < 0 ? "-" : "";
        long positive = Math.abs(cents);
        return sign + positive / 100 + "." + String.format("%02d", positive % 100) + " " + currency;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);

        String[] start = sc.nextLine().trim().split(" ");
        Money money = Money.parse(start[0], start[1]);

        int n = Integer.parseInt(sc.nextLine().trim());

        for (int i = 0; i < n; i++) {
            String[] parts = sc.nextLine().trim().split(" ");
            String command = parts[0];

            if (command.equals("show")) {
                System.out.println(money);
            } else if (command.equals("times")) {
                money = money.times(Integer.parseInt(parts[1]));
            } else {
                Money other = Money.parse(parts[1], parts[2]);
                if (!money.sameCurrency(other)) {
                    System.out.println("Currency mismatch");
                } else if (command.equals("plus")) {
                    money = money.plus(other);
                } else {
                    money = money.minus(other);
                }
            }
        }
    }
}
```
