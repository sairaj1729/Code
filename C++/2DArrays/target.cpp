#include <iostream>
using namespace std;

bool isPresent(int arr[][4], int target, int row, int col) {
    for (int i = 0; i < row; i++) {
        for (int j = 0; j < col; j++) {
            if (arr[i][j] == target) {
                return true;
            }
        }
    }
    return false;
}

int main() {
    int arr[3][4];
    // taking input
    // row wise
    for (int row = 0; row < 3; row++) {
        for (int col = 0; col < 4; col++) {
            cin >> arr[row][col];
        }
    }
    // column wise
    // for (int col = 0; col < 4; col++)
    // {
    //     for (int row = 0; row < 3; row++)
    //     {
    //         cin >> arr[col][row];
    //     }
    // }
    // printing
    for (int row = 0; row < 3; row++) {
        for (int col = 0; col < 4; col++) {
            cout << arr[row][col] << " ";
        }
        cout << endl;
    }
    cout << "Enter the target: ";
    int target;
    cin >> target;
    if (isPresent(arr, target, 3, 4)) {
        cout << "Target found" << endl;
    } else {
        cout << "Target not found" << endl;
    }

    return 0;
}
