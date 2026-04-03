#include <iostream>
using namespace std;

int set(int x)
{
    int set = 0;
    while (x != 0)
    {
        if ((x & 1) == 1)
        {
            set++;
        }
        x = x >> 1;
    }
    return set;
}

int noOfSet(int a, int b)
{
    return set(a) + set(b);
}

int main()
{
    int a, b;
    cout << "Enter first number: " << endl;
    cin >> a;
    cout << "Enter second number: " << endl;
    cin >> b;
    int ans = noOfSet(a, b);
    cout << "Sum of total number of set bits in " << a << "and " << b << "are " << ans << endl;
}
