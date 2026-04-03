#include<iostream>
using namespace std;

int sum(int num[], int size){

    int sum= 0;
  for (int i = 0; i < size; i++)
  {
   sum= sum+ num[i];
  }
  cout << "Sum of all element of array is "<< sum << endl;
}

int main(){
    
    int arr[5];
    
    cout << "Enter size " ;
    int size;
    cin >> size;
    
 for (int  i = 0; i <size ; i++)
 {
   cout << "Enter element of index "  << i << " ";
   cin >> arr[i];
 }
 
sum(arr , size);

}
