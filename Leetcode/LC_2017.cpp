#include <iostream>
#include <vector>
#include <string>

using namespace std;
void print(vector<long long> &nums){
    for(int i=0;i<nums.size();i++){
        cout << nums[i] << " ";
    }
    cout << endl;
}

long long gridGame(vector<vector<int>>& grid) {
        int n=grid[0].size();
        vector<long long> topSuffix(n,0);
        vector<long long> bottomPrefix(n,0);


        // to roww suffix
        topSuffix[n-1] = grid[0][n-1];
        for(int i = n-2; i >= 0; i--){
            topSuffix[i] = grid[0][i] + topSuffix[i+1];
        }

        // bottom prefix sum
        bottomPrefix[0] = grid[1][0];
        for(int i = 1; i < n; i++){
            bottomPrefix[i] = grid[1][i] + bottomPrefix[i-1];
        }

        // long long ans = LLONG_MAX;
        // for(int i=0;i<n;i++){
            
        // }


        print(topSuffix);
        print(bottomPrefix);
        return 0;
    }

int main() {
    
    vector<vector<int>> nums={{2,5,4},{1,5,1}};

    gridGame(nums);
    return 0;
}