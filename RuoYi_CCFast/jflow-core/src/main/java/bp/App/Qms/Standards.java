package bp.App.Qms;

import bp.en.EntitiesNoName;
import bp.en.Entity;

import java.util.ArrayList;
import java.util.List;

/**
 计划 s
*/
public class Standards extends EntitiesNoName
{
	 ///#region 构造函数.
	/// <summary>
	/// 交易
	/// </summary>
	public Standards() { }
	/**
	 得到它的 Entity
	 */
	@Override
	public Entity getNewEntity()
	{
		return new Standard();
	}
	///#endregion 构造函数.

	///#region 为了适应自动翻译成java的需要,把实体转换成List.
	/**
	 转化成 java list,C#不能调用.

	 @return List
	 */
	public final List<Standard> ToJavaList()
	{
		return (List<Standard>)(Object)this;
	}
	/**
	 转化成list

	 @return List
	 */
	public final ArrayList<Standard> Tolist()
	{
		ArrayList<Standard> list = new ArrayList<Standard>();
		for (int i = 0; i < this.size(); i++)
		{
			list.add((Standard)this.get(i));
		}
		return list;
	}

}
