package bp.sys;

import bp.da.*;
import bp.en.*;
import bp.en.Map;

/** 
 序列号
*/
public class Serial extends Entity
{

		///#region 基本属性
	/** 
	 序列号
	*/
	public final String getIntVal()  {
		return this.GetValStringByKey(SerialAttr.IntVal);
	}
	public final void setIntVal(String value){
		this.SetValByKey(SerialAttr.IntVal, value);
	}
	/** 
	 操作员ID
	*/
	public final String getCfgKey()  {
		return this.GetValStringByKey(SerialAttr.CfgKey);
	}
	public final void setCfgKey(String value){
		this.SetValByKey(SerialAttr.CfgKey, value);
	}

		///#endregion


		///#region 构造方法

	/** 
	 序列号
	*/
	public Serial()
	{
	}
	/** 
	 map
	*/
	@Override
	public Map getEnMap()
	{
		if (this.get_enMap() != null)
		{
			return this.get_enMap();
		}
		Map map = new Map("Sys_Serial", "序列号");
		map.setEnType(EnType.Sys);
		map.setDepositaryOfEntity(Depositary.None);
		map.AddTBStringPK(SerialAttr.CfgKey, "OID", "CfgKey", false, true, 1, 100, 10);
		map.AddTBInt(SerialAttr.IntVal, 0, "属性", true, false);
		this.set_enMap(map);
		return this.get_enMap();
	}

		///#endregion

	public final int Gener(String CfgKey) throws Exception {
		Paras ps = new Paras();
		ps.Add("p", CfgKey);

		String sql = new StringBuilder("SELECT IntVal Sys_Serial WHERE CfgKey=")
			.append(bp.difference.SystemConfig.getAppCenterDBVarStr())
			.append("p")
			.toString();
		int val = DBAccess.RunSQLReturnValInt(sql, 0, ps);
		if (val == 0)
		{
			sql = new StringBuilder("INSERT INTO Sys_Serial VALUES(")
				.append(bp.difference.SystemConfig.getAppCenterDBVarStr())
				.append("p,1)")
				.toString();
			DBAccess.RunSQLReturnVal(sql, ps);
			return 1;
		}
		else
		{
			val++;
			ps.Add("intV", val);
			sql = new StringBuilder("UPDATE  Sys_Serial SET IntVal=")
				.append(bp.difference.SystemConfig.getAppCenterDBVarStr())
				.append("intV WHERE  CfgKey=")
				.append(bp.difference.SystemConfig.getAppCenterDBVarStr())
				.append("p")
				.toString();
			DBAccess.RunSQLReturnVal(sql);
			return val;
		}
	}
}
