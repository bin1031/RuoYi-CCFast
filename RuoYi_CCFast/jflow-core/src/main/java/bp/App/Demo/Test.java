package bp.App.Demo;

import bp.da.DBAccess;
import bp.da.DataType;
import bp.difference.SystemConfig;
import bp.tools.MD5Utill;

public class Test {


    public static void main(String[] args) {
        md5log();
//        encodeSign();
    }

    //登录接口（Port_Login）privateKey的获取
    private  static void md5log(){
        String str = "admin" +  DataType.getCurrentDateByFormart("yyyy_MM_dd")+ "123";
        System.out.println(str);
        String val =  DBAccess.GenerMD5(str);
        String val2 = "admin" +  DBAccess.GenerMD5(str);
        System.out.println(val2);
    }

    //单点登录，加签 SSOSign
    private static void encodeSign(){
           String User="admin";
           Long timestamp=System.currentTimeMillis();
            //加密key,双方定义好
            String localKey = "DiGuaDiGua,IamCCBPM";
            //获取当前分钟数
            String signStr = User + "_" + timestamp;
            String signMD5 = MD5Utill.HmacMd5Encode(signStr, localKey);
            System.out.println(timestamp);
            System.out.println(signMD5);

    }
}
