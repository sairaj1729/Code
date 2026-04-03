import java.util.Stack;
public class infixtoprefix {

    // check is operator
    public boolean isOprator(char ch){
        return ch=='+' || ch=='-' || ch=='*' || ch=='/' || ch=='^';
    }

    // check precidence
    public int precedence(char ch){
        switch (ch) {
            case '+':
            case '-':
                return 1;
            
            case '*':
            case '/':
                return 2;
            
            case '^':
                return 3;
                
        
            default:
                return -1;
        }
    }

    // to covert infix to postfix
    public String inToPost(String expresion){
        Stack<Character> stack=new Stack<>();
        StringBuilder postfix=new StringBuilder();

        // travesiong each character
        for(int i=0;i<expresion.length();i++){
            char ch=expresion.charAt(i);
            // if character is letter or digit append it the result
            if(Character.isLetterOrDigit(ch)){
                // append to postfix
                postfix.append(ch);
            }


            // if ch=( push onto stack
            else if (ch=='(') {
                stack.push(ch);
            }

            else if(ch==')'){
                while (!stack.isEmpty() && stack.peek()!='(') {
                    postfix.append(stack.pop());
                }
                stack.pop();
            }

            else if (isOprator(ch)) {
                while (!stack.isEmpty() && precedence(stack.peek()) >= precedence(ch)) {
                    postfix.append(stack.pop());
                }
                stack.push(ch);
            }


            
        }
        
        
        while (!stack.empty()) {
            postfix.append(stack.pop());
        }



        return postfix.toString();
    }

    public static void main(String[] args) {
        infixtoprefix coversion=new infixtoprefix();
        String infix= "a+b*(c^d-e)^(f+g*h)-i";
        String postfix=coversion.inToPost(infix);

        System.out.println(postfix);
    }
}
