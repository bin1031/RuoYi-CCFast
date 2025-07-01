package bp.App.Qms.QIA;

import bp.en.EntitiesMyPK;
import bp.en.Entity;

import java.util.ArrayList;
import java.util.List;

/**
 计划 s
*/
public class QIATypeEmps extends EntitiesMyPK
{
	///#region 构造函数.
	/**
	 计划
	 */
	public QIATypeEmps()
	{
	}
	/**
	 得到它的 Entity
	 */
	@Override
	public Entity getNewEntity()
	{
		return new QIATypeEmp();
	}
	///#endregion 构造函数.

	///#region 为了适应自动翻译成java的需要,把实体转换成List.
	/**
	 转化成 java list,C#不能调用.

	 @return List
	 */
	public final List<QIATypeEmp> ToJavaList()
	{
		return (List<QIATypeEmp>)(Object)this;
	}
	/**
	 转化成list

	 @return List
	 */
	public final ArrayList<QIATypeEmp> Tolist()
	{
		ArrayList<QIATypeEmp> list = new ArrayList<QIATypeEmp>();
		for (int i = 0; i < this.size(); i++)
		{
			list.add((QIATypeEmp)this.get(i));
		}
		return list;
	}

}
