package bp.App.GuangZhou;

import bp.da.LogType;
import bp.sys.BuessUnitBase;
import bp.sys.EventListFlow;
import bp.sys.EventListNode;
import bp.sys.base.EventBase;
import bp.wf.GenerWorkFlow;

public class GZKHEvent extends EventBase {

    public GZKHEvent() throws Exception{
        this.setTitle("广州市政客户信息变更");
    }

    @Override
    public void Do() {
        try {
            String Nos=this.getNos();
            bp.da.Log.DefaultLogWriteLine(LogType.Info, "广州市政客户信息变更：");
            this.SucessInfo ="";
            switch (this.getEventSource()) {
                case EventListNode.SendSuccess://发送成功后
                    DoEventBase();
                    break;
                case EventListNode.UndoneAfter://撤销发送之后
                    break;
                case EventListNode.SendWhen://发送前
                    break;
                case EventListNode.ReturnAfter://退回后
                    break;
                case EventListFlow.FlowOverAfter://流程结束后
                    break;
            }
        }
        catch (Exception ex){
            ex.printStackTrace();
        }
    }
    /**
     * 事件
     */
    private void DoEventBase(){

    }

}
