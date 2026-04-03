#include<iostream>
using namespace std;
int main(){
    int num=2;
    switch (num)
    {
    case 1: cout << "This is " << num << endl;
        continue;
    case 2: cout << "This is " << num << endl;
        break;
    case 3: cout << "This is " << num << endl;
        break;
    
    default: cout << "This is Default Case" << endl;
        break;
    }
}