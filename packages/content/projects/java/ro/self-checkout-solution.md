```java
import java.util.*;

public class Main {
    static class KioskException extends Exception {
        KioskException(String message) { super(message); }
    }
    static class UnknownProductException extends KioskException {
        UnknownProductException(String code) { super("Produs necunoscut: " + code); }
    }
    static class WeighFirstException extends KioskException {
        WeighFirstException(String name) { super("Pune intai pe cantar: " + name); }
    }
    static class StaffNeededException extends KioskException {
        StaffNeededException() { super("Asteapta un angajat care sa-ti verifice varsta"); }
    }
    static class PaymentException extends KioskException {
        PaymentException(String message) { super(message); }
    }

    record Product(String code, String name, int price, String kind) {}
    record Line(Product product, int qty, int grams, int cost) {}

    static Map<String, Product> products = new LinkedHashMap<>();
    static List<Line> basket = new ArrayList<>();
    static List<Product> waiting = new ArrayList<>();
    static int sales = 0, takings = 0, attempts = 0;

    static String money(int cents) { return String.format("%d.%02d", cents / 100, cents % 100); }

    static Product find(String code) throws UnknownProductException {
        Product p = products.get(code);
        if (p == null) throw new UnknownProductException(code);
        return p;
    }

    static int total() { return basket.stream().mapToInt(Line::cost).sum(); }

    static void scan(String code, int qty) throws KioskException {
        Product p = find(code);
        if (p.kind().equals("kg")) throw new WeighFirstException(p.name());
        if (p.kind().equals("alcool")) {
            for (int i = 0; i < qty; i++) waiting.add(p);
            throw new StaffNeededException();
        }
        basket.add(new Line(p, qty, 0, p.price() * qty));
        System.out.println(p.name() + " x" + qty + " " + money(p.price() * qty));
    }

    static void pay(String how, String amount) throws KioskException {
        if (basket.isEmpty() && waiting.isEmpty()) throw new PaymentException("Nu e nimic de plata");
        if (!waiting.isEmpty()) throw new StaffNeededException();
        int due = total();
        if (how.equals("numerar")) {
            int given = (int) Math.round(Double.parseDouble(amount) * 100);
            if (given < due) throw new PaymentException("Mai lipsesc " + money(due - given));
            System.out.println("Platit " + money(given) + " cu numerar, rest " + money(given - due));
        } else if (how.equals("card")) {
            if (!amount.matches("\\d{4}")) throw new PaymentException("Un PIN are 4 cifre");
            if (due > 50000) throw new PaymentException("Card refuzat: peste 500.00");
            System.out.println("Platit " + money(due) + " cu cardul");
        } else {
            throw new PaymentException("Plateste cu numerar sau cu cardul");
        }
        System.out.println("Bon:");
        for (Line l : basket) {
            String what = l.grams() > 0 ? l.product().name() + " " + l.grams() + " g" : l.product().name() + " x" + l.qty();
            System.out.println("  " + what + " " + money(l.cost()));
        }
        System.out.println("  Total " + money(due));
        sales++;
        takings += due;
        basket.clear();
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = Integer.parseInt(in.nextLine().trim());
        for (int i = 0; i < n; i++) {
            String[] p = in.nextLine().trim().split("\\s+");
            products.put(p[0], new Product(p[0], p[1], (int) Math.round(Double.parseDouble(p[2]) * 100), p[3]));
        }
        System.out.println("Casa e gata, produse: " + n);
        while (in.hasNextLine()) {
            String line = in.nextLine().trim();
            if (line.isEmpty()) continue;
            String[] w = line.split("\\s+");
            try {
                switch (w[0]) {
                    case "iesire" -> {
                        System.out.println("Vanzari: " + sales + ", incasari: " + money(takings) + ", incercari de plata: " + attempts);
                        return;
                    }
                    case "scaneaza" -> {
                        if (w.length < 2 || w.length > 3) throw new IllegalArgumentException("Folosire: scaneaza <cod> [cantitate]");
                        int qty = w.length == 3 ? Integer.parseInt(w[2]) : 1;
                        if (qty < 1) throw new IllegalArgumentException("Folosire: scaneaza <cod> [cantitate]");
                        scan(w[1], qty);
                    }
                    case "cantareste" -> {
                        if (w.length != 3) throw new IllegalArgumentException("Folosire: cantareste <cod> <grame>");
                        Product p = find(w[1]);
                        int grams = Integer.parseInt(w[2]);
                        if (!p.kind().equals("kg")) throw new KioskException(p.name() + ": nu se vinde la kilogram");
                        if (grams < 1) throw new IllegalArgumentException("Folosire: cantareste <cod> <grame>");
                        int cost = (int) Math.round(p.price() * grams / 1000.0);
                        basket.add(new Line(p, 1, grams, cost));
                        System.out.println(p.name() + " " + grams + " g " + money(cost));
                    }
                    case "angajat" -> {
                        if (w.length != 2) throw new IllegalArgumentException("Folosire: angajat <varsta>");
                        int age = Integer.parseInt(w[1]);
                        if (waiting.isEmpty()) throw new KioskException("Nimic nu are nevoie de un angajat");
                        for (Product p : waiting) {
                            if (age >= 18) {
                                basket.add(new Line(p, 1, 0, p.price()));
                                System.out.println(p.name() + " x1 " + money(p.price()) + " (varsta verificata)");
                            } else {
                                System.out.println("Ne pare rau, fara " + p.name() + " sub 18 ani");
                            }
                        }
                        waiting.clear();
                    }
                    case "total" -> System.out.println("De plata: " + money(total()) + (waiting.isEmpty() ? "" : ", asteapta un angajat: " + waiting.size()));
                    case "plateste" -> {
                        if (w.length != 3) throw new IllegalArgumentException("Folosire: plateste <numerar|card> <suma sau PIN>");
                        try {
                            pay(w[1], w[2]);
                        } finally {
                            attempts++;
                        }
                    }
                    default -> System.out.println("Comanda necunoscuta: " + w[0]);
                }
            } catch (KioskException e) {
                System.out.println(e.getMessage());
            } catch (NumberFormatException e) {
                System.out.println("Nu e numar: " + e.getMessage().replace("For input string: ", "").replace("\"", ""));
            } catch (IllegalArgumentException e) {
                System.out.println(e.getMessage());
            }
        }
    }
}
```
