public class App {
    public static void BubbleSort(int[] arr){
        int n=arr.length;
        int temp=0;
      
        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n-i-1; j++) {
                if (arr[j]>arr[j+1]) {
                    temp=arr[j];
                    arr[j]=arr[j+1];
                    arr[j+1]=temp;
                 
                   
                }
            
             
            }
           
        }
    }
    public static void InsertionSort(int[] arr){
        for (int i = 1; i < arr.length; i++) {
            int key=arr[i];
            int j= i-1;
            while (j>=0 && arr[j]> key) {
                arr[j+1]=arr[j];
                j--;
            }
            arr[j+1]=key;
        }
    }
    public static void main(String[] args) throws Exception {
        int[] arr={23,3,6,1,9,12,45,0};
        InsertionSort(arr);
        System.out.println();
        System.out.println("After sorting");
        for (int i = 0; i < arr.length; i++) {
            System.out.print(arr[i]+" ");     
        }
    }
}
