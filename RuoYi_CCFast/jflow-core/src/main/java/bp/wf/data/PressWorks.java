package bp.wf.data;

import bp.en.EntitiesMyPK;
import bp.en.Entity;

import java.util.ArrayList;
import java.util.List;

/** 
 催办
*/
public class PressWorks extends EntitiesMyPK
{
	/**
	 报表s
	*/
	public PressWorks()throws Exception
	{
	}

	/** 
	 获得一个实例.
	*/
	@Override
	public Entity getNewEntity()
	{
		return new PressWork();
	}


		///#region 为了适应自动翻译成java的需要,把实体转换成List.
	/** 
	 转化成 java list,C#不能调用.
	 
	 @return List
	*/
	public final List<PressWork> ToJavaList()
	{
		return (List<PressWork>)(Object)this;
	}
	/** 
	 转化成list
	 
	 @return List
	*/
	public final ArrayList<PressWork> Tolist()throws Exception
	{
		ArrayList<PressWork> list = new ArrayList<PressWork>();
		for (int i = 0; i < this.size(); i++)
		{
			list.add((PressWork)this.get(i));
		}
		return list;
	}

		///#endregion 为了适应自动翻译成java的需要,把实体转换成List.
}