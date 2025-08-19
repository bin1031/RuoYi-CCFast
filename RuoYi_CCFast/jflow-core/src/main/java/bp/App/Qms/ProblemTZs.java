package bp.App.Qms;

import bp.en.EntitiesMyPK;
import bp.en.Entity;
import java.util.ArrayList;
import java.util.List;

/**
 计划 s
 */
public class ProblemTZs extends EntitiesMyPK
{
	///#region 构造函数.
	/**
	 计划
	 */
	public ProblemTZs()
	{
	}
	/**
	 得到它的 Entity
	 */
	@Override
	public Entity getNewEntity()
	{
		return new ProblemTZ();
	}
	///#endregion 构造函数.

	///#region 为了适应自动翻译成java的需要,把实体转换成List.
	/**
	 转化成 java list,C#不能调用.

	 @return List
	 */
	public final java.util.List<ProblemTZ> ToJavaList()
	{
		return (java.util.List<ProblemTZ>)(Object)this;
	}
	/**
	 转化成list

	 @return List
	 */
	public final ArrayList<ProblemTZ> Tolist()
	{
		ArrayList<ProblemTZ> list = new ArrayList<ProblemTZ>();
		for (int i = 0; i < this.size(); i++)
		{
			list.add((ProblemTZ)this.get(i));
		}
		return list;
	}

}
