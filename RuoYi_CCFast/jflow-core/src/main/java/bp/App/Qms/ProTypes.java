package bp.App.Qms;

import bp.en.EntitiesMyPK;
import bp.en.EntitiesNoName;
import bp.en.Entity;

import java.util.ArrayList;
import java.util.List;

/**
 计划 s
*/
public class ProTypes extends EntitiesNoName
{
	 ///#region 构造函数.
	/// <summary>
	/// 交易
	/// </summary>
	public ProTypes() { }
	/**
	 得到它的 Entity
	 */
	@Override
	public Entity getNewEntity()
	{
		return new ProType();
	}
	///#endregion 构造函数.

	///#region 为了适应自动翻译成java的需要,把实体转换成List.
	/**
	 转化成 java list,C#不能调用.

	 @return List
	 */
	public final List<ProType> ToJavaList()
	{
		return (List<ProType>)(Object)this;
	}
	/**
	 转化成list

	 @return List
	 */
	public final ArrayList<ProType> Tolist()
	{
		ArrayList<ProType> list = new ArrayList<ProType>();
		for (int i = 0; i < this.size(); i++)
		{
			list.add((ProType)this.get(i));
		}
		return list;
	}

}
