```java
import java.util.*;

public class Main {
    static abstract class Vehicle {
        String plate, model; double rate; int km; int sinceService;
        String renter; int fromDay; int rentals; double earned; boolean needsService;
        Vehicle(String plate, String model, double rate) { this.plate = plate; this.model = model; this.rate = rate; }
        abstract String kind();
        abstract double price(int days, int km);
        String status() {
            if (needsService) return "in revizie";
            return renter == null ? "la birou" : "la " + renter;
        }
    }
    static class Car extends Vehicle {
        Car(String p, String m, double r) { super(p, m, r); }
        String kind() { return "masina"; }
        double price(int days, int km) { return days * rate + Math.max(0, km - 150 * days) * 0.25; }
    }
    static class Van extends Vehicle {
        Van(String p, String m, double r) { super(p, m, r); }
        String kind() { return "duba"; }
        double price(int days, int km) { return days * rate + km * 0.40; }
    }
    static class Scooter extends Vehicle {
        Scooter(String p, String m, double r) { super(p, m, r); }
        String kind() { return "scuter"; }
        double price(int days, int km) { return days * rate + Math.max(0, days - 3) * 20; }
    }

    static Map<String, Vehicle> fleet = new LinkedHashMap<>();
    static Map<String, List<String>> history = new HashMap<>();
    static Map<String, Double> spent = new HashMap<>();

    /* "1 zi", "5 zile", "20 de zile" */
    static String count(int n, String one, String many) {
        if (n == 1) return n + " " + one;
        if (n % 100 >= 20 || (n >= 100 && n % 100 == 0)) return n + " de " + many;
        return n + " " + many;
    }

    static String days(int n) { return count(n, "zi", "zile"); }

    static String money(double v) { return String.format("%.2f", v); }

    static Vehicle find(String plate) {
        Vehicle v = fleet.get(plate);
        if (v == null) throw new IllegalArgumentException("Nu exista vehiculul " + plate);
        return v;
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = Integer.parseInt(in.nextLine().trim());
        int cars = 0, vans = 0, scooters = 0;
        for (int i = 0; i < n; i++) {
            String[] p = in.nextLine().trim().split("\\s+");
            double rate = Double.parseDouble(p[3]);
            Vehicle v = switch (p[0]) {
                case "masina" -> { cars++; yield new Car(p[1], p[2], rate); }
                case "duba" -> { vans++; yield new Van(p[1], p[2], rate); }
                default -> { scooters++; yield new Scooter(p[1], p[2], rate); }
            };
            fleet.put(v.plate, v);
        }
        System.out.println("Flota: " + count(cars, "masina", "masini") + ", " + count(vans, "duba", "dube") + ", " + count(scooters, "scuter", "scutere"));
        while (in.hasNextLine()) {
            String line = in.nextLine().trim();
            if (line.isEmpty()) continue;
            String[] w = line.split("\\s+");
            try {
                switch (w[0]) {
                    case "inchide" -> { System.out.println("Biroul s-a inchis"); return; }
                    case "lista" -> {
                        for (Vehicle v : fleet.values())
                            System.out.println(v.plate + " " + v.kind() + " " + v.model + " " + money(v.rate) + "/zi, " + v.status());
                    }
                    case "inchiriaza" -> {
                        if (w.length != 4) throw new IllegalArgumentException("Folosire: inchiriaza <numar> <client> <zi>");
                        Vehicle v = find(w[1]);
                        int day = Integer.parseInt(w[3]);
                        if (v.needsService) System.out.println(v.plate + " e in revizie");
                        else if (v.renter != null) System.out.println(v.plate + " e la " + v.renter);
                        else {
                            v.renter = w[2];
                            v.fromDay = day;
                            System.out.println(w[2] + " inchiriaza " + v.model + " (" + v.plate + ") din ziua " + day);
                        }
                    }
                    case "returneaza" -> {
                        if (w.length != 4) throw new IllegalArgumentException("Folosire: returneaza <numar> <zi> <km>");
                        Vehicle v = find(w[1]);
                        int day = Integer.parseInt(w[2]);
                        int km = Integer.parseInt(w[3]);
                        if (v.renter == null) { System.out.println(v.plate + " nu e inchiriat"); break; }
                        if (day < v.fromDay || km < 0) { System.out.println("Verifica ziua si kilometrii"); break; }
                        int days = Math.max(1, day - v.fromDay);
                        double price = v.price(days, km);
                        System.out.println(v.renter + " returneaza " + v.plate + " dupa " + days(days) + " si " + km + " km, plateste " + money(price));
                        history.computeIfAbsent(v.renter, k -> new ArrayList<>()).add(v.model + " (" + v.plate + "), " + days(days) + ", " + money(price));
                        spent.merge(v.renter, price, Double::sum);
                        v.renter = null;
                        v.rentals++;
                        v.earned += price;
                        v.km += km;
                        v.sinceService += km;
                        if (v.sinceService >= 1000) {
                            v.needsService = true;
                            System.out.println(v.plate + " are " + v.sinceService + " km de la ultima revizie, merge la service");
                        }
                    }
                    case "revizuit" -> {
                        if (w.length != 2) throw new IllegalArgumentException("Folosire: revizuit <numar>");
                        Vehicle v = find(w[1]);
                        if (!v.needsService) { System.out.println(v.plate + " nu e in revizie"); break; }
                        v.needsService = false;
                        v.sinceService = 0;
                        System.out.println(v.plate + " s-a intors");
                    }
                    case "libere" -> {
                        if (w.length != 2) throw new IllegalArgumentException("Folosire: libere <masina|duba|scuter>");
                        List<Vehicle> free = new ArrayList<>();
                        for (Vehicle v : fleet.values())
                            if (v.kind().equals(w[1]) && v.renter == null && !v.needsService) free.add(v);
                        free.sort(Comparator.comparingDouble((Vehicle v) -> v.rate).thenComparing(v -> v.plate));
                        if (free.isEmpty()) System.out.println("Niciun vehicul liber de tip " + w[1]);
                        for (Vehicle v : free) System.out.println(v.plate + " " + v.model + " " + money(v.rate) + "/zi");
                    }
                    case "client" -> {
                        if (w.length != 2) throw new IllegalArgumentException("Folosire: client <nume>");
                        List<String> h = history.get(w[1]);
                        if (h == null) { System.out.println("Nicio inchiriere pentru " + w[1]); break; }
                        for (String s : h) System.out.println(s);
                        System.out.println("Total: " + money(spent.get(w[1])));
                    }
                    case "raport" -> {
                        double total = 0;
                        Map<String, Double> byKind = new LinkedHashMap<>();
                        byKind.put("masina", 0.0); byKind.put("duba", 0.0); byKind.put("scuter", 0.0);
                        Map<String, String> plural = Map.of("masina", "masini", "duba", "dube", "scuter", "scutere");
                        Vehicle top = null;
                        for (Vehicle v : fleet.values()) {
                            byKind.merge(v.kind(), v.earned, Double::sum);
                            total += v.earned;
                            if (v.rentals > 0 && (top == null || v.rentals > top.rentals)) top = v;
                        }
                        for (var e : byKind.entrySet()) System.out.println(plural.get(e.getKey()) + ": " + money(e.getValue()));
                        System.out.println("Total: " + money(total));
                        System.out.println("Cel mai inchiriat: " + (top == null ? "niciunul" : top.plate + " (" + top.rentals + ")"));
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
