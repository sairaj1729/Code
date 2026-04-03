#include<iostream>
using namespace std;
   void reverse(string& s,int i,int j){
    if (i>j) return;

    swap(s[i],s[j]);
     reverse(s,++i,--j);
    
    }
int main(){
    string s="sairaj";
    reverse(s,0,s.length()-1);
    cout << "Reversed String: " << s << endl;
return 0;
}