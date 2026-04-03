import java.util.*;

public class linkListusingCollection {
    public static void main(String args[]){
   	   
    LinkedList<String>list=new LinkedList<String>(); 
    LinkedList<Integer>num=new LinkedList<Integer>();
    
    list.add("is");
  
    list.addFirst("This");
    
    list.addLast("SLL");
    
    list.add("test");
    
    System.out.println(list);
    
    System.out.println(list.size());
    
    list.add("Program");  
    
    for(int i=0;i< list.size();i++)
    {
    	System.out.print(list.get(i)+ "->");
    }
    System.out.print("null");
   
    list.remove(2);
    System.out.println("\n" + list);
    
    list.remove();
    System.out.println("\n" + list);
    
    list.remove();
    System.out.println("\n" + list);
    
    list.remove();
    System.out.println("\n" + list);
    
    list.remove();
    System.out.println("\n" + list);
    
    
    
    }
  }
    