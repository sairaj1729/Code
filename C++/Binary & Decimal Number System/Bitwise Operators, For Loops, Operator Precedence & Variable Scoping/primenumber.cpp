#include <iostream>
using namespace std;
int main()
{
    cout << "Enter Number :";
    int n;
    cin >> n;

    bool isPrime = 1;
    for (int i = 2; i < n; i++)
    {

        if (n % i == 0)
        {

            isPrime = 0;
            break;
        }
    }
    if (isPrime == 0)
    {
        cout << " Number is Not Prime " << endl;
    }
    else
    {
        cout << " Number is Prime " << endl;
    }
}
