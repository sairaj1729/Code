#include <iostream>
using namespace std;
bool linearSearch(int arr[], int s,int e,int key)
{

    if (s>e)
    {
        return false;
    }
    int mid=s+(e-s)/2;
    if (arr[mid] == key)
    {
        return true;
    }
    else if(arr[mid]<key){
        return linearSearch(arr,mid+1,e, key);
    }
    else{
       return linearSearch(arr,s,mid-1, key);
    }
}
int main()
{
    int arr[5] = {5, 1, 2, 3, 4};
    int size = 5;
    int key = 6;
    int start=0;
    int end=5;
    bool ans = linearSearch(arr, start,end,key);

    if (ans)
    {
        cout << "PRESENT" << endl;
    }
    else
    {
        cout << "ABSENT" << endl;
    }

    return 0;
}