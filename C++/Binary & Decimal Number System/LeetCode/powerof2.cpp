#include<iostream>
#include<math.h>
using namespace std;

int main() {
    cout << "Enter Number: ";
    int n;
    cin >> n;

    bool isPowerOf2 = false;

    for (int i = 0; i <= 30; i++) {
        int ans = pow(2, i);
        if (ans == n) {
            isPowerOf2 = true;
            break;
        }
    }

    if (isPowerOf2) {
        cout << "True" << endl;
    } else {
        cout << "False" << endl;
    }

    return 0;
}
