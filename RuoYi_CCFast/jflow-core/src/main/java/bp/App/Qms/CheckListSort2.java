package bp.App.Qms;

import bp.en.EntityNoName;
import bp.en.Map;
import bp.en.UAC;

/** 
 类型
*/
public class CheckListSort2 extends EntityNoName
{

		///#region 基本属性

		///#endregion


		///#region 构造方法
	/** 
	 权限控制
	*/
	@Override
	public UAC getHisUAC()
	{
		UAC uac = new UAC();
		uac.IsUpdate = true;
		uac.IsInsert = true;
		return uac;
	}
	/** 
	 类型
	*/
	public CheckListSort2()
	{
	}
	public CheckListSort2(String no) throws Exception
	{
		this.setNo(no);
		this.Retrieve();
	}
	/** 
	 重写基类方法
	*/
	@Override
	public Map getEnMap() {
		if (this.get_enMap() != null)
		{
			return this.get_enMap();
		}

		Map map = new Map("Qms_CheckListSort2", "外审CheckList小类");
		map.setCodeStruct("3");
		map.AddTBStringPK("No", null, "编号", true, true, 3, 3, 3);
		map.AddTBString("Name", null, "名称", true, false, 0, 600, 300);
		map.AddDDLEntities("Sort1", null, "大类", new CheckListSort1s(), true);

		map.AddTBString("LabColor", "#FFFFFF", "颜色", true, false, 0, 100, 10, false);
		this.set_enMap(map);
		return this.get_enMap();
	}

		///#endregion
}
