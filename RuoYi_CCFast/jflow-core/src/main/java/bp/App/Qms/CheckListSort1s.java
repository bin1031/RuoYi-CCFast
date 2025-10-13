package bp.App.Qms;

import bp.en.EntitiesNoName;
import bp.en.Entity;

import java.util.ArrayList;
import java.util.List;

/** 
 类型 s
*/
public class CheckListSort1s extends EntitiesNoName
{

		///#region 重写.
	/** 
	 类型
	*/
	public CheckListSort1s()
	{
	}
	/** 
	 得到它的 Entity 
	*/
	@Override
	public Entity getNewEntity()
	{
		return new CheckListSort1();
	}

		///#endregion 重写.


		///#region 为了适应自动翻译成java的需要,把实体转换成List.
	/** 
	 转化成 java list,C#不能调用.
	 
	 @return List
	*/
	public final List<CheckListSort1s> ToJavaList()
	{
		return (List<CheckListSort1s>)(Object)this;
	}
	/** 
	 转化成list
	 
	 @return List
	*/
	public final ArrayList<CheckListSort1> Tolist()
	{
		ArrayList<CheckListSort1> list = new ArrayList<CheckListSort1>();
		for (int i = 0; i < this.size(); i++)
		{
			list.add((CheckListSort1)this.get(i));
		}
		return list;
	}

		///#endregion 为了适应自动翻译成java的需要,把实体转换成List.
}
