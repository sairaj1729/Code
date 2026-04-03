#include<iostream>
using namespace std;

 void findUniqueElement(int arr[], int size){
  
    int ans=0;
     for (int i = 0; i < size; i++)
     {  
       ans=ans^ arr[i];

           }
     cout << "Unique element is " << ans << endl;
 }


int main(){
   
   
    int arr1[]={1,2,13,2,1};
    
    findUniqueElement(arr1,5 );
   
}