```java
import java.util.*;

public class Main {
    interface Switchable { void setOn(boolean on); boolean isOn(); }
    interface Dimmable { void dim(int percent); }

    static abstract class Device implements Switchable {
        String name, room; int watts; boolean on; double wh;
        Device(String name, String room, int watts) { this.name = name; this.room = room; this.watts = watts; }
        public void setOn(boolean on) { this.on = on; }
        public boolean isOn() { return on; }
        double power() { return on ? watts : 0; }
        abstract String kind();
        String state() { return on ? "pornit" : "oprit"; }
    }
    static class Light extends Device implements Dimmable {
        int level = 100;
        Light(String n, String r, int w) { super(n, r, w); }
        String kind() { return "lumina"; }
        public void dim(int p) { level = p; }
        double power() { return on ? watts * level / 100.0 : 0; }
        String state() { return on ? "pornit la " + level + "%" : "oprit"; }
    }
    static class Heater extends Device {
        int target = 21;
        Heater(String n, String r, int w) { super(n, r, w); }
        String kind() { return "incalzitor"; }
        String state() { return on ? "pornit, setat la " + target + " C" : "oprit"; }
    }
    static class Plug extends Device {
        Plug(String n, String r, int w) { super(n, r, w); }
        String kind() { return "priza"; }
    }

    static Map<String, Device> devices = new LinkedHashMap<>();
    static List<String> rooms = new ArrayList<>();
    static int minutes = 0;

    static Device device(String name) {
        Device d = devices.get(name);
        if (d == null) throw new IllegalArgumentException("Nu exista dispozitivul " + name);
        return d;
    }

    static void usage(String[] w, int n, String text) {
        if (w.length != n) throw new IllegalArgumentException("Folosire: " + text);
    }

    public static void main(String[] args) {
        Scanner in = new Scanner(System.in);
        int n = Integer.parseInt(in.nextLine().trim());
        for (int i = 0; i < n; i++) {
            String[] p = in.nextLine().trim().split("\\s+");
            int watts = Integer.parseInt(p[3]);
            Device d = switch (p[0]) {
                case "lumina" -> new Light(p[1], p[2], watts);
                case "incalzitor" -> new Heater(p[1], p[2], watts);
                default -> new Plug(p[1], p[2], watts);
            };
            devices.put(d.name, d);
            if (!rooms.contains(d.room)) rooms.add(d.room);
        }
        System.out.println("Dispozitive: " + n + ", camere: " + rooms.size());
        while (in.hasNextLine()) {
            String line = in.nextLine().trim();
            if (line.isEmpty()) continue;
            String[] w = line.split("\\s+");
            try {
                switch (w[0]) {
                    case "iesire" -> { System.out.println("Hub oprit"); return; }
                    case "stare" -> {
                        for (String r : rooms) {
                            System.out.println(r + ":");
                            for (Device d : devices.values())
                                if (d.room.equals(r)) System.out.println("  " + d.name + " (" + d.kind() + "): " + d.state());
                        }
                    }
                    case "porneste", "opreste" -> {
                        usage(w, 2, w[0] + " <dispozitiv>");
                        Device d = device(w[1]);
                        boolean on = w[0].equals("porneste");
                        String done = on ? "pornit" : "oprit";
                        if (d.isOn() == on) System.out.println(d.name + ": deja " + done);
                        else { d.setOn(on); System.out.println(d.name + ": " + done); }
                    }
                    case "intensitate" -> {
                        usage(w, 3, "intensitate <dispozitiv> <procent>");
                        Device d = device(w[1]);
                        int p = Integer.parseInt(w[2]);
                        if (!(d instanceof Dimmable dd)) { System.out.println(d.name + " nu are reglaj de intensitate"); break; }
                        if (p < 10 || p > 100) { System.out.println("Intensitatea luminilor merge de la 10 la 100%"); break; }
                        dd.dim(p);
                        d.setOn(true);
                        System.out.println(d.name + " la " + p + "%");
                    }
                    case "seteaza" -> {
                        usage(w, 3, "seteaza <incalzitor> <temperatura>");
                        Device d = device(w[1]);
                        int t = Integer.parseInt(w[2]);
                        if (!(d instanceof Heater h)) { System.out.println(d.name + " nu are termostat"); break; }
                        if (t < 5 || t > 30) { System.out.println("Incalzitoarele merg de la 5 la 30 C"); break; }
                        h.target = t;
                        System.out.println(d.name + ": setat la " + t + " C");
                    }
                    case "camera" -> {
                        usage(w, 3, "camera <camera> <porneste|opreste>");
                        if (!rooms.contains(w[1])) { System.out.println("Nu exista camera " + w[1]); break; }
                        if (!w[2].equals("porneste") && !w[2].equals("opreste")) throw new IllegalArgumentException("Folosire: camera <camera> <porneste|opreste>");
                        int changed = 0;
                        for (Device d : devices.values())
                            if (d.room.equals(w[1]) && !(d instanceof Plug) && d.isOn() != w[2].equals("porneste")) {
                                d.setOn(w[2].equals("porneste"));
                                changed++;
                            }
                        System.out.println(w[1] + ": dispozitive " + (w[2].equals("porneste") ? "pornite" : "oprite") + ": " + changed);
                    }
                    case "asteapta" -> {
                        usage(w, 2, "asteapta <minute>");
                        int m = Integer.parseInt(w[1]);
                        if (m < 1) throw new IllegalArgumentException("Folosire: asteapta <minute>");
                        double total = 0;
                        for (Device d : devices.values()) {
                            d.wh += d.power() * m / 60.0;
                            total += d.power();
                        }
                        minutes += m;
                        System.out.println(String.format("Dupa %d min, consum %.0f W", m, total));
                    }
                    case "energie" -> {
                        double kwh = 0;
                        Device top = null;
                        for (String r : rooms) {
                            double room = 0;
                            for (Device d : devices.values()) if (d.room.equals(r)) room += d.wh / 1000;
                            kwh += room;
                            System.out.println(String.format("%s: %.2f kWh", r, room));
                        }
                        for (Device d : devices.values()) if (d.wh > 0 && (top == null || d.wh > top.wh)) top = d;
                        System.out.println(String.format("Total: %.2f kWh, %.2f lei", kwh, kwh * 1.2));
                        System.out.println("Cel mai mare consumator: " + (top == null ? "niciunul" : top.name));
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
