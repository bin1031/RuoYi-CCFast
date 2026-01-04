package bp.wf.template.Printer;

import bp.en.EntitiesMyPK;
import bp.en.Entity;

import java.util.ArrayList;
import java.util.List;

/**
 打印模板s
*/
public class LabelTemplates extends EntitiesMyPK
{

		///#region 构造
	/**
	 得到它的 Entity
	*/
	@Override
	public Entity getNewEntity()
	{
		return new LabelTemplate();
	}
	/**
	 打印模板
	*/
	public LabelTemplates()
	{
	}
	/**
	 转化成 java list,C#不能调用.

	 @return List
	*/
	public final List<LabelTemplate> ToJavaList()
	{
		return (List<LabelTemplate>)(Object)this;
	}
	/**
	 转化成list

	 @return List
	*/
	public final ArrayList<LabelTemplate> Tolist()
	{
		ArrayList<LabelTemplate> list = new ArrayList<LabelTemplate>();
		for (int i = 0; i < this.size(); i++)
		{
			list.add((LabelTemplate)this.get(i));
		}
		return list;
	}
}
