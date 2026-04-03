#include <iostream>
using namespace std;
int main()
{
    cout << "Enter Number :";
    int n;
    cin >> n;

    int product=1, sum=0;
     while (n != 0)
     {
       int digit=n%10;
       sum=sum+digit;
       product=product*digit;
       n=n/10;
     }
     int answer= product - sum;
     cout << "Answer is " << answer << endl;
    
   
}
