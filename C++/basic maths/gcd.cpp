#include<iostream>
using namespace std;
int gcd(int a,int b){
    if (a==0) return b;
    if (b==0) return a;

    while (a!=b)
    {
        if (a>b)
        {
            a=a-b;
        }
        else{
            b=b-a;
        }
    }
    return a;
}

int main(){
    int a,b;
    cout <<"Enter First number:" ;
    cin >> a;
    cout <<"Enter Second number:" ;
    cin >> b;

    cout << "GCD of " << a << " & " <<b << " is " << gcd(a,b) << endl;
    return 0;
}