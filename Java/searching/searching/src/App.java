public class App {
    public static int Linearsearch(int[] arr,int target){
        for (int i = 0; i < arr.length; i++) {
            if (arr[i]==target) {
                return i;
            }
        }
        return -1;
    }
    public static int BinarySearch(int[] arr,int target){
        int s=0;
        int e=arr.length;
        int mid=s+e/2;
        while (s<e) {
            if (arr[mid]==target) {
                return mid;
            }
            else if(arr[mid]>target){
                e=e-1;
            }
            else if (arr[mid]<target) {
                s=s+1;
                
            }
            mid=s+e/2;
        }
        for (int i = 0; i < arr.length; i++) {
            if (arr[i]==target) {
                return i;
            }
        }
        return -1;
    }    public static void main(String[] args) throws Exception {
        int[] arr={10,2,3,4,5,6};
        int target=3;
        if (BinarySearch(arr,target)==-1) {
            System.out.println("Target not found");
        }
        else{
            System.out.println("Target found at index:" +BinarySearch(arr,target));

        }
    }
}
