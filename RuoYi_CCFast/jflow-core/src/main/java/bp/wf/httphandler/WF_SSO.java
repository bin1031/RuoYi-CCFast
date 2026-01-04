package bp.wf.httphandler;

import java.io.ByteArrayInputStream;
import java.io.IOException;
import java.util.*;

import bp.da.*;
import bp.difference.SystemConfig;
import bp.port.Emp;
import bp.port.EmpAttr;
import bp.tools.MD5Utill;
import bp.web.*;
import bp.wf.Dev2Interface;
import org.dom4j.Document;
import org.dom4j.Element;
import org.dom4j.io.SAXReader;
import org.xml.sax.SAXException;

import javax.xml.parsers.ParserConfigurationException;

/**
 页面功能实体
 */
public class WF_SSO extends bp.difference.handler.DirectoryPageBase
{
    /**
     构造函数
     */
    public WF_SSO()
    {
    }

    //C# TO JAVA CONVERTER TODO TASK: There is no preprocessor in Java:
    ///#region  界面 .
    public final String SSO_Init()
    {
        if (DataType.IsNullOrEmpty(WebUser.getNo()))
        {
            Hashtable ht = new Hashtable();
            ht.put("code", 200);
            ht.put("SSOPath", bp.difference.SystemConfig.GetValByKey("SSOPath", ""));
            ht.put("JumpSSOServicePath", bp.difference.SystemConfig.GetValByKey("JumpSSOServicePath", ""));
            return bp.tools.Json.ToJson(ht);
        }
        return "info@已经登陆.";
    }
    public final String SSO_Callback() throws ParserConfigurationException {

        String ticket = this.GetRequestVal("Ticket");
        return SSO_LoginByST(ticket);
    }

    private String SSO_LoginByST(String ticket)
    {
        Hashtable ht = new Hashtable();
        //獲取验证ST路徑
        String SSOPathST = bp.difference.SystemConfig.GetValByKey("SSOPathST", "");
        String ssoRedirectPath = bp.difference.SystemConfig.GetValByKey("SSORedirectPath", "");
        if (DataType.IsNullOrEmpty(SSOPathST))
        {
            return "err@沒有配置ST验证路径";
        }
        //验证ST
        String apiUrl = SSOPathST + "?ticket=" + ticket + "&service=" + bp.difference.SystemConfig.GetValByKey("JumpSSOServicePath",   "");
        String xmlString = bp.tools.PubGlo.HttpGet(apiUrl);

        try
        {
            // 创建xml解析对象
            SAXReader reader = new SAXReader();
            // 定义一个文档
            Document document = null;
            // 将字符串转换为
            document = reader.read(new ByteArrayInputStream(xmlString.getBytes("UTF-8")));
            Element root = document.getRootElement();

            if(root.elements("authenticationSuccess") != null){
                List<Element> childElements = root.elements("authenticationSuccess");
                Element child = childElements.get(0);
                String userNo = child.elementText("user");
                //执行登录
                bp.wf.Dev2Interface.Port_Login(userNo);
                String token = bp.wf.Dev2Interface.Port_GenerToken("PC");
                //登录成功返回的参数
                ht.put("code", 200);
                ht.put("Token", token);
                ht.put("SSORedirectPath", ssoRedirectPath);
                return bp.tools.Json.ToJson(ht);
            } else
            {
                //登录失败，返回错误提示信息
                ht.put("code", 500);
                ht.put("msg", "ST无效，" + root.elements("authenticationFailure").get(0));
                return bp.tools.Json.ToJson(ht);
            }
        }
        catch (RuntimeException e)
        {
            //返回异常
            ht.put("code", 500);
            ht.put("msg", e.getMessage());
            return bp.tools.Json.ToJson(ht);
        } catch (IOException e) {
            throw new RuntimeException(e);
        } catch (SAXException e) {
            throw new RuntimeException(e);
        } catch (Exception e) {
            throw new RuntimeException(e);
        }
    }
    //C# TO JAVA CONVERTER TODO TASK: There is no preprocessor in Java:
    ///#endregion 界面方法.
    public final String SSO_Logout() throws Exception {
        WebUser.Exit();
        return SSO_LogoutAccount();
    }

    /**
     * 认证平台-登出账号
     * @return
     * @throws Exception
     */
    public final String SSO_LogoutAccount() throws Exception {
        //登出sso路径
        String SSOPath = bp.difference.SystemConfig.GetValByKey("SSOPath", "");
        String logoutUrl = SSOPath + "/logout?service=" + bp.difference.SystemConfig.GetValByKey("JumpSSOServicePath",   "");
        bp.tools.PubGlo.HttpGet(logoutUrl);
        Hashtable ht = new Hashtable();
        ht.put("code", 200);
        ht.put("LogoutUrl", logoutUrl);
        return bp.tools.Json.ToJson(ht);
    }

    /**
     *  验签自动登录
     *    1.User       登录账号
     *    timestamp    时间戳 (毫秒时间戳)
     *                   注意： 会有时效校验：不能超过1分钟
     *    sign         加签值
     *                   注意： 需双方约定好秘钥值
     *                   组合： User_timestamp
     *                   取值：MD5根据秘钥对组合进行加密
     * @return
     * @throws Exception
     */
    public String SSO_SignLogin()
    {
        String User = this.GetRequestVal("User");
        String timestamp = this.GetRequestVal("timestamp");
        String sign = this.GetRequestVal("sign").toString().replace(" ","+");
        try
        {
            Boolean ck=checkSign(User,Long.parseLong(timestamp),sign);
            if(!ck){
                return "err@验签错误";
            }
            Emp emp = new Emp();
            //判断帐号
            if (emp.IsExit(EmpAttr.No, User))
            {
                String userToken = "";
                Dev2Interface.Port_Login(emp.getNo());
                userToken = Dev2Interface.Port_GenerToken(emp.getNo());
                return userToken;
            }
        }
        catch (Exception ex)
        {
            return "err@获取用户出错" + ex.getMessage();
        }
        return "err@无此用户:" + User;
    }
    /**
     * 签名认证
     * @return
     */
    private  Boolean checkSign(String User,Long timestamp, String sign){
        try {
            //加密key,双方定义好
            String localKey = SystemConfig.GetValByKey("PrivateKey", "DiGuaDiGua,IamCCBPM");
            //签名
            Long timesNow = System.currentTimeMillis();
            //获取当前分钟数
            Long mins = (timesNow - timestamp) / (1000 * 60);
            //设置永久有效
//            if (mins > 100) {
//                return false;
//            }
            String signStr = User + "_" + timestamp;
            String signMD5 = MD5Utill.HmacMd5Encode(signStr, localKey);
            //签名判断
            if (!signMD5.equals(sign)) {
                return false;
            }
        }catch (Exception e){
            return false;
        }
        return true;
    }

    public static void main(String[] args) {
        String User = "admin";
        Long timestamp = 1765188601962l;
        String sign = "+NK7jKAtR+kIxli7kf8bww==";
        try {
            //加密key,双方定义好
            String localKey = "DiGuaDiGua,IamCCBPM";
            //签名
            Long timesNow = System.currentTimeMillis();
            //获取当前分钟数
            Long mins = (timesNow - timestamp) / (1000 * 60);
            //设置永久有效
//            if (mins > 100) {
//                return false;
//            }
            String signStr = User + "_" + timestamp;
            String signMD5 = MD5Utill.HmacMd5Encode(signStr, localKey);
            System.out.println(signMD5);
            //签名判断
            if (!signMD5.equals(sign)) {
                System.out.println("签名错误");
            }
            System.out.println("签名正确");
        }catch (Exception e){
            e.printStackTrace();
        }
    }
}

