package bp.demo;

import java.util.regex.Pattern;

public class DemoMain {
    public static void main(String[] args) {
        String a="10.00";
//      int b=  Integer.parseInt(a);
      int c= (int) Double.parseDouble(a);
        System.out.println(c);
    }


    public static boolean t1(String password) {
        String pattern = "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d).{8,20}$";
            return  Pattern.matches(pattern, password);
    }
}
