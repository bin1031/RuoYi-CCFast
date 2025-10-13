package bp.App.Qms;

import bp.en.EntitiesMyPK;
import bp.en.Entity;

import java.util.ArrayList;
import java.util.List;

/**
 计划 s
*/
public class ExtAuditPlans extends EntitiesMyPK
{
	///#region 构造函数.
	/**
	 计划
	 */
	public ExtAuditPlans()
	{
	}
	/**
	 得到它的 Entity
	 */
	@Override
	public Entity getNewEntity()
	{
		return new ExtAuditPlan();
	}
	///#endregion 构造函数.

	///#region 为了适应自动翻译成java的需要,把实体转换成List.
	/**
	 转化成 java list,C#不能调用.

	 @return List
	 */
	public final List<ExtAuditPlan> ToJavaList()
	{
		return (List<ExtAuditPlan>)(Object)this;
	}
	/**
	 转化成list

	 @return List
	 */
	public final ArrayList<ExtAuditPlan> Tolist()
	{
		ArrayList<ExtAuditPlan> list = new ArrayList<ExtAuditPlan>();
		for (int i = 0; i < this.size(); i++)
		{
			list.add((ExtAuditPlan)this.get(i));
		}
		return list;
	}

}
