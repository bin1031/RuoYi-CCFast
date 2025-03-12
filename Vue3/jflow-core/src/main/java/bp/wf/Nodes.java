package bp.wf;

import bp.en.*;
import bp.wf.template.*;
import java.util.*;

/** 
 节点集合
*/
public class Nodes extends EntitiesOID
{

		///#region 方法
	/** 
	 得到它的 Entity 
	*/
	@Override
	public Entity getNewEntity()
	{
		return new Node();
	}

		///#endregion


		///#region 构造方法
	/** 
	 节点集合
	*/
	public Nodes()
	{
	}
	/** 
	 节点集合.
	 
	 @param fk_flow
	*/
	public Nodes(String fk_flow) throws Exception {
		//   Nodes nds = new Nodes();
		this.Retrieve(NodeAttr.FK_Flow, fk_flow, NodeAttr.Step);
		//this.AddEntities(NodesCache.GetNodes(fk_flow));
		return;
	}

		///#endregion


		///#region 为了适应自动翻译成java的需要,把实体转换成List.
	/** 
	 转化成 java list,C#不能调用.
	 
	 @return List
	*/
	public final List<Node> ToJavaList()
	{
		return (List<Node>)(Object)this;
	}
	/** 
	 转化成list 为了翻译成java的需要
	 
	 @return List
	*/
	public final ArrayList<Node> Tolist()
	{
		ArrayList<Node> list = new ArrayList<Node>();
		for (int i = 0; i < this.size(); i++)
		{
			list.add((Node)this.get(i));
		}
		return list;
	}

		///#endregion 为了适应自动翻译成java的需要,把实体转换成List.

}
