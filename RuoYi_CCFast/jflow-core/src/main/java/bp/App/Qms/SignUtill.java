package bp.App.Qms;

import bp.difference.SystemConfig;
import bp.tools.MD5Utill;

public class SignUtill {

    public  static String encodeSign(String userNo,Long timesNow){

        String localKey = SystemConfig.GetValByKey("PrivateKey", "DiGuaDiGua,IamCCBPM");
        String signStr = userNo + "_" + timesNow;
        String signMD5 = MD5Utill.HmacMd5Encode(signStr, localKey);
        return signMD5;
    }

    /***
     * 单点登录url
     * @param url 前端地址   http://localhost:3000
     * @param doWhat 类型
     * @param frmId  表单id
     * @param userNo 用户编号
     * @return
     */
    public static  String getSSOUrl(String url,String doWhat,String frmId,String userNo){

        Long timesNow = System.currentTimeMillis();
        String sign=encodeSign(userNo,timesNow);
        String ssoUrl=url+"/#SSOSign?User="+userNo+"&timestamp="+timesNow+"&sign="+sign+"&DoWhat="+doWhat+"&FrmID="+frmId;
        return  ssoUrl;
    }
}
