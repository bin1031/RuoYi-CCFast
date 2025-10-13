package bp.App.Qms;

import bp.en.EntitiesMyPK;
import bp.en.Entity;

import java.util.ArrayList;
import java.util.List;

/**
 计划 s
*/
public class ActionItems extends EntitiesMyPK
{
	///#region 构造函数.
	/**
	 计划
	 */
	public ActionItems()
	{
	}
	/**
	 得到它的 Entity
	 */
	@Override
	public Entity getNewEntity()
	{
		return new ActionItem();
	}
	///#endregion 构造函数.

	///#region 为了适应自动翻译成java的需要,把实体转换成List.
	/**
	 转化成 java list,C#不能调用.

	 @return List
	 */
	public final List<ActionItem> ToJavaList()
	{
		return (List<ActionItem>)(Object)this;
	}
	/**
	 转化成list

	 @return List
	 */
	public final ArrayList<ActionItem> Tolist()
	{
		ArrayList<ActionItem> list = new ArrayList<ActionItem>();
		for (int i = 0; i < this.size(); i++)
		{
			list.add((ActionItem)this.get(i));
		}
		return list;
	}

}
