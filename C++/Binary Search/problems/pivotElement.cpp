#include<iostream>
using namespace std;

int pivotElement(int arr[], int size ){
  int start=0;
  int end=size-1;
  int mid=start + (end-start)/2;

  while (start<end){
    if (arr[mid] >= arr[0])
    {
        start=mid+1;
    }
    else {
        end=mid;
    }
    mid=start + (end-start)/2;
  }
  return arr[start];
  
  
}

int main(){
    int arr[8]={9,10,11,12,3,4,5,6};
   cout << "The pivot element in given array is: " << pivotElement(arr,8) << endl;
   return 0;
}