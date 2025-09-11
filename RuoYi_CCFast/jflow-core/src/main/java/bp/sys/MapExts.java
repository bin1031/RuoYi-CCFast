package bp.sys;

import bp.da.DBAccess;
import bp.en.*;
import java.util.*;

/** 
 扩展s
*/
public class MapExts extends Entities
{

		///#region 构造
	/** 
	 扩展s
	*/
	public MapExts()
	{
	}
	/** 
	 扩展s
	 
	 @param fk_mapdata s
	*/
	public MapExts(String fk_mapdata) throws Exception {
		this.Retrieve(MapExtAttr.FK_MapData, fk_mapdata, MapExtAttr.PRI);
	}

	/**
	 * 列移动时按PRI排序
	 * @return
	 */
	public String List_MovePRI(String targetList) throws Exception {
		String[] ens = targetList.split("[,]", -1);
		for (int i = 0; i < ens.length; i++)
		{
			String enNo = ens[i];
			String sql = "UPDATE Sys_MapExt SET PRI=" + i + " WHERE MyPK='" + enNo + "'";
			DBAccess.RunSQL(sql);
		}
		return "移动成功";
	}

    /**
     * 列移动时按PRI排序
     * @return
     */
    public String List_MoveByIdx(String targetList) throws Exception {
        String[] ens = targetList.split("[,]", -1);
        for (int i = 0; i < ens.length; i++)
        {
            String enNo = ens[i];
            String sql = "UPDATE Sys_MapExt SET Idx=" + i + " WHERE MyPK='" + enNo + "'";
            DBAccess.RunSQL(sql);
        }
        return "移动成功";
    }
	/** 
	 得到它的 Entity
	*/
	@Override
	public Entity getNewEntity()
	{
		return new MapExt();
	}

		///#endregion


		///#region 为了适应自动翻译成java的需要,把实体转换成List.
	/** 
	 转化成 java list,C#不能调用.
	 
	 @return List
	*/
	public final java.util.List<MapExt> ToJavaList()
	{
		return (java.util.List<MapExt>)(Object)this;
	}
	/** 
	 转化成list
	 
	 @return List
	*/
	public final ArrayList<MapExt> Tolist()
	{
		ArrayList<MapExt> list = new ArrayList<MapExt>();
		for (int i = 0; i < this.size(); i++)
		{
			list.add((MapExt)this.get(i));
		}
		return list;
	}

		///#endregion 为了适应自动翻译成java的需要,把实体转换成List.
}
