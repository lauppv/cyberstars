class Solution {
    // cables[i] is the cable on line i, an array {u, v}.
    static int extraCable(int[][] cables) {
        int[] degree = new int[cables.length];
        for (int[] cable : cables) {
            degree[cable[0]]++;
            degree[cable[1]]++;
        }
        // a cable whose towers both have another cable looks like a circle cable
        for (int i = cables.length - 1; i >= 0; i--) {
            if (degree[cables[i][0]] >= 2 && degree[cables[i][1]] >= 2) {
                return i;
            }
        }
        return -1;
    }
}
