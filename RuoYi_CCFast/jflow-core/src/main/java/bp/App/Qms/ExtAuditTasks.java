package bp.App.Qms;

import bp.en.EntitiesMyPK;
import bp.en.Entity;

import java.util.ArrayList;
import java.util.List;

/**
 计划 s
*/
public class ExtAuditTasks extends EntitiesMyPK
{
	///#region 构造函数.
	/**
	 计划
	 */
	public ExtAuditTasks()
	{
	}
	/**
	 得到它的 Entity
	 */
	@Override
	public Entity getNewEntity()
	{
		return new ExtAuditTask();
	}
	///#endregion 构造函数.

	///#region 为了适应自动翻译成java的需要,把实体转换成List.
	/**
	 转化成 java list,C#不能调用.

	 @return List
	 */
	public final List<ExtAuditTask> ToJavaList()
	{
		return (List<ExtAuditTask>)(Object)this;
	}
	/**
	 转化成list

	 @return List
	 */
	public final ArrayList<ExtAuditTask> Tolist()
	{
		ArrayList<ExtAuditTask> list = new ArrayList<ExtAuditTask>();
		for (int i = 0; i < this.size(); i++)
		{
			list.add((ExtAuditTask)this.get(i));
		}
		return list;
	}

}
