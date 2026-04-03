#include <iostream>
#include <vector>
#include <string>
#include <map>
using namespace std;
map<vector<string>,bool>mp;
void solve(string s , int i,vector<string> curr){
    if(s.length() == i){
        mp[curr] = true;
        return;
    } 
    string temp = "";
    temp.push_back(s[i]);
    curr.push_back(temp);
    solve(s,i+1,curr);
    curr.pop_back();
    if(i+1 < s.length()){
        temp.push_back(s[i+1]);
        if(stoi(temp) <= 26){
            curr.push_back(temp);
            solve(s,i+2,curr);
            curr.pop_back();
        }
    }
}
int main() {
    string s;
    cin >> s;
    solve(s,0,{});
    cout<<mp.size()<<endl;
    return 0;
}