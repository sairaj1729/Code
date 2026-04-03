#include<iostream>
using namespace std;

int firstOcr(int arr[], int size , int key){
  int start=0;
  int end=size-1;
  int mid=start + (end-start)/2;
  int ans=-1;
  while (start<=end)
  {
    if (arr[mid]==key)
    {
       ans=mid;
       end=mid-1;
    }
    // For Moving right from mid
    else if (key>arr[mid])
    {
       start=mid+1;
    }
    // For moving left from mid
    else
    {
        end=mid-1;
    }
    mid=start + (end-start)/2;
    
  }
  return ans;
  
}
int lastOcr(int arr[], int size , int key){
  int start=0;
  int end=size-1;
  int mid=start + (end-start)/2;
  int ans=-1;
  while (start<=end)
  {
    if (arr[mid]==key)
    {
       ans=mid;
       start=mid+1;
    }
    // For Moving right from mid
    else if (key>arr[mid])
    {
       start=mid+1;
    }
    // For moving left from mid
    else
    {
        end=mid-1;
    }
    mid=start + (end-start)/2;
    
  }
  return ans;
  
}

int main(){
    int arr1[9]={1,2,2,3,3,3,3,3,46};
   cout << "First Occcurence of key is at index: " << firstOcr(arr1, 9, 3) << endl;
   cout << "Last Occcurence of key is at index: " << lastOcr(arr1, 9, 3) << endl;
   return 0;
}