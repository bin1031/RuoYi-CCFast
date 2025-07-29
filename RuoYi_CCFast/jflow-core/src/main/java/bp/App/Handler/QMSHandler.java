package bp.App.Handler;

import bp.App.Qms.ND12RptAttr;
import bp.da.DataType;
import bp.da.LogType;
import bp.wf.Dev2Interface;
import io.reactivex.rxjava3.core.Single;

import java.util.Hashtable;

public class QMSHandler extends bp.difference.handler.DirectoryPageBase{

    public QMSHandler() {
    }

    /***
     *
     * @return 成功正常返回字符串 失败err@+返回信息
     * @throws Exception
     */
    public  String startFlow() throws Exception {

      try{
          String no = this.GetRequestVal("no");
          String qydd=this.GetRequestVal("QYDD");
          if (DataType.IsNullOrEmpty(no)) {
              throw  new Exception("参数不能为空");
          }

          Hashtable ht=new Hashtable();
          ht.put(ND12RptAttr.QYDD,qydd);
          long workid = Dev2Interface.Node_CreateBlankWork("012", ht);
          return String.valueOf(workid);

      }catch (Exception ex){
          ex.printStackTrace();
          bp.da.Log.DebugWriteError(ex);
          return "err@"+ex.getMessage();
      }

    }


}
