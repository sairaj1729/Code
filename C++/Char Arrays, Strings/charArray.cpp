#include<iostream>
using namespace std;

char toLowerCase(char ch){
    if(ch>='a' && ch<='z'){
        return ch;
    }
    else{
        char temp= ch- 'A' + 'a';
        return temp;
    }
}

bool checkPalimdrome(char name[], int n){
    int s=0;
    int e=n-1;
    while (s<=e)
    {
         if (toLowerCase(name[s]) != toLowerCase(name[e]))
    {
        return 0;
    }
    else{
        s++;
        e--;
    }
    }
    
   return 1;
    
}

void reverse(char name[], int n){
    int s=0;
    int e=n-1;
    while (s<e)
    {
        swap(name[s++],name[e--]);
    }
    
}

int getLength(char name[]){
    int count=0;
    for (int i = 0; i < name[i] != '\0'; i++)
    {
       count++;
    }
    return count;
}


int main(){
    char name[20];
    cout<< "Enter your name: " ;
    cin >> name;
    // name[2]= '\0';
    cout << "your name is " << name << endl;
    int len=getLength(name);
    cout << "Length of the string is: " << len << endl;
    // reverse(name, len);
    // cout << "Reverse name is " << name << endl;
    cout << "Palindrome or not-> " << checkPalimdrome(name,len) <<endl;
    // cout << "Lowercase-> " << toLowerCase('A') <<endl;
return 0;
}