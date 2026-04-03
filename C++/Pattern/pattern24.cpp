#include <iostream>
using namespace std;
int main()
{
    int n;
    cin >> n;
    int i = 1;
    while (i <= n)
    {
        int j = 1;

        while (j <= (n - i + 1))
        {
            cout << j << " ";
            j++;
        }

        int star1 = i - 1;
        while (star1 > 0)
        {
            cout << "*" << " ";
            star1--;
        }
        int star2 = i-1;
        while (star2 > 0)
        {
            cout << "*" << " ";
            star2--;
        }
    
        int z = n - i+1;
        while (z >= 1)
        {
            cout << z << " ";
            z--;
        }

        cout << endl;
        i++;
    }
}