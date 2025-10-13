package bp.sys;

import bp.en.EntitiesMyPK;
import bp.en.Entity;

import java.util.ArrayList;
import java.util.List;

/** 
 单选框s
*/
public class GenerDBSrcs extends EntitiesMyPK
{

	/// <summary>
	/// 数据源存储
	/// </summary>
	public GenerDBSrcs() { }
	/** 
	 得到它的 Entity
	*/
	@Override
	public Entity getNewEntity()
	{
		return new GenerDBSrc();
	}

	///#endregion
	///#region 为了适应自动翻译成java的需要,把实体转换成List.
	/**
	 转化成 java list,C#不能调用.
	 @return List
	*/
	public final List<GenerDBSrc> ToJavaList()
	{
		return (List<GenerDBSrc>)(Object)this;
	}
	/** 
	 转化成list
	 
	 @return List
	*/
	public final ArrayList<GenerDBSrc> Tolist()
	{
		ArrayList<GenerDBSrc> list = new ArrayList<GenerDBSrc>();
		for (int i = 0; i < this.size(); i++)
		{
			list.add((GenerDBSrc)this.get(i));
		}
		return list;
	}

	///#endregion 为了适应自动翻译成java的需要,把实体转换成List.
}
