#include <iostream>
#include <vector>
#include <string>
#include<unordered_map>

using namespace std;
void print(vector<vector<int>>& matrix){
    int m=matrix.size();
    int n=matrix[0].size();
    
    for(int i=0;i<m;i++){
        for(int j=0;j<n;j++){
            cout << matrix[i][j] << " ";
        }
        cout << endl;
    }
}

int solve(vector<int>& arr) {
    unordered_map<int,int> freq;

    for(int x : arr) freq[x]++;

    int ans = -1;

    // check repeating elements
    for(auto it : freq){
        if(it.second >= 2){
            ans = max(ans, it.first * it.second);
        }
    }

    // if no repeating element
    if(ans == -1) return arr[0];

    return ans;
}


int largestSubmatrix(vector<vector<int>>& matrix) {
        int m=matrix.size();
        int n=matrix[0].size();;
        vector<vector<int>> ones(m,vector<int>(n,0));
        int cnt=0;
        for(int i=0;i<n;i++){
            for(int j=0;j<m;j++){
                if(matrix[j][i]==1) cnt++;
                else cnt=0;
                ones[j][i]=cnt;
            }
            cnt=0;
        }  
        print(ones);
        int maxi=0;
        for(auto num:ones){
            maxi=max(maxi,solve(num));
        }

        return maxi;
    }
    
int main() {
    vector<vector<int>> matrix= {{0,0,1,0,0,1}};
    cout<< largestSubmatrix(matrix) ;
    return 0;
}