#include<iostream>
#include<array>
using namespace std;
int main(){
    int basic[]={1,2,3};

    array<int,4> arr={1,2,3,4};
    int size= arr.size();
    cout << "Empty or not: "<< arr.empty()<< endl;
    for (int i = 0; i < size; i++)
    {
        cout << arr[i] << endl;
    }
    cout << "First Element is: " << arr.front()<< endl;
    cout << "Last Element is: " << arr.back()<< endl;
    cout << "Element at second position is: " << arr.at(2) << endl;
return 0;
}