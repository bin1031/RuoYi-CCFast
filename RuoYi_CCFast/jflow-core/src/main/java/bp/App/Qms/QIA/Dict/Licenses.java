package bp.App.Qms.QIA.Dict;

import bp.en.EntitiesNoName;
import bp.en.Entity;
import java.util.ArrayList;
import java.util.List;

/**
 计划 s
*/
public class Licenses extends EntitiesNoName
{
	 ///#region 构造函数.
	/// <summary>
	/// 交易
	/// </summary>
	public Licenses() { }
	/**
	 得到它的 Entity
	 */
	@Override
	public Entity getNewEntity()
	{
		return new License();
	}
	///#endregion 构造函数.

	///#region 为了适应自动翻译成java的需要,把实体转换成List.
	/**
	 转化成 java list,C#不能调用.

	 @return List
	 */
	public final List<License> ToJavaList()
	{
		return (List<License>)(Object)this;
	}
	/**
	 转化成list

	 @return List
	 */
	public final ArrayList<License> Tolist()
	{
		ArrayList<License> list = new ArrayList<License>();
		for (int i = 0; i < this.size(); i++)
		{
			list.add((License)this.get(i));
		}
		return list;
	}

}
