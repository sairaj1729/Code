import java.util.Scanner;
public class App {
    static int checksparse(int[][] mat){
        int cnt=0;
        for(int i=0; i<mat.length; i++) {
            for(int j=0; j<mat[0].length; j++) {
                if(mat[i][j] != 0)
                    cnt++;
            }
        }
        return cnt;
    }
    static void sparsematdisplay(int[][] mat, int cnt){
        int Spmatrix[][] = new int[3][cnt];
        int k=0;
        for(int i=0; i<mat.length; i++) {
            for(int j=0; j<mat[0].length; j++) {
                if(mat[i][j] != 0) {
                    Spmatrix[0][k] = i;
                    Spmatrix[1][k] = j;
                    Spmatrix[2][k] = mat[i][j];
                    k++;
                }
            }
        }
        System.out.println("\nElements of Sparse matrix are:");
        for(int i=0; i<3; i++) {
            System.out.println();
            for(int j=0; j<cnt; j++) {
                System.out.print("\t" +  Spmatrix[i][j]);        
            }
        }   
    }
    
    
    public static void main(String[] args) {
        Scanner sc=new Scanner(System.in);
        System.out.println("Enter number of rows:");
        int row=sc.nextInt();
        System.out.println("Enter number of cols:");
        int col=sc.nextInt();
        int[][] arr= new int[row][col];
        System.out.println("Enter Elements rowwise: ");
        for (int i = 0; i < row; i++) {
            for (int j = 0; j < col; j++) {
                arr[i][j]=sc.nextInt();
            }
        }
        // printing
        for (int i = 0; i < row; i++) {
            for (int j = 0; j < col; j++) {
                System.out.print(arr[i][j]+ " ");
            }
            System.out.println();
        }

        sparsematdisplay(arr, checksparse(arr));

        
        

        
    }
}
