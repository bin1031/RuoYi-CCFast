package bp.en;
import java.util.Hashtable;

import bp.da.*;

/**
 * Row 的摘要说明。 用来处理一条记录
 */
public class Row extends Hashtable<String, Object>
{

	/**
	 *
	 */
	private static final long serialVersionUID = 1L;


	/**
	 * 初始化数据.
	 *
	 * param attrs
	 */
	public final void LoadAttrs(Attrs attrs)  {
		this.clear();
		for (Attr attr : attrs)
		{
			switch (attr.getMyDataType())
			{
				case bp.da.DataType.AppInt:
					if(attr.getDefaultVal() ==null)
						this.put(attr.getKey(),"");
					else
						this.put(attr.getKey(), Integer.parseInt(attr.getDefaultVal().toString()));
					break;
				case bp.da.DataType.AppFloat:
				case bp.da.DataType.AppMoney:
					if(attr.getDefaultVal() ==null)
						this.put(attr.getKey(),"");
					else
						this.put(attr.getKey(), Float.parseFloat(attr.getDefaultVal().toString()));
				case bp.da.DataType.AppDouble:
					if(attr.getDefaultVal() ==null)
						this.put(attr.getKey(),"");
					else{
						Object defaultVal = attr.getDefaultVal();
						// 如果已经是Double类型，直接使用；否则转换为字符串后解析
						if (defaultVal instanceof Double) {
							this.put(attr.getKey(), (Double)defaultVal);
						} else if (defaultVal instanceof Number) {
							this.put(attr.getKey(), ((Number)defaultVal).doubleValue());
						} else {
							// 只有是字符串时才使用XSSSafeDoubleParser解析
							this.put(attr.getKey(), bp.difference.context.XSSSafeDoubleParser.parse(defaultVal.toString(), 0.0));
						}
					}

					break;
				default:
					Object obj = attr.getDefaultVal();
					if(obj!=null && attr.getDefValType()!=3)
						this.put(attr.getKey(), attr.getDefaultVal());
					break;
			}
		}

	}

	/**
	 * LoadAttrs
	 *
	 * param dt
	 */
	public final void LoadDataTable(DataTable dt, DataRow dr)
	{
		this.clear();
		for (DataColumn dc : dt.Columns)
		{
			if (dr.containsKey(dc.ColumnName))
				this.put(dc.ColumnName, dr.getValue(dc.ColumnName));

		}
	}

	/**
	 * 设置一个值by key .
	 *
	 * param key
	 * param val
	 */
	public final void SetValByKey(String key, Object val)
	{
		if (key==null)
			return;

		if (val == null || val.equals("")  )
		{
			this.put(key, "");
			return;
		}

		if (val.getClass() == Enum.class)
		{
			this.put(key, ((Integer) val).intValue());
		} else
		{
			this.put(key, val);
		}
	}



	public final boolean GetBoolenByKey(String key)
	{
		Object obj = this.get(key);
		if (obj == null || DataType.IsNullOrEmpty(obj.toString())
				|| obj.toString().equals("0"))
		{
			return false;
		}
		return true;
	}

	public final String GetValStrByKey(String key)
	{
		return this.get(key)  == null ? null:this.get(key).toString();
		//this.get(key) instanceof String ? (String)this.get(key) : null;
	}


	public final Object GetValByKey(String key)
	{
		return this.get(key);

	}
}
