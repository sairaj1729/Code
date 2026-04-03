#include<iostream>
using namespace std;

int getMax(int num[], int size){

    int maxi= INT8_MIN;
  for (int i = 0; i < size; i++)
  {
    // if(num[i] > maxi){
    //     maxi=num[i];
    // }
    maxi=max(maxi , num[i]);
  }
  cout << "Maximum Number is the array is "<< maxi << endl;

}
int getMin(int num[], int size){

    int mini= INT8_MAX;
  for (int i = 0; i < size; i++)
  {
    // if(num[i] < mini){
    //     mini=num[i];
    // }
      mini=min(mini , num[i]);
  }
  cout << "Minimum Number is the array is "<< mini << endl;

}



int main(){
    
    int arr[5];
    int size;
    
    cout << "Enter size " ;
    cin >> size;
    
 for (int  i = 0; i <size ; i++)
 {
   cout << "Enter element of index "  << i << " ";
   cin >> arr[i];
 }
 
getMax(arr, size);
getMin(arr, size);

}
