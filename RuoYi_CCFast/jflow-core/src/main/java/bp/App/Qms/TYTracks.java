package bp.App.Qms;

import bp.App.Qms.TYTrack;
import bp.en.EntitiesMyPK;
import bp.en.Entity;

import java.util.ArrayList;
import java.util.List;

public class TYTracks extends EntitiesMyPK {

    /**
     消息推送
     */
    public TYTracks() {
    }
    /**
     消息推送

     param flowNo 流程编号
     */
    public TYTracks(long workid, int nodeID) throws Exception {
        this.Retrieve("WorkID",workid,"NodeID",nodeID,"Sta",0);
    }
    public TYTracks(long workid) throws Exception {
        this.Retrieve("WorkID",workid,"Sta",0);
    }

    /**
     得到它的 Entity
     */
    @Override
    public Entity getNewEntity() {
        return new TYTrack();
    }


    ///#region 为了适应自动翻译成java的需要,把实体转换成List.
    /**
     转化成 java list,C#不能调用.

     @return List
     */
    public final List<TYTrack> ToJavaList() {
        return (List<TYTrack>)(Object)this;
    }
    /**
     转化成list

     @return List
     */
    public final ArrayList<TYTrack> Tolist()  {
        ArrayList<TYTrack> list = new ArrayList<TYTrack>();
        for (int i = 0; i < this.size(); i++)
        {
            list.add((TYTrack)this.get(i));
        }
        return list;
    }

    ///#endregion 为了适应自动翻译成java的需要,把实体转换成List.


}
