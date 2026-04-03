#include <iostream>
#include <vector>

using namespace std;

void rotate(vector<int>& nums, int k) {
    vector<int> temp(nums.size());
    for(int i = 0; i < nums.size(); i++) {
        temp[(i + k) % nums.size()] = nums[i];
    }
    nums = temp;
}

int main() {
    vector<int> nums = {1, 2, 3, 4, 5};
    int k = 2;

    cout << "Original array: ";
    for (int num : nums) {
        cout << num << " ";
    }
    cout << endl;

    rotate(nums, k);

    cout << "Array after rotation by " << k << " steps: ";
    for (int num : nums) {
        cout << num << " ";
    }
    cout << endl;

    return 0;
}
