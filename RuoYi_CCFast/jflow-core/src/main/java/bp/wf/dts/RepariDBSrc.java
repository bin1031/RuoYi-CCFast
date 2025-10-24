package bp.wf.dts;

import bp.en.*;
import static bp.wf.Upgrader.*;

/** 
 修复数据源
*/
public class RepariDBSrc extends Method
{
	/** 
	 不带有参数的方法
	*/
	public RepariDBSrc()
	{
		this.Title = "修复数据源";
		this.Help = "根据新版数据源配置方式进行修复，将旧版数据源的配置项填充到新版的表中";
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
		return true;
	}
	/** 
	 执行
	 
	 @return 返回执行结果
	*/
	@Override
	public Object Do() throws Exception {
		UpdataGenerDBSrc_ForRpt();
		UpdataGenerDBSrc_FrmEvent();
		UpdataGenerDBSrc_MapExtPop();
		return "执行成功...";
	}
}
