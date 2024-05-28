package bp.demo;

import java.util.regex.Pattern;

public class DemoMain {
    public static void main(String[] args) {
        String p="ggT2267811111111111#";
        System.out.println(t1(p));
    }


    public static boolean t1(String password) {
        String pattern = "^(?=.*[a-z])(?=.*[A-Z])(?=.*\\d).{8,20}$";
            return  Pattern.matches(pattern, password);
    }
}
