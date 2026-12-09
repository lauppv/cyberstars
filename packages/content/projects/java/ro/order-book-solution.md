```java
import java.util.*;

public class Main {
    static class Order {
        final int id; final String trader; final boolean buy; int qty; final int price;
        Order(int id, String trader, boolean buy, int qty, int price) {
            this.id = id; this.trader = trader; this.buy = buy; this.qty = qty; this.price = price;
        }
    }

    // Buyers paying more go first, sellers asking less go first; at the same price, the older order
    static PriorityQueue<Order> bids = new PriorityQueue<>(Comparator.comparingInt((Order o) -> -o.price).thenComparingInt(o -> o.id));
    static PriorityQueue<Order> asks = new PriorityQueue<>(Comparator.comparingInt((Order o) -> o.price).thenComparingInt(o -> o.id));
    static Map<String, int[]> traders = new TreeMap<>(); // shares, cash
    static int nextId = 1, volume = 0, lastPrice = 0;
    static long turnover = 0;

    static void trade(Order incoming, Order resting, int qty) {
        int price = resting.price;
        String buyer = incoming.buy ? incoming.trader : resting.trader;
        String seller = incoming.buy ? resting.trader : incoming.trader;
        traders.computeIfAbsent(buyer, k -> new int[2]);
        traders.computeIfAbsent(seller, k -> new int[2]);
        traders.get(buyer)[0] += qty;
        traders.get(buyer)[1] -= qty * price;
        traders.get(seller)[0] -= qty;
        traders.get(seller)[1] += qty * price;
        volume += qty;
        turnover += (long) qty * price;
        lastPrice = price;
        System.out.println("  Tranzactie: " + qty + " la " + price + ", " + buyer + " cumpara de la " + seller);
    }

    // Matches an order against the other side; a limit order stops at its price, a market order at nothing
    static void match(Order o, boolean market) {
        PriorityQueue<Order> other = o.buy ? asks : bids;
        while (o.qty > 0 && !other.isEmpty()) {
            Order best = other.peek();
            if (!market && (o.buy ? best.price > o.price : best.price < o.price)) break;
            if (best.trader.equals(o.trader)) {
                other.poll(); // a trader can't trade with themselves: their old order goes
                System.out.println("  Ordinul " + best.id + " a fost anulat, " + o.trader + " nu poate tranzactiona cu propriul ordin");
                continue;
            }
            int qty = Math.min(o.qty, best.qty);
            trade(o, best, qty);
            o.qty -= qty;
            best.qty -= qty;
            if (best.qty == 0) other.poll();
        }
    }

    static int num(String s) {
        int n = Integer.parseInt(s);
        if (n < 1) throw new IllegalArgumentException("Cantitatile si preturile sunt numere intregi mai mari ca 0");
        return n;
    }

    static List<Order> sorted(PriorityQueue<Order> q) {
        List<Order> list = new ArrayList<>(q);
        list.sort(q.comparator());
        return list;
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        System.out.println("Bursa s-a deschis");
        while (in.hasNextLine()) {
            String line = in.nextLine().trim();
            if (line.isEmpty()) continue;
            String[] w = line.split("\\s+");
            try {
                switch (w[0]) {
                    case "inchide" -> { System.out.println("Bursa s-a inchis"); return; }
                    case "cumpara", "vinde" -> {
                        if (w.length != 4) throw new IllegalArgumentException("Folosire: " + w[0] + " <jucator> <cantitate> <pret>");
                        Order o = new Order(nextId++, w[1], w[0].equals("cumpara"), num(w[2]), num(w[3]));
                        traders.computeIfAbsent(o.trader, k -> new int[2]);
                        System.out.println("Ordinul " + o.id + ": " + o.trader + " " + w[0] + " " + o.qty + " la " + o.price);
                        match(o, false);
                        if (o.qty > 0) {
                            (o.buy ? bids : asks).add(o);
                            if (o.qty != num(w[2])) System.out.println("  Raman in registru: " + o.qty);
                        }
                    }
                    case "piata" -> {
                        if (w.length != 4 || !(w[2].equals("cumpara") || w[2].equals("vinde")))
                            throw new IllegalArgumentException("Folosire: piata <jucator> <cumpara|vinde> <cantitate>");
                        Order o = new Order(nextId++, w[1], w[2].equals("cumpara"), num(w[3]), 0);
                        traders.computeIfAbsent(o.trader, k -> new int[2]);
                        System.out.println("Ordinul " + o.id + ": " + o.trader + " " + w[2] + " " + o.qty + " la orice pret");
                        match(o, true);
                        if (o.qty > 0) System.out.println("  Neexecutate: " + o.qty + ", nu mai e nimeni cu care sa tranzactioneze");
                    }
                    case "anuleaza" -> {
                        if (w.length != 2) throw new IllegalArgumentException("Folosire: anuleaza <ordin>");
                        int id = Integer.parseInt(w[1]);
                        if (bids.removeIf(o -> o.id == id) || asks.removeIf(o -> o.id == id)) System.out.println("Ordinul " + id + " a fost anulat");
                        else System.out.println("Ordinul " + id + " nu e in registru");
                    }
                    case "registru" -> {
                        System.out.println("Vanzare:");
                        for (Order o : sorted(asks)) System.out.println("  " + o.price + " x " + o.qty + "  (" + o.trader + ", ordinul " + o.id + ")");
                        System.out.println("Cumparare:");
                        for (Order o : sorted(bids)) System.out.println("  " + o.price + " x " + o.qty + "  (" + o.trader + ", ordinul " + o.id + ")");
                    }
                    case "jucatori" -> {
                        for (var e : traders.entrySet())
                            System.out.println(e.getKey() + ": actiuni: " + e.getValue()[0] + ", bani: " + e.getValue()[1]);
                    }
                    case "statistici" -> {
                        if (volume == 0) { System.out.println("Inca nu sunt tranzactii"); break; }
                        System.out.println("Ultimul pret: " + lastPrice);
                        System.out.println("Actiuni tranzactionate: " + volume);
                        System.out.println(String.format("Pret mediu: %.2f", (double) turnover / volume));
                    }
                    default -> System.out.println("Comanda necunoscuta: " + w[0]);
                }
            } catch (NumberFormatException e) {
                System.out.println("Nu e numar: " + e.getMessage().replace("For input string: ", "").replace("\"", ""));
            } catch (IllegalArgumentException e) {
                System.out.println(e.getMessage());
            }
        }
    }
}
```
