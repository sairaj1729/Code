#include<iostream>
using namespace std;

int peakElement(int arr[], int size ){
  int start=0;
  int end=size-1;
  int mid=start + (end-start)/2;

  while (start<end){
    if (arr[mid] < arr[mid+1])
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
    int arr[8]={1,2,3,4,25,3,2,1};
   cout << "The peak element in given array is: " << peakElement(arr,8) << endl;
   return 0;
}