package bp.demo;

import bp.tools.HttpClientUtil;

import java.util.HashMap;
import java.util.Map;
import java.util.regex.Pattern;

public class DemoMain {
    public static void main(String[] args) {
      String url="";
      Map<String, String> param=new HashMap<>();
      String rst=  HttpClientUtil.doGet1(url,param);
    }


}
