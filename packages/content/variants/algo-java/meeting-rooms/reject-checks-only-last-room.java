import java.io.*;
import java.util.*;

class Meeting {
    int start;
    int end;

    Meeting(int start, int end) {
        this.start = start;
        this.end = end;
    }
}

public class Main {
    public static void main(String[] args) throws IOException {
        BufferedReader in = new BufferedReader(new InputStreamReader(System.in));
        int n = Integer.parseInt(in.readLine().trim());
        Meeting[] m = new Meeting[n];
        for (int i = 0; i < n; i++) {
            StringTokenizer st = new StringTokenizer(in.readLine());
            m[i] = new Meeting(Integer.parseInt(st.nextToken()), Integer.parseInt(st.nextToken()));
        }
        Arrays.sort(m, (a, b) -> Integer.compare(a.start, b.start));
        int rooms = 0;
        int lastEnd = -1;
        for (Meeting x : m) {
            // only compares with the meeting just before
            if (lastEnd == -1 || x.start < lastEnd) rooms++;
            lastEnd = x.end;
        }
        System.out.println(rooms);
    }
}
