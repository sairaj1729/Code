#include <iostream>
#include <vector>
#include <string>

using namespace std;

 vector<int> platesBetweenCandles(string s, vector<vector<int>>& queries) {
        int n=s.size();
        vector<int> prefix(n,0);
        vector<int> left(n,-1);
        vector<int> right(n,-1);

        // prefix sum of *plates
        int plates=0;
        for(int i=0;i<n;i++){
            if(s[i]=='*') plates++;
            prefix[i]=plates;
        }


        // nearest left candle
        int last=-1;
        for(int i=0;i<n;i++){
            if(s[i]=='|') last=i;
            left[i]=last;
        }
        // nearest RIGHT candle
        last=-1;
        for(int i=n-1;i>=0;i--){
            if(s[i]=='|') last=i;
            right[i]=last;
        }

        vector<int> ans;

        for(auto q:queries) {
            int l=q[0];
            int r=q[1];

            int start=right[l];
            int end=left[r];
            

            if(start==-1 || end==-1 || start>=end){
                ans.push_back(0);
            }
            else{
                ans.push_back(prefix[end] - prefix[start]);
            }
        }
        return ans;
 }

int main() {
    string s = "***|**|*****|**||**|*";
    vector<vector<int>> queries = {{1,17},{4,5},{14,17},{5,11},{15,16}};
    
    vector<int> ans=platesBetweenCandles(s,queries);
    for(int num: ans){
        cout << num << " ";
    }
    return 0;
}