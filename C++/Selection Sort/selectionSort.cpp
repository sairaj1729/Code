#include <bits/stdc++.h>
#include <vector>
#include <algorithm>

using namespace std;

void selectionSort(vector<int>& arr, int n) {
    for (int i = 0; i < n - 1; i++) {
        int minIndex = i;
        for (int j = i + 1; j < n; j++) {
            if (arr[j] < arr[minIndex]) {
                minIndex = j;
            }
        }
        swap(arr[minIndex], arr[i]);
    }
}

int main() {
    // Example usage
    vector<int> myVector = {64, 25, 12, 22, 11};
    int n = myVector.size();

    selectionSort(myVector, n);

    // Display the sorted vector
    for (int i = 0; i < n; i++) {
        cout << myVector[i] << " ";
    }

    return 0;
}
