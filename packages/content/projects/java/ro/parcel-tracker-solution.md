```java
import java.util.*;

public class Main {
    enum Status {
        REGISTERED("inregistrat"), IN_TRANSIT("in tranzit"), AT_DEPOT("la depozit"),
        OUT_FOR_DELIVERY("in livrare"), DELIVERED("livrat"), RETURNED("returnat expeditorului");
        final String text;
        Status(String text) { this.text = text; }
    }

    static class Parcel {
        String id, from, to; double kg; double price; int day; Status status = Status.REGISTERED;
        String place; int failed; int deliveredDay;
        List<String> history = new ArrayList<>();
        Parcel(String id, String from, String to, double kg, int day) {
            this.id = id; this.from = from; this.to = to; this.kg = kg; this.day = day; this.place = from;
            price = kg <= 1 ? 12 : kg <= 5 ? 18 : kg <= 10 ? 25 : 25 + Math.ceil(kg - 10) * 2;
        }
        void log(int day, String text) { history.add("Ziua " + day + ": " + text); }
    }

    static Map<String, Parcel> parcels = new LinkedHashMap<>();
    static final Map<String, String> ACTION = Map.of("plecare", "pleca", "sosire", "ajunge",
            "livrare", "iesi la livrare", "predare", "fi predat", "esec", "rata o livrare");

    static Parcel parcel(String id) {
        Parcel p = parcels.get(id);
        if (p == null) throw new IllegalArgumentException("Nu exista coletul " + id);
        return p;
    }

    static String money(double v) { return String.format("%.2f", v); }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        System.out.println("Urmarire pornita");
        while (in.hasNextLine()) {
            String line = in.nextLine().trim();
            if (line.isEmpty()) continue;
            String[] w = line.split("\\s+");
            try {
                switch (w[0]) {
                    case "iesire" -> { System.out.println("La revedere"); return; }
                    case "trimite" -> {
                        if (w.length != 6) throw new IllegalArgumentException("Folosire: trimite <id> <din> <spre> <kg> <zi>");
                        if (parcels.containsKey(w[1])) { System.out.println(w[1] + " exista deja"); break; }
                        double kg = Double.parseDouble(w[4]);
                        int day = Integer.parseInt(w[5]);
                        if (kg <= 0 || kg > 30) { System.out.println("Coletele cantaresc peste 0 si cel mult 30 kg"); break; }
                        if (w[2].equals(w[3])) { System.out.println("Un colet merge in alt oras"); break; }
                        Parcel p = new Parcel(w[1], w[2], w[3], kg, day);
                        parcels.put(p.id, p);
                        p.log(day, "inregistrat in " + p.from);
                        System.out.println(p.id + ": din " + p.from + " spre " + p.to + ", " + w[4] + " kg, " + money(p.price));
                    }
                    case "scaneaza" -> {
                        if (w.length < 4) throw new IllegalArgumentException("Folosire: scaneaza <id> <eveniment> <zi> [loc]");
                        Parcel p = parcel(w[1]);
                        String event = w[2];
                        int day = Integer.parseInt(w[3]);
                        String place = w.length > 4 ? w[4] : null;
                        Status next = switch (event) {
                            case "plecare" -> p.status == Status.REGISTERED || p.status == Status.AT_DEPOT ? Status.IN_TRANSIT : null;
                            case "sosire" -> p.status == Status.IN_TRANSIT ? Status.AT_DEPOT : null;
                            case "livrare" -> p.status == Status.AT_DEPOT && p.place.equals(p.to) ? Status.OUT_FOR_DELIVERY : null;
                            case "predare", "esec" -> p.status == Status.OUT_FOR_DELIVERY ? Status.DELIVERED : null;
                            default -> throw new IllegalArgumentException("Evenimentele sunt plecare, sosire, livrare, predare si esec");
                        };
                        if (event.equals("sosire") && place == null) throw new IllegalArgumentException("Folosire: scaneaza <id> sosire <zi> <loc>");
                        if (next == null) { System.out.println(p.id + " e " + p.status.text + (p.status == Status.AT_DEPOT ? " in " + p.place : "") + ", nu poate " + ACTION.get(event)); break; }
                        switch (event) {
                            case "plecare" -> { p.status = next; p.log(day, "a plecat din " + p.place); System.out.println(p.id + " a plecat din " + p.place); }
                            case "sosire" -> { p.status = next; p.place = place; p.log(day, "a ajuns in " + place); System.out.println(p.id + " a ajuns in " + place); }
                            case "livrare" -> { p.status = next; p.log(day, "a iesit la livrare"); System.out.println(p.id + " a iesit la livrare"); }
                            case "predare" -> { p.status = Status.DELIVERED; p.deliveredDay = day; p.log(day, "livrat"); System.out.println(p.id + " a fost livrat in ziua " + day); }
                            case "esec" -> {
                                p.failed++;
                                if (p.failed == 3) {
                                    p.status = Status.RETURNED;
                                    p.log(day, "a treia livrare ratata, returnat expeditorului");
                                    System.out.println(p.id + ": a treia livrare ratata, inapoi la " + p.from);
                                } else {
                                    p.status = Status.AT_DEPOT;
                                    p.log(day, "nimeni acasa");
                                    System.out.println(p.id + ": nimeni acasa, incercarea " + p.failed + " din 3");
                                }
                            }
                        }
                    }
                    case "urmareste" -> {
                        if (w.length != 2) throw new IllegalArgumentException("Folosire: urmareste <id>");
                        Parcel p = parcel(w[1]);
                        System.out.println(p.id + " e " + p.status.text);
                        for (String h : p.history) System.out.println("  " + h);
                    }
                    case "depozit" -> {
                        if (w.length != 2) throw new IllegalArgumentException("Folosire: depozit <oras>");
                        List<String> here = new ArrayList<>();
                        for (Parcel p : parcels.values())
                            if ((p.status == Status.AT_DEPOT || p.status == Status.REGISTERED) && p.place.equals(w[1])) here.add(p.id);
                        Collections.sort(here);
                        System.out.println(here.isEmpty() ? "Nimic in " + w[1] : w[1] + ": " + String.join(", ", here));
                    }
                    case "intarziate" -> {
                        if (w.length != 2) throw new IllegalArgumentException("Folosire: intarziate <zi>");
                        int day = Integer.parseInt(w[1]);
                        boolean any = false;
                        for (Parcel p : parcels.values())
                            if (p.status != Status.DELIVERED && p.status != Status.RETURNED && day - p.day > 3) {
                                System.out.println(p.id + " trimis in ziua " + p.day + ", " + p.status.text);
                                any = true;
                            }
                        if (!any) System.out.println("Nimic intarziat in ziua " + day);
                    }
                    case "raport" -> {
                        Map<Status, Integer> count = new EnumMap<>(Status.class);
                        double money = 0; int delivered = 0, days = 0;
                        for (Parcel p : parcels.values()) {
                            count.merge(p.status, 1, Integer::sum);
                            money += p.price;
                            if (p.status == Status.DELIVERED) { delivered++; days += p.deliveredDay - p.day; }
                        }
                        for (Status s : Status.values()) if (count.containsKey(s)) System.out.println(s.text + ": " + count.get(s));
                        System.out.println("Taxe postale: " + money(money));
                        System.out.println(delivered == 0 ? "Timp mediu de livrare: niciunul" : String.format("Timp mediu de livrare: %.1f zile", (double) days / delivered));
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
