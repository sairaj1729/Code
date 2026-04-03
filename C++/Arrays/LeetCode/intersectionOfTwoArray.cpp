#include<iostream>
#include<vector>
using namespace std;

vector<int> intersection(int arr1[], int arr2[], int n1, int n2) {
    int i = 0, j = 0;
    vector<int> ans;

    while (i < n1 && j < n2) {
        if (arr1[i] == arr2[j]) {
            ans.push_back(arr1[i]);
            i++;
            j++;
        } else if (arr1[i] < arr2[j]) {
            i++;
        } else {
            j++;
        }
    }

    return ans;
    
}

int main() {
    int arr1[5] = {1, 2, 3, 4, 5};
    int arr2[2] = {4, 5};

    int n1 = sizeof(arr1) / sizeof(arr1[0]);
    int n2 = sizeof(arr2) / sizeof(arr2[0]);

    vector<int> result = intersection(arr1, arr2, n1, n2);

    cout << "Intersection: ";
    for (int i = 0; i < result.size(); i++) {
        cout << result[i] << " ";
    }

    return 0;
}




