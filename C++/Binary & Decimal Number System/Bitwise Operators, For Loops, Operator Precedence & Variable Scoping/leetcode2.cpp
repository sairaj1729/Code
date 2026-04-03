#include <iostream>
using namespace std;
int main()
{
    cout << "Enter Binary Number :";
    int n;
    cin >> n;
    
    int count=0;
    while(n!=0){
        if(n&1){
            count++;
        }
       n= n >> 1;
    }
    cout << "Total number of 1's are: " << count << endl;
}