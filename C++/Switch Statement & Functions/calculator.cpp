#include<iostream>
using namespace std;
int main(){
    int a,b;
    char ch;
    cout << "Enter first number: " ;
    cin >> a;
    cout << "Enter second number: " ;
    cin >> b;
    cout << "Enter operation : " ;
    cin >> ch;

    switch (ch)
    {
    case '+': cout << "Answer is: " << (a+b) << endl;
        break;
    case '-': cout << "Answer is: " << (a-b) << endl;
        break;
    case '*': cout << "Answer is: " << (a*b) << endl;
        break;
    case '/': cout << "Answer is: " << (a/b) << endl;
        break;
    default: cout << "This is Default Case" << endl;
        break;
    }
}