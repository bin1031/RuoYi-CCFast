package bp.App.Qms;

import bp.en.EntitiesNoName;
import bp.en.Entity;

import java.util.ArrayList;
import java.util.List;

/**
 计划 s
*/
public class Products extends EntitiesNoName
{
	 ///#region 构造函数.
	/// <summary>
	/// 交易
	/// </summary>
	public Products() { }
	/**
	 得到它的 Entity
	 */
	@Override
	public Entity getNewEntity()
	{
		return new Product();
	}
	///#endregion 构造函数.

	///#region 为了适应自动翻译成java的需要,把实体转换成List.
	/**
	 转化成 java list,C#不能调用.

	 @return List
	 */
	public final List<Product> ToJavaList()
	{
		return (List<Product>)(Object)this;
	}
	/**
	 转化成list

	 @return List
	 */
	public final ArrayList<Product> Tolist()
	{
		ArrayList<Product> list = new ArrayList<Product>();
		for (int i = 0; i < this.size(); i++)
		{
			list.add((Product)this.get(i));
		}
		return list;
	}

}
