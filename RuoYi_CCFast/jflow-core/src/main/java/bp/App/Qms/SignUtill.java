package bp.App.Qms;

import bp.difference.SystemConfig;
import bp.tools.MD5Utill;
import bp.wf.Node;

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
    public static  String getSSOUrl(String url, String doWhat, String frmId, String userNo, String WorkID, String FID, String NodeID, String FK_Flow){

        Long timesNow = System.currentTimeMillis();
        String sign=encodeSign(userNo,timesNow);
        String ssoUrl=url+"/#/SSOSign?User="+userNo+"&timestamp="+timesNow+"&sign="+sign+"&DoWhat="+doWhat+"&FrmID="+
                frmId+"&WorkID="+WorkID+"&FID="+FID+"&NodeID="+ NodeID+"&FK_Node="+NodeID+"&FK_Flow="+FK_Flow;
        return  ssoUrl;
    }

    /***
     * 打开实体详情页面
     * @param url
     * @param frmId
     * @param userNo
     * @param pkVal
     * @return
     */
    public static  String getSSOUrlEn(String url, String frmId, String userNo, String pkVal){

        Long timesNow = System.currentTimeMillis();
        String sign=encodeSign(userNo,timesNow);
        String ssoUrl=url+"/#/SSOSign?User="+userNo+"&timestamp="+timesNow+"&sign="+sign+"&DoWhat=En"+"&EnName="+
                frmId+"&PKVal="+pkVal;
        return  ssoUrl;
    }

    /***
     * 打开实体查询页面
     * @param url
     * @param frmId
     * @param userNo
     * @return
     */
    public static  String getSSOUrlSearch(String url, String frmId, String userNo){

        Long timesNow = System.currentTimeMillis();
        String sign=encodeSign(userNo,timesNow);
        String ssoUrl=url+"/#/SSOSign?User="+userNo+"&timestamp="+timesNow+"&sign="+sign+"&DoWhat=Search"+"&EnName="+
                frmId;
        return  ssoUrl;
    }


}
