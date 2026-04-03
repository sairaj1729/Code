#include<iostream>
using namespace std;

 long long int sqrt(int x){
        int s=0;
        int e=x;
       long long int mid= s + (e-s)/2;
        int ans=-1;
        while(e>=s){
          long long int result=mid*mid;
            if(result==x)
            return mid;
            if(result>x){
                e=mid-1;
            }
            else{
                s=mid+1;
                ans=mid;

            }
            mid= s + (e-s)/2;
        }
        return ans;
    }
    double morePrecision(int n, int precision, int tempsol){
          double factor=1;
          double ans= tempsol;
          for (double i = 0; i < precision ; i++)
          {
            factor=factor/10;
            for (double j=ans; j*j < n; j=j+factor)
            {
                ans =j;
            }
            
          }
          return ans;

    }
 

int main(){
    int n;
    cout << "Enter number: " << endl;
    cin >> n;
    int tempSol= sqrt(n);

    cout <<"Square root of given number is: " << sqrt(n) << endl;
    cout <<"Exact Square root of given number is: " << morePrecision(n ,3, tempSol) << endl;
   
   return 0;
}