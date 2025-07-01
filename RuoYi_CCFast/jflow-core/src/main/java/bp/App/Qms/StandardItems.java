package bp.App.Qms;

import bp.en.EntitiesNoName;
import bp.en.Entity;

import java.util.ArrayList;
import java.util.List;

/**
 计划 s
*/
public class StandardItems extends EntitiesNoName
{
	 ///#region 构造函数.
	/// <summary>
	/// 交易
	/// </summary>
	public StandardItems() { }
	/**
	 得到它的 Entity
	 */
	@Override
	public Entity getNewEntity()
	{
		return new StandardItem();
	}
	///#endregion 构造函数.

	///#region 为了适应自动翻译成java的需要,把实体转换成List.
	/**
	 转化成 java list,C#不能调用.

	 @return List
	 */
	public final List<StandardItem> ToJavaList()
	{
		return (List<StandardItem>)(Object)this;
	}
	/**
	 转化成list

	 @return List
	 */
	public final ArrayList<StandardItem> Tolist()
	{
		ArrayList<StandardItem> list = new ArrayList<StandardItem>();
		for (int i = 0; i < this.size(); i++)
		{
			list.add((StandardItem)this.get(i));
		}
		return list;
	}

}
