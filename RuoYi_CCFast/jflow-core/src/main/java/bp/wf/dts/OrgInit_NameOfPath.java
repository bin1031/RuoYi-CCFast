package bp.wf.dts;

import bp.port.*;
import bp.en.*;
import bp.*;
import bp.web.WebUser;
import bp.wf.*;

/** 
 Method 的摘要说明
*/
public class OrgInit_NameOfPath extends Method
{
	/** 
	 初始化/修复部门全路径（NameOfPath）信息
	*/
	public OrgInit_NameOfPath()
	{
		this.Title = "修复部门全路径（NameOfPath）数据";
		this.Help = "自动遍历所有部门，自顶向下批量计算并更新全路径，确保组织架构数据一致性与正确性";
		this.GroupName = "组织架构数据维护";
	}
	/** 
	 设置执行变量
	 
	 @return 
	*/
	@Override
	public void Init()
	{
	}
	/** 
	 当前的操纵员是否可以执行这个方法
	*/
	@Override
	public boolean getIsCanDo()
	{
		return WebUser.getIsAdmin();
	}
	/** 
	 * 执行批量初始化逻辑：
	 * 1. 只从根部门开始处理，避免重复计算
	 * 2. 使用批量更新优化性能
	 * 3. 避免在Dept类中处理批量业务逻辑
	 @return 返回执行结果
	*/
	@Override
	public Object Do()
	{
		try
		{
			int processedCount = 0;
			int updatedEmpCount = 0;
			
			// 获取所有根部门（ItIsRoot=1的部门）
			Depts rootDepts = new Depts();
			rootDepts.Retrieve(DeptAttr.ParentNo, "0", null); // 根部门的ParentNo通常是"0"
			
			// 如果没有找到ParentNo=0的，尝试查找ItIsRoot=1的
			if (rootDepts.size() == 0)
			{
				// 查询所有部门，找出根部门
				Depts allDepts = new Depts();
				allDepts.RetrieveAll();
				for (Dept dept : allDepts.ToJavaList())
				{
					if (dept.getItIsRoot())
					{
						rootDepts.add(dept);
					}
				}
			}
			
			// 如果还是没有找到根部门，使用所有部门（兼容处理）
			if (rootDepts.size() == 0)
			{
				rootDepts.RetrieveAll();
			}
			
			// 从每个根部门开始，递归处理其所有子部门
			// 这样每个部门只会被处理一次，避免重复计算
			for (Dept rootDept : rootDepts.ToJavaList())
			{
				if (rootDept.getItIsRoot())
				{
					// 只处理根部门，让它递归处理所有子部门
					rootDept.GenerNameOfPath();
					processedCount++;
				}
			}
			
			// 统计更新的人员数量（可选，用于反馈）
			String countSql = "SELECT COUNT(*) FROM Port_Emp WHERE DeptPath IS NOT NULL AND DeptPath != ''";
			try
			{
				updatedEmpCount = bp.da.DBAccess.RunSQLReturnValInt(countSql);
			}
			catch (Exception e)
			{
				// 忽略统计错误
			}
			
			return String.format("执行成功！已处理 %d 个根部门及其所有子部门，更新了 %d 个人员的部门路径。", 
				processedCount, updatedEmpCount);
		}
		catch (RuntimeException ex)
		{
			return "执行失败：" + ex.getMessage();
		} 
		catch (Exception e) 
		{
			return "执行失败：" + e.getMessage();
		}
	}
}
