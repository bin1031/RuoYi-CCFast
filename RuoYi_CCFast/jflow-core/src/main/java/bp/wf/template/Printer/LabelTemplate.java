package bp.wf.template.Printer;
import bp.da.DBAccess;
import bp.da.DataType;
import bp.en.EntityMyPK;
import bp.en.Map;

import java.io.File;

/**
 打印模板
*/
public class LabelTemplate extends EntityMyPK
{
	/**
	 打印模板
	*/
	public LabelTemplate()
	{
	}

	/**
	 重写基类方法
	*/
	@Override
	public Map getEnMap()
	{
		if (get_enMap() != null)
		{
			return get_enMap();
		}
		Map map = new Map("Sys_LabelTemplate", "标签模板字段");
		map.AddMyPK();

		map.AddTBString("FieldNo", null, "字段编号", true, false, 1, 60, 120, true);
		map.AddTBString("FieldName", null, "字段名称", true, false, 0, 60, 120, true);
		map.AddDDLStringEnum("FieldType", "Text", "字段类型", "@Text=表单字段@Func=函数", true);
		map.AddBoolean("IsJson", false, "是否JSON", true, true);
		map.AddTBString("FuncNo", null, "函数名称", true, false, 0, 300, 200, true);
		map.AddTBStringDoc("Doc", null, "函数表达式", true, false, true);
		map.AddTBStringDoc("Remark", null, "备注", true, false, true);
		map.AddTBString("CreateNo", null, "创建人编号", false, false, 0, 60, 60);
		map.AddTBString("CreateName", null, "创建人名称", false, false, 0, 60, 60);
		map.AddTBDateTime("RDT", null, "创建日期", false, false);
		this.set_enMap(map);
		return this.get_enMap();
	}

}
