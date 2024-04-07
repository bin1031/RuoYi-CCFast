package bp.tools;

import org.mindrot.jbcrypt.BCrypt;

public class BCryptUtils {
    /**
     * 加密
     */
    public static String hashpw(String str) {
        return BCrypt.hashpw(str, BCrypt.gensalt(12));
    }

    /**
     * 校验
     */
    public static Boolean checkpw(String password, String hashpw) {
        try{
            return BCrypt.checkpw(password, hashpw);
        }catch (Exception e){
            return false;
        }
    }

    public static void main(String[] args) {
         System.out.println(hashpw("123"));
        System.out.println(checkpw("123", "$2a$12$YFqNOCfUfjR24f7P9tU9Qu1ULmZt2mD0NBx9WEIphoQoHOugcgPsi"));
    }
}
