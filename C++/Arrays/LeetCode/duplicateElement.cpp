#include<iostream>
using namespace std;

int duplicate(int num[], int size) {
    int ans = 0;

    // XOR of all elements
    for (int i = 0; i < size; i++) {
        ans ^= num[i];
    }

    // XOR with the same elements which does not include the duplicate element
    for (int i = 1; i < size; i++) {
        ans ^= i;
    }

    return ans;
}

int main() {
    int arr[5];

    cout << "Enter size: ";
    int size;
    cin >> size;

    for (int i = 0; i < size; i++) {
        cout << "Enter element of index " << i << ": ";
        cin >> arr[i];
    }
       
    cout << "The duplicate element in the array is: " << duplicate(arr , size) << endl;

    return 0;
}
