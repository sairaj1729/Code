#include <iostream>
#include <vector>
#include <string>
#include <bits/stdc++.h>
using namespace std;
int maxConsecutiveAnswers(string answerKey, int k) {
        int l=0;
        
        int n=answerKey.size();
        int maxi=INT_MIN;
        int cnt=0;
        for(int r=0;r<n;r++){
            char ch=answerKey[l];
            
            if(answerKey[r]!=ch){   
                cnt++;
            }
            while(cnt>k ){
                l=r;
                cnt--;
            }
            cout << answerKey.substr(l,r-l+ 1) <<endl;
            maxi=max(maxi,r-l+ 1);
        }
        return maxi;

    }

int main() {
    string answerKey = "TTFTTFTT";
    int k = 1;
    // cout << "hello" << endl;
    maxConsecutiveAnswers(answerKey,k);
    return 0;
}