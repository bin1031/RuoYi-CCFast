package bp.sys;

/**
 * 表数据来源类型
 */
public class ResultObj {
    // 响应状态代码
    public int code = 200;
    // 响应消息
    public String message = "";
    // 响应数据
    public String data = "";

    public ResultObj() {
    }

    public String ToSpecString() {
        return "{\"code\":" + this.code + ",\"message\":\"" + this.message + "\",\"data\":\"" + this.data + "\"}";
    }
}
