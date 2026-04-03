#include<iostream>
using namespace std;
   bool isPalindrome(string& s,int i,int j){
    if (i>j) return true;
    if (s[i]!=s[j]){
       return false; 
    }
    
    return isPalindrome(s,++i,--j);
    }
int main(){
    string s="saiias";
    bool is=isPalindrome(s,0,s.length()-1);
    if (is){
        cout<< s << " is palindrome" << endl;
    }
    else{
        cout<< s << " is not a palindrome" << endl;
    }
    
return 0;
}