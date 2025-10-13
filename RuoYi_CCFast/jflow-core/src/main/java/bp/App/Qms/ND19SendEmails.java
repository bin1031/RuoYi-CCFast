package bp.App.Qms;

import bp.en.EntitiesMyPK;
import bp.en.Entity;
import java.util.ArrayList;
import java.util.List;

/**
 流程19中间表 s
 */
public class ND19SendEmails extends EntitiesMyPK
{
	///#region 构造函数.
	/**
	 流程19中间表
	 */
	public ND19SendEmails()
	{
	}
	/**
	 得到它的 Entity
	 */
	@Override
	public Entity getNewEntity()
	{
		return new ND19SendEmail();
	}
	///#endregion 构造函数.

	///#region 为了适应自动翻译成java的需要,把实体转换成List.
	/**
	 转化成 java list,C#不能调用.

	 @return List
	 */
	public final java.util.List<ND19SendEmail> ToJavaList()
	{
		return (java.util.List<ND19SendEmail>)(Object)this;
	}
	/**
	 转化成list

	 @return List
	 */
	public final ArrayList<ND19SendEmail> Tolist()
	{
		ArrayList<ND19SendEmail> list = new ArrayList<ND19SendEmail>();
		for (int i = 0; i < this.size(); i++)
		{
			list.add((ND19SendEmail)this.get(i));
		}
		return list;
	}

}

