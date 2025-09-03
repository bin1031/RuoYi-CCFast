package bp.App.Qms.QIA.Dict;

import bp.en.EntitiesNoName;
import bp.en.Entity;

import java.util.ArrayList;
import java.util.List;

/**
 计划 s
*/
public class QIATypes extends EntitiesNoName
{
	 ///#region 构造函数.
	/// <summary>
	/// 交易
	/// </summary>
	public QIATypes() { }
	/**
	 得到它的 Entity
	 */
	@Override
	public Entity getNewEntity()
	{
		return new QIAType();
	}
	///#endregion 构造函数.

	/**
	 转化成 java list,C#不能调用.
	 @return List
	 */
	public final List<QIAType> ToJavaList()
	{
		return (List<QIAType>)(Object)this;
	}
	/**
	 转化成list
	 @return List
	 */
	public final ArrayList<QIAType> Tolist()
	{
		ArrayList<QIAType> list = new ArrayList<QIAType>();
		for (int i = 0; i < this.size(); i++)
		{
			list.add((QIAType)this.get(i));
		}
		return list;
	}
}
