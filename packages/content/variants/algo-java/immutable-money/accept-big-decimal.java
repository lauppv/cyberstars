import java.math.BigDecimal;
import java.util.*;

final class Money {
    private final BigDecimal amount;
    private final String currency;

    Money(BigDecimal amount, String currency) {
        this.amount = amount.setScale(2);
        this.currency = currency;
    }

    String currency() {
        return currency;
    }

    Money plus(Money o) {
        return new Money(amount.add(o.amount), currency);
    }

    Money minus(Money o) {
        return new Money(amount.subtract(o.amount), currency);
    }

    Money times(int k) {
        return new Money(amount.multiply(BigDecimal.valueOf(k)), currency);
    }

    public String toString() {
        return amount.toPlainString() + " " + currency;
    }
}

public class Main {
    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        Money m = new Money(new BigDecimal(in.next()), in.next());
        int n = in.nextInt();
        for (int i = 0; i < n; i++) {
            String cmd = in.next();
            if (cmd.equals("show")) {
                System.out.println(m);
            } else if (cmd.equals("times")) {
                m = m.times(in.nextInt());
            } else {
                Money other = new Money(new BigDecimal(in.next()), in.next());
                if (!other.currency().equals(m.currency())) System.out.println("Currency mismatch");
                else m = cmd.equals("plus") ? m.plus(other) : m.minus(other);
            }
        }
    }
}
