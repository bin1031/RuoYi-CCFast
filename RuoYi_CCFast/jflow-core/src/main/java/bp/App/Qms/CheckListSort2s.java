package bp.App.Qms;

import bp.en.EntitiesMyPK;
import bp.en.EntitiesNoName;
import bp.en.Entity;

import java.util.ArrayList;
import java.util.List;

/**
 计划 s
*/
public class CheckListSort2s extends EntitiesNoName
{
	///#region 构造函数.
	/**
	 计划
	 */
	public CheckListSort2s()
	{
	}
	/**
	 得到它的 Entity
	 */
	@Override
	public Entity getNewEntity()
	{
		return new CheckListSort2();
	}
	///#endregion 构造函数.

	///#region 为了适应自动翻译成java的需要,把实体转换成List.
	/**
	 转化成 java list,C#不能调用.

	 @return List
	 */
	public final List<CheckListSort2> ToJavaList()
	{
		return (List<CheckListSort2>)(Object)this;
	}
	/**
	 转化成list

	 @return List
	 */
	public final ArrayList<CheckListSort2> Tolist()
	{
		ArrayList<CheckListSort2> list = new ArrayList<CheckListSort2>();
		for (int i = 0; i < this.size(); i++)
		{
			list.add((CheckListSort2)this.get(i));
		}
		return list;
	}

}
