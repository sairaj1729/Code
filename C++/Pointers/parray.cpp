#include<iostream>
using namespace std;
int main(){
   int arr[10]={2,13,114,125,26,};
    cout << &arr << endl;
    cout << &arr[1] << endl;
    cout << 2[arr] << endl;
    cout << *(arr +1) << endl;
    int *ptr=&arr[0];
    cout << ptr << endl;
    cout << *ptr << endl;
    ptr=ptr+1;
    cout << ptr << endl;
}