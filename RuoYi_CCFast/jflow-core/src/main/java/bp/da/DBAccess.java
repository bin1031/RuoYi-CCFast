package bp.da;

import java.io.File;
import java.io.FileInputStream;
import java.io.FileOutputStream;
import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.math.BigDecimal;
import java.nio.file.Paths;
import java.sql.*;
import java.util.*;
import java.util.Date;
import java.util.concurrent.ConcurrentHashMap;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

import bp.sys.SFDBSrc;
import bp.tools.MD5Utill;
import bp.web.WebUser;
import org.apache.commons.lang3.StringUtils;
import bp.difference.ContextHolderUtils;
import bp.difference.SystemConfig;
import bp.en.*; import bp.en.Map;
import bp.tools.CRC32Helper;
import bp.web.*;
import org.redisson.api.RMapCache;


/**
 * 数据库访问。 这个类负责处理了 实体信息
 * 数据库访问。 这个类负责处理了 实体信息
 */
public class DBAccess {
	private static final Pattern DELETE_PATTERN = Pattern.compile("DELETE\\s+FROM\\s+([^\\s\\(]+)", Pattern.CASE_INSENSITIVE);
	private static final Pattern UPDATE_PATTERN = Pattern.compile("UPDATE\\s+([^\\s\\(]+)", Pattern.CASE_INSENSITIVE);
	private static final Pattern INSERT_PATTERN = Pattern.compile("INSERT\\s+(?:INTO\\s+)?([^\\s\\(]+)", Pattern.CASE_INSENSITIVE);
	public static String GenerMD5(String str){
		return GenerMD5(str, false);
	}
	public static String GenerMD5(String str,boolean islower)
	{
		if (islower == true)
			return MD5Utill.MD52X_Encrypt(str).toLowerCase();
		else
			return MD5Utill.MD52X_Encrypt(str);
	}
	public static void UpdateTableColumnDefaultVal(String table, String colName, Object defaultVal) throws Exception {
		String sql = "";

		//是否存在该列?
		if (DBAccess.IsExitsTableCol(table, colName) == false || DBAccess.IsView(table) == true)
			return;

		switch (SystemConfig.getAppCenterDBType())
		{
			case MySQL:
			case KingBaseR6ForMySQL:
			case KingBaseR3:
			case KingBaseR6:
			case PostgreSQL:
			case UX:
			case HGDB:
			case GBASE8CByMySQL:
			case GBASE8A:
				if (defaultVal.getClass() == Integer.class || defaultVal.getClass() == Float.class || defaultVal.getClass() == BigDecimal.class)
					sql = "ALTER TABLE " + table + " ALTER COLUMN " + colName + " SET DEFAULT " + defaultVal.toString();
				else
					sql = "ALTER TABLE " + table + " ALTER COLUMN " + colName + " SET DEFAULT '" + defaultVal.toString() + "'";
				break;
			case Oracle:
			case DM:
			case GBASE8CByOracle:
				if (defaultVal.getClass() == Integer.class || defaultVal.getClass() == Float.class || defaultVal.getClass() == BigDecimal.class)
					sql = "ALTER TABLE " + table + " MODIFY " + colName + " DEFAULT " + defaultVal.toString();
                else
					sql ="ALTER TABLE "+table+ " MODIFY "+colName+ " DEFAULT '" + defaultVal.toString() + "'";
				break;
			case MSSQL:
				sql = "SELECT  b.name FROM sysobjects b join syscolumns a on b.id = a.cdefault WHERE a.id = object_id('" + table + "') AND a.name = '" + colName + "'";
				String yueShu = DBAccess.RunSQLReturnStringIsNull(sql, null);
				if (yueShu != null)
				{
					sql = "ALTER TABLE " + table + " DROP constraint " + yueShu;
					DBAccess.RunSQL(sql); //删除约束.
				}
				if (defaultVal.getClass() == Integer.class || defaultVal.getClass() == Float.class || defaultVal.getClass() == BigDecimal.class)
				{
					sql = "ALTER TABLE " + table + " ADD DEFAULT " + defaultVal.toString() + " FOR  " + colName;
				}
				else
				{
					sql = "ALTER TABLE " + table + " ADD DEFAULT '" + defaultVal.toString() + "' FOR  " + colName;
				}
				break;
			default:
				break;
		}

		if (DataType.IsNullOrEmpty(sql) == true)
		{
			throw new RuntimeException("err@没有判断的数据库类型.");
		}

		//设置默认值.
		bp.da.DBAccess.RunSQL(sql);
	}

	public static void UpdateTableColumnType(String tableName, String colName, String dataType, SFDBSrc sfdbsrc) throws Exception {
		//判断数据库中表单是否存在
		if (sfdbsrc.IsExitsTableCol(tableName, colName) == false || sfdbsrc.IsView(tableName) == true)
			return;
		//数据库中的类型
		String stringType = ",nvarchar,varchar,text,ntext";
		String sql = "";
		switch (sfdbsrc.getHisDBType())
		{
			case MSSQL:
				sql = "SELECT data_type as FTYPE FROM information_schema.columns where table_name='" + tableName + "' AND column_name='"+colName+"'";
				break;
			case Oracle:
			case DM:
			case KingBaseR3:
			case KingBaseR6:
			case KingBaseR8:
			case GBASE8CByOracle:
                sql = "SELECT DATA_TYPE as FTYPE FROM all_tab_columns WHERE table_name = upper('" + tableName + "') AND UPPER(COLUMN_NAME)='" + colName.toUpperCase() + "'";
				break;
			case MySQL:
			case KingBaseR6ForMySQL:
				sql = "SELECT DATA_TYPE FTYPE FROM information_schema.columns WHERE table_name='" + tableName + "' AND column_name='"+colName+"' and TABLE_SCHEMA='" + sfdbsrc.GetTableSchema() + "'";
				break;
			default:
				break;
		}
		if (DataType.IsNullOrEmpty(sql) == false)
		{
			String ftype = sfdbsrc.RunSQLReturnString(sql);
			if (stringType.contains(ftype.toLowerCase()) && dataType.equals("String"))
				return;
			if (ftype.toLowerCase().equals("int") && dataType.equals("Int"))
				return;
			//修改类型
			String toType = "";
			switch (sfdbsrc.getHisDBType())
			{
				case MSSQL:
					//先检查是否存在约束
					String sqlYueShu = "SELECT b.name, a.name FName from sysobjects b join syscolumns a on b.id = a.cdefault where a.id = object_id('" + tableName + "') ";
					DataTable dtYueShu = sfdbsrc.RunSQLReturnTable(sqlYueShu);
					for(DataRow dr : dtYueShu.Rows)
					{
						if (dr.getValue("FName").toString().toLowerCase() == colName.toLowerCase())
						{
							sfdbsrc.RunSQL("ALTER TABLE " + tableName + " drop constraint " + dr.getValue(0).toString());
							break;
						}

					}
					toType = dataType.equals("String") ? " VARCHAR(20)" : " INT";
					if (dataType.equals("String") || dataType.equals("Int"))
						sfdbsrc.RunSQL("alter table  " + tableName + " ALTER column " + colName + toType);

				break;
				case Oracle:
				case DM:
				case KingBaseR3:
				case KingBaseR6:
				case GBASE8CByOracle:
					toType = dataType.equals("String") ? " VARCHAR(20)" : " INT";
					if (dataType.equals("String") || dataType.equals("Int"))
					{
						sfdbsrc.RunSQL("ALTER TABLE " + tableName + " RENAME COLUMN " + colName + " TO " + colName + "_tmp");
						/*增加一个和原字段名同名的字段name*/
						sfdbsrc.RunSQL("ALTER TABLE " + tableName + " ADD " + colName + toType);
						/*将原字段name_tmp数据更新到增加的字段name*/
						sfdbsrc.RunSQL("UPDATE " + tableName + " SET " + colName + "= trim(" + colName + "_tmp)");
						/*更新完，删除原字段name_tmp*/
						sfdbsrc.RunSQL("ALTER TABLE " + tableName + " DROP COLUMN " + colName + "_tmp");
					}
					break;
				case MySQL:
				case KingBaseR6ForMySQL:
					toType = dataType.equals("String") ? " VARCHAR(20)" : " INT";
					if (dataType.equals("String") || dataType.equals("Int"))
						sfdbsrc.RunSQL("alter table  " + tableName + " modify " + colName + toType);
					break;
				case PostgreSQL:
				case UX:
				case HGDB:
					toType = dataType.equals("String") ? " type character varying(20)" : " INT";
					if (dataType.equals("String") || dataType.equals("Int"))
						sfdbsrc.RunSQL("ALTER TABLE " + tableName + " ALTER column " + colName + toType);
					break;
				default:
					break;
			}
		}
		return;
	}
	/**
	 获得数据表字段描述的SQL
	*/
	public static String SQLOfTableFieldDesc(String table,DBType dbType)
	{
		if (dbType == DBType.MSSQL)
		{
			return "SELECT column_name as FName,data_type as FType,CHARACTER_MAXIMUM_LENGTH as FLen from information_schema.columns where table_name='" + table + "'";
		}

		if (dbType == DBType.Oracle || dbType == DBType.KingBaseR3 || dbType == DBType.KingBaseR6
			|| dbType == DBType.DM || dbType == DBType.GBASE8CByOracle)
		{
		}

		if (SystemConfig.isMySQLFamily(dbType))
		{

		}

		if (dbType == DBType.PostgreSQL)
		{

		}
		throw new RuntimeException("@没有涉及到的数据库类型");
	}
	/**
	 删除指定字段的约束

	 param table 表名
	 param colName 列名
	 @return 返回删除约束的个数
	*/
	public static int DropConstraintOfSQL(String table, String colName)
	{

		if (SystemConfig.getAppCenterDBType() == DBType.MSSQL)
		{
			//获得约束.
			String sql = "select b.name from sysobjects b join syscolumns a on b.id = a.cdefault ";
			sql += " where a.id = object_id('" + table + "') ";
			sql += " and a.Name='" + colName + "' ";
			//遍历并删除它们.
			DataTable dt = DBAccess.RunSQLReturnTable(sql);
			for (DataRow dr : dt.Rows)
			{
				String name = dr.getValue(0).toString();
				DBAccess.RunSQL("exec('alter table " + table + " drop constraint " + name + " ' )");
			}
			//返回执行的个数.
			return dt.Rows.size();
		}

		return 0;
	}
	/**
	 获得约束

	 param table
	 @return
	*/
	public static String SQLOfTableFieldYueShu(String table,DBType dbType)
	{
		if (dbType== DBType.MSSQL)
		{
			return "SELECT b.name, a.name FName from sysobjects b join syscolumns a on b.id = a.cdefault where a.id = object_id('" + table + "') ";
		}

		if (dbType == DBType.Oracle || dbType == DBType.DM || dbType == DBType.KingBaseR3
			|| dbType == DBType.KingBaseR6 || dbType == DBType.GBASE8CByOracle)
		{

		}

		if (SystemConfig.isMySQLFamily(dbType))
		{

		}

		if (dbType == DBType.PostgreSQL)
		{

		}
		throw new RuntimeException("@没有涉及到的数据库类型");

	}



	 /// <summary>
    /// 是否大小写敏感
    /// </summary>
    public static Boolean IsCaseSensitive() throws Exception
    {
    	if (DBAccess.IsExitsObject("TEST") == true)
            DBAccess.RunSQL("DROP TABLE TEST ");


   		if (DBAccess.IsExitsObject("test") == true)
            DBAccess.RunSQL("DROP TABLE test ");

            String mysql = "CREATE TABLE TEST(OID int NOT NULL )";
            DBAccess.RunSQL(mysql);
            if (DBAccess.IsExitsObject("test") == false)
            {
                DBAccess.RunSQL("DROP TABLE TEST ");
                return true;
            }
            if (DBAccess.IsExitsTableCol("test", "oid") == false)
            {
                DBAccess.RunSQL("DROP TABLE TEST ");
                return true;
            }

            return false;


    }

	public static void SaveBytesToDB(byte[] bytes, String tableName, String tablePK, String pkVal,
			String saveToFileField) throws Exception {

		// 更新文件数据到库
		ResultSet rs = null;
		Connection conn = null;
		Statement stmt = null;
		PreparedStatement pstmt = null;
		try {

			String sql = "UPDATE " + tableName + " SET " + saveToFileField + "=?" + " WHERE " + tablePK + " =?";

			if (SystemConfig.getAppCenterDBType() == DBType.MSSQL) {
				conn = DBAccess.getGetAppCenterDBConn_MSSQL();
				pstmt = conn.prepareStatement(sql);
			} else if (SystemConfig.getAppCenterDBType() == DBType.Oracle
					|| SystemConfig.getAppCenterDBType() == DBType.KingBaseR3
					|| SystemConfig.getAppCenterDBType() == DBType.KingBaseR6
					|| SystemConfig.getAppCenterDBType() == DBType.DM
					|| SystemConfig.getAppCenterDBType() == DBType.GBASE8CByOracle
			) {
				conn = DBAccess.getGetAppCenterDBConn_Oracle();
				pstmt = conn.prepareStatement(sql);
			} else if (SystemConfig.isMySQLFamily(SystemConfig.getAppCenterDBType())) {
				conn = DBAccess.getGetAppCenterDBConn_MySQL();
				pstmt = conn.prepareStatement(sql);
			} else if (SystemConfig.getAppCenterDBType() == DBType.PostgreSQL ||SystemConfig.getAppCenterDBType() == DBType.HGDB) {
				conn = DBAccess.getGetAppCenterDBConn_PSQL();
				pstmt = conn.prepareStatement(sql);
			}

			// 数据库字段类型不一致增加判断

			pstmt.setBytes(1, bytes);
			setPrimaryKeyParameter(pstmt, conn, tableName, tablePK, pkVal);
			pstmt.execute();
		} catch (Exception ex) {
			if (SystemConfig.getAppCenterDBType().getValue() == DBType.MSSQL.getValue()){
				if (DBAccess.IsExitsTableCol(tableName, saveToFileField) == false)
				{
					/*如果没有此列，就自动创建此列.*/
					String sql = "ALTER TABLE " + tableName + " ADD  " + saveToFileField + " Image ";
					DBAccess.RunSQL(sql);
					SaveBytesToDB(bytes, tableName, tablePK, pkVal, saveToFileField);
					return;
				}
			}
			if (SystemConfig.getAppCenterDBType().getValue() == DBType.PostgreSQL.getValue() || SystemConfig.getAppCenterDBType().getValue() == DBType.HGDB.getValue()){
				if (DBAccess.IsExitsTableCol(tableName, saveToFileField) == false)
				{
					/*如果没有此列，就自动创建此列.*/
					String sql = "ALTER TABLE " + tableName + " ADD COLUMN " + saveToFileField + " bytea ";
					DBAccess.RunSQL(sql);
					SaveBytesToDB(bytes, tableName, tablePK, pkVal, saveToFileField);
					return;
				}
			}
			if (SystemConfig.getAppCenterDBType() == DBType.Oracle|| SystemConfig.getAppCenterDBType() == DBType.DM || SystemConfig.getAppCenterDBType() == DBType.GBASE8CByOracle ){
				if (DBAccess.IsExitsTableCol(tableName, saveToFileField) == false)
				{

					/*如果没有此列，就自动创建此列.*/
					//修改数据类型   oracle 不存在image类型   edited by qin 16.7.1
					String sql = "ALTER TABLE " + tableName + " ADD  " + saveToFileField + " blob ";
					DBAccess.RunSQL(sql);
					SaveBytesToDB(bytes,tableName, tablePK, pkVal, saveToFileField);
					return;

				}
			}
			if (SystemConfig.getAppCenterDBType().getValue() == DBType.KingBaseR3.getValue()
					|| SystemConfig.getAppCenterDBType().getValue() == DBType.KingBaseR6.getValue()){
				if (DBAccess.IsExitsTableCol(tableName, saveToFileField) == false)
				{

					/*如果没有此列，就自动创建此列.*/
					//修改数据类型   oracle 不存在image类型   edited by qin 16.7.1
					String sql = "ALTER TABLE " + tableName + " ADD  COLUMN  " + saveToFileField + "  blob ";
					DBAccess.RunSQL(sql);
					SaveBytesToDB(bytes,tableName, tablePK, pkVal, saveToFileField);
					return;

				}
			}
			if (SystemConfig.isMySQLFamily(SystemConfig.getAppCenterDBType())){
				if (DBAccess.IsExitsTableCol(tableName, saveToFileField) == false)
				{
					/*如果没有此列，就自动创建此列.*/
					String sql = "ALTER TABLE " + tableName + " ADD  " + saveToFileField + " LONGBLOB NULL ";
					DBAccess.RunSQL(sql);
					SaveBytesToDB(bytes,tableName, tablePK, pkVal, saveToFileField);
					return;
				}
			}

			throw new RuntimeException(ex);
		} finally {
			try {
				if (rs != null)
					rs.close();
				if (stmt != null)
					stmt.close();
				if (pstmt != null)
					pstmt.close();
				if (conn != null)
					conn.close();
			} catch (SQLException ex) {
				Log.DebugWriteError(ex.getMessage());
			}
		}

		return;
	}

	/**
	 * 保存文件到数据库
	 *
	 * param fullFileName
	 *            完成的文件路径
	 * param tableName
	 *            表名称
	 * param tablePK
	 *            表主键
	 * param pkVal
	 *            主键值
	 * param saveToFileField
	 *            保存到字段
	 * @throws Exception
	 */
	public static void SaveFileToDB(String fullFileName, String tableName, String tablePK, String pkVal,
			String saveToFileField) throws Exception {

		// 读取文件内容
		FileInputStream fs = null;
		byte[] bytes = null;
		String line = "";
		try {
			fs = new FileInputStream(fullFileName);
			int len = fs.available();
			bytes = new byte[len];
			fs.read(bytes);

			//执行保存.
			SaveBytesToDB(bytes, tableName, tablePK, pkVal, saveToFileField);
		} catch (Exception ex) {
			Log.DebugWriteError(ex.getMessage());
		} finally {
			if (fs != null) {
				fs.close();
			}
		}

	}

	/**
	 * 保存文件到数据库
	 * param tableName
	 *            表名称
	 * param tablePK
	 *            表主键
	 * param pkVal
	 *            主键值
	 * param saveToFileField
	 *            保存到字段
	 * @throws Exception
	 */
	public static void SaveBigTextToDB(String docs, String tableName, String tablePK, String pkVal,
			String saveToFileField) throws Exception {
		//对于特殊的数据库进行判断.
		if (SystemConfig.getAppCenterDBType() == DBType.Oracle
				//|| SystemConfig.getAppCenterDBType() == DBType.PostgreSQL
				|| SystemConfig.getAppCenterDBType() == DBType.DM
				||  SystemConfig.getAppCenterDBType() == DBType.KingBaseR3
				||  SystemConfig.getAppCenterDBType() == DBType.KingBaseR6)
		{
			SaveBytesToDB(docs.getBytes("UTF-8"),tableName, tablePK, pkVal, saveToFileField);
			return;
		}
		Paras ps = new Paras();
		ps.SQL = new StringBuilder("UPDATE ")
			.append(tableName)
			.append(" SET ")
			.append(saveToFileField)
			.append("=")
			.append(SystemConfig.getAppCenterDBVarStr())
			.append("MyDocs WHERE ")
			.append(tablePK)
			.append("=")
			.append(SystemConfig.getAppCenterDBVarStr())
			.append("PKVal")
			.toString();
		ps.Add("MyDocs", docs);
		ps.Add("PKVal", pkVal);

		try
		{
			DBAccess.RunSQL(ps);
		}
		catch (Exception ex)
		{
			/*如果没有此列，就自动创建此列.*/
			if (DBAccess.IsExitsTableCol(tableName, saveToFileField) == false)
			{
				String sql = "ALTER TABLE " + tableName + " ADD  " + saveToFileField + " text ";
				DBAccess.RunSQL(sql);
				DBAccess.RunSQL(ps);
				return;
			}
			throw ex;
		}
	}

	/**
	 * 从数据库里提取文件
	 *
	 * param fullFileName
	 *            要存储的文件路径
	 * param tableName
	 *            表名
	 * param tablePK
	 *            表主键
	 * param pkVal
	 *            主键值
	 * param fileSaveField
	 *            字段
	 * @throws IOException
	 */
	public static byte[] GetFileFromDB(String fullFileName, String tableName, String tablePK, String pkVal,
			String fileSaveField) throws IOException {

        fullFileName = Paths.get(fullFileName).normalize().toString();
		// 清空文件内容
		File file = new File(fullFileName);
		if (file.exists()) {
			file.delete();
		}
		file.createNewFile();
		// 清空文件内容

		String strSQL = "SELECT [" + fileSaveField + "] FROM " + tableName + " WHERE " + tablePK + "='" + pkVal + "'";

		if (SystemConfig.getAppCenterDBType() == DBType.Oracle
			||SystemConfig.getAppCenterDBType() == DBType.KingBaseR3
			||SystemConfig.getAppCenterDBType() == DBType.KingBaseR6
			||SystemConfig.getAppCenterDBType() == DBType.PostgreSQL
			|| SystemConfig.getAppCenterDBType() == DBType.DM
			|| SystemConfig.getAppCenterDBType() == DBType.GBASE8CByOracle) {
			strSQL = strSQL.replace("[", "").replace("]", "");
		}

		if (SystemConfig.isMySQLFamily(SystemConfig.getAppCenterDBType())) {
			strSQL = strSQL.replace("[", "`").replace("]", "`");
		}
		DataTable dt = new DataTable();
		try{
			dt = DBAccess.RunSQLReturnTable(strSQL);
		}catch(Exception ex){
			if(ex.getMessage().contains("Unknown column"))
				throw new RuntimeException("err@还没有上传模板");
			throw new RuntimeException(ex.getMessage());
		}

		byte[] byteFile = null;
		try {
			if (dt.Rows.size() > 0) {
				if (dt.Rows.get(0).getValue(0) != null && !"".equals(dt.Rows.get(0).getValue(0))) {
					Object a = dt.Rows.get(0).getValue(0);
					if (a instanceof java.sql.Blob) {
						java.sql.Blob b = (java.sql.Blob) dt.getValue(0, 0);
						InputStream is = b.getBinaryStream();
						byteFile = new byte[(int) b.length()];
						is.read(byteFile);
						is.close();
					} else if (a instanceof java.lang.String) {
						byteFile = ((String) a).getBytes("UTF-8");
					} else {
						byteFile = (byte[]) dt.getValue(0, 0);
					}
					FileOutputStream fos = null;
					try {
						fos = new FileOutputStream(fullFileName);
						fos.write(byteFile);
					} finally {
						if (fos != null) {
							fos.close();
						}
					}
				}
			}
		} catch (Exception ex) {
			throw new RuntimeException(ex);
		}
		return byteFile;
	}

	/**
	 * 从数据库一个表里把img字段读取出来，转化成string返回.
	 *
	 * param fullFileName
	 *            要存储的文件路径名称
	 * param tableName
	 *            表名称
	 * param tablePK
	 *            表主键
	 * param pkVal
	 *            主键值
	 * param fileSaveField
	 *            表字段
	 * @return 读取出来的文本文件
	 * @throws IOException
	 */
	public static String GetTextFileFromDB(String fullFileName, String tableName, String tablePK, String pkVal,
			String fileSaveField) throws IOException {
		GetFileFromDB(fullFileName, tableName, tablePK, pkVal, fileSaveField);
		return DataType.ReadTextFile(fullFileName);
	}

	/**
	 * 从数据库一个表里把img字段读取出来，转化成string返回.
	 *
	 * param fullFileName
	 *            要存储的文件路径名称
	 * param tableName
	 *            表名称
	 * param tablePK
	 *            表主键
	 * param pkVal
	 *            主键值
	 * param fileSaveField
	 *            表字段
	 * param codeType
	 *            编码格式
	 * @return 读取出来的文本文件
	 * @throws IOException
	 */
	public static String GetTextFileFromDB(String fullFileName, String tableName, String tablePK, String pkVal,
			String fileSaveField, String codeType) throws IOException {
		GetFileFromDB(fullFileName, tableName, tablePK, pkVal, fileSaveField);
		return DataType.ReadTextFile(fullFileName, codeType);
	}

	// 文件存储数据库处理.
	public static Paras DealParasBySQL(String sql, Paras ps) {
		Paras myps = new Paras();
		for (Para p : ps) {
			if (!sql.contains(":" + p.ParaName)) {
				continue;
			}
			myps.Add(p);
		}
		return myps;
	}

	public static int RunSP(String spName, String paraKey, Object paraVal){
		Paras pas = new Paras();
		pas.Add(paraKey, paraVal);
		return DBAccess.RunSP(spName, pas);
	}

	/**
	 * 运行存储过程
	 *
	 * param spName
	 *            名称
	 * @return 返回影响的行数
	 */
	public static int RunSP(String spName) {
		// int i = 0;
		switch (SystemConfig.getAppCenterDBType()) {
		case MSSQL:
		case Access:
			throw new RuntimeException("@没有实现...");
		case Oracle:
		case KingBaseR3:
		case KingBaseR6:
		case GBASE8CByOracle:
			throw new RuntimeException("@没有实现...");
		case Informix:
			throw new RuntimeException("@没有实现...");
		case DM:
			throw new RuntimeException("@没有实现...");
		default:
			throw new RuntimeException("Error: " + SystemConfig.getAppCenterDBType());
		}
	}

	public static int RunSPReturnInt(String spName) {
		switch (SystemConfig.getAppCenterDBType()) {
		case MSSQL:
			throw new RuntimeException("@没有实现...");
		case MySQL:
		case KingBaseR6ForMySQL:
		case GBASE8CByMySQL:
		case GBASE8A:
			throw new RuntimeException("@没有实现...");
		case Informix:
			throw new RuntimeException("@没有实现...");
		case Access:
		case Oracle:
		case KingBaseR3:
		case KingBaseR6:
		case GBASE8CByOracle:
			throw new RuntimeException("@没有实现...");
		case DM:
			throw new RuntimeException("@没有实现...");
		default:
			throw new RuntimeException("Error: " + SystemConfig.getAppCenterDBType());
		}
	}

	/**
	 * 运行存储过程
	 *
	 * param spName
	 *            名称
	 * param paras
	 *            参数
	 * @return 返回影响的行数
	 */
	public static int RunSP(String spName, Paras paras) {
		// int i = 0;
		switch (SystemConfig.getAppCenterDBType()) {
		case MSSQL:
			throw new RuntimeException("@没有实现...");
		case MySQL:
		case KingBaseR6ForMySQL:
		case GBASE8CByMySQL:
		case GBASE8A:
			throw new RuntimeException("@没有实现...");
		case Oracle:
		case KingBaseR3:
		case KingBaseR6:
		case DM:
		case GBASE8CByOracle:
			throw new RuntimeException("@没有实现...");
		case Informix:
			throw new RuntimeException("@没有实现...");
		default:
			throw new RuntimeException("Error " + SystemConfig.getAppCenterDBType());
		}
	}

	// 运行存储过程返回 DataTable
	/**
	 * 运行存储过程
	 *
	 * param spName
	 *            名称
	 * @return DataTable
	 */
	public static DataTable RunSPReTable(String spName) {
		switch (SystemConfig.getAppCenterDBType()) {
		case MSSQL:
		case Access:
		case GBASE8CByMySQL:
		case GBASE8A:
			throw new RuntimeException("@没有实现...");
		case Oracle:
		case KingBaseR3:
		case KingBaseR6:
		case DM:
		case GBASE8CByOracle:
			throw new RuntimeException("@没有实现...");
		case Informix:
			throw new RuntimeException("@没有实现...");
		default:
			throw new RuntimeException("Error " + SystemConfig.getAppCenterDBType());

		}
	}

	/**
	 * 运行存储过程
	 *
	 * param spName
	 *            名称
	 * param paras
	 *            参数
	 * @return DataTable
	 */
	public static DataTable RunSPReTable(String spName, Paras paras) {
		switch (SystemConfig.getAppCenterDBType()) {
		case MSSQL:
			throw new RuntimeException("@没有实现...");
		case Oracle:
		case KingBaseR3:
		case KingBaseR6:
		case DM:
		case GBASE8CByOracle:
			throw new RuntimeException("@没有实现...");
		case Informix:
			throw new RuntimeException("@没有实现...");
		case Access:
		default:
			throw new RuntimeException("Error " + SystemConfig.getAppCenterDBType());
		}
	}

	public static void copyDirectory(String Src, String Dst) {
		copyFolder(new File(Src), new File(Dst));
	}

	private static void copyFolder(File src, File dest) {
		try {
			if (src.isDirectory()) {
				if (!dest.exists()) {
					dest.mkdirs();
				}
				String files[] = src.list();
				for (String file : files) {
					File srcFile = new File(src, file);
					File destFile = new File(dest, file);
					// 递归复制
					copyFolder(srcFile, destFile);
				}
			} else {
				InputStream in = new FileInputStream(src);
				OutputStream out = new FileOutputStream(dest);

				byte[] buffer = new byte[1024];

				int length;

				while ((length = in.read(buffer)) > 0) {
					out.write(buffer, 0, length);
				}
				in.close();
				out.close();
			}
		} catch (Exception e) {
			Log.DebugWriteError(e.getMessage());
		}
	}

	// 运行中定义的变量
	public static Hashtable<String, Object> CurrentSys_Serial = new Hashtable<String, Object>();
	private static Hashtable<String, Object> KeyLockState = new Hashtable<String, Object>();
	private static int readCount = -1;

	/**
	 * 根据标识产生的序列号
	 *
	 * param type
	 *            OID
	 * @return
	 * @throws Exception
	 */
	public static int GenerSequenceNumber(String type) throws Exception {
		if (readCount == -1) // 系统第一次运行时
		{
			DataTable tb = DBAccess.RunSQLReturnTable("SELECT CfgKey, IntVal FROM Sys_Serial ");
			for (DataRow row : tb.Rows) {
				String str = row.getValue(0).toString().trim();
				int id = Integer.parseInt(str);
				try {
					CurrentSys_Serial.put(str, id);
					KeyLockState.put(str, false);
				} catch (java.lang.Exception e) {
				}
			}
			readCount++;
		}
		if (!CurrentSys_Serial.containsKey(type)) {
			DBAccess.RunSQL("insert into Sys_Serial values('" + type + "',1 )");
			return 1;
		}

		while (true) {
			while (!Boolean.parseBoolean(KeyLockState.get(type).toString())) {
				KeyLockState.put(type, true);
				int cur = Integer.parseInt(CurrentSys_Serial.get(type).toString());
				if (readCount++ % 10 == 0) {
					readCount = 1;
					int n = Integer.parseInt(CurrentSys_Serial.get(type).toString()) + 10;

					Paras ps = new Paras();
					ps.Add("intVal", n);
					ps.Add("CfgKey", type);

					String upd = new StringBuilder("update Sys_Serial set intVal=")
						.append(SystemConfig.getAppCenterDBVarStr())
						.append("intVal WHERE CfgKey=")
						.append(SystemConfig.getAppCenterDBVarStr())
						.append("CfgKey")
						.toString();
					DBAccess.RunSQL(upd, ps);
				}

				cur++;
				CurrentSys_Serial.put(type, cur);
				KeyLockState.put(type, false);
				return cur;
			}
		}
	}

	/**
	 * 通过table的第1列，组成一个查询的where in 字符串.
	 *
	 * param dt
	 * @return
	 */
	public static String GenerWhereInPKsString(DataTable dt) {
		String pks = "";
		for (DataRow dr : dt.Rows) {
			pks += "'" + dr.getValue(0) + "',";
		}
		if ("".equals(pks))
			return "";
		return pks.substring(0, pks.length() - 1);
	}

	/**
	 * 生成 GenerOIDByGUID.
	 * 建议使用 GenerOIDByGUIDWithCollisionCheck(String tableName) 方法以避免碰撞。
	 *
	 * @return
	 */
	public static int GenerOIDByGUID() {
		/*
		 * warning int i = CRC32Helper.GetCRC32(Guid.NewGuid().toString());
		 */
		int i = CRC32Helper.GetCRC32(UUID.randomUUID().toString());
		if (i <= 0) {
			i = -i;
		}
		return i;
	}
	public static int GenerOIDByGUIDWithCollisionCheck(String tableName){
		return GenerOIDByGUIDWithCollisionCheck(tableName,"");
	}
	/**
	 * 生成 GenerOIDByGUID，带碰撞检测和重试机制。
	 * 通过检查指定表中是否已存在该 OID 来避免碰撞。
	 * 
	 * @param tableName 要检查的表名（如 "ND123"），如果为 null 或空字符串则不进行碰撞检测
	 * @return 生成的唯一 OID
	 */
	public static int GenerOIDByGUIDWithCollisionCheck(String tableName,String pk) {
		final int MAX_RETRIES = 10; // 最大重试次数
		int retries = 0;
		
		while (retries < MAX_RETRIES) {
			int oid = GenerOIDByGUID();
			
			// 如果未提供表名，则不进行碰撞检测（保持向后兼容）
			if (tableName == null || tableName.trim().isEmpty()) {
				return oid;
			}
			
			// 检查该 OID 是否在指定表中已存在
			try {
				String sql = "SELECT "+pk+" FROM " + tableName.trim() + " WHERE "+pk+"=" + oid;
				if (!IsExits(sql)) {
					// OID 不存在，返回
					return oid;
				}
				// OID 已存在，继续重试
				retries++;
			} catch (Exception e) {
				// 如果表不存在或其他错误，记录日志但继续重试
				// 避免因为表不存在而阻塞 OID 生成
				if (retries == 0) {
					Log.DefaultLogWriteLineWarning("检查 OID 碰撞时出错，表名：" + tableName + "，错误：" + e.getMessage());
				}
				// 如果表不存在，直接返回生成的 OID（可能是新表）
				String errorMsg = e.getMessage();
				if (errorMsg != null && (errorMsg.contains("不存在") || errorMsg.contains("does not exist"))) {
					return oid;
				}
				retries++;
			}
		}
		
		// 如果重试次数达到上限仍未找到唯一 OID，记录警告并返回最后一次生成的 OID
		// 这种情况虽然概率极低，但理论上仍可能发生
		Log.DefaultLogWriteLineWarning("GenerOIDByGUIDWithCollisionCheck 达到最大重试次数，可能存在碰撞风险，表名：" + tableName);
		return GenerOIDByGUID();
	}

	/**
	 * 生成 GenerOIDByGUID.
	 *
	 * @return
	 */
	public static int GenerOIDByGUID(String strs) {
		int i = CRC32Helper.GetCRC32(strs);
		if (i <= 0) {
			i = -i;
		}
		return i;
	}

	/**
	 * 生成 GenerGUID
	 *
	 * @return
	 */
	public static String GenerGUID() {
		return GenerGUID(0,null,null);
	}
	public static String GenerGUID(int length) {
		return GenerGUID(length,null,null);
	}

	public static String GenerGUID(int length,String ptable,String colName) {
		String guid = UUID.randomUUID().toString().replace("-", "");
		if(length==0)
			return guid;
		if(ptable ==null)
			return guid.substring(0,length);
		while (true)
		{
			String str = guid.substring(0,length);
			String sql = "SELECT COUNT(" + colName + ") as Num FROM " + ptable + " WHERE " + colName + " ='" + str + "'";
			if (DBAccess.RunSQLReturnValInt(sql) == 0)
				return str;
		}
	}
	/**
	 * 锁定OID
	 */
	private static boolean lock_OID = false;
	/**
	 * 产生一个OID
	 *
	 * @return
	 * @throws Exception
	 */
	public static int GenerOID() {
		lock_OID = true;
		if (DBAccess.RunSQL("UPDATE Sys_Serial SET IntVal=IntVal+1 WHERE CfgKey='OID'") == 0) {
			DBAccess.RunSQL("INSERT INTO Sys_Serial (CfgKey,IntVal) VALUES ('OID',100)");
		}
		int oid = DBAccess.RunSQLReturnValInt("SELECT  IntVal FROM Sys_Serial WHERE CfgKey='OID'");
		lock_OID = false;
		return oid;
	}


	public static long GenerOID(long len){
		long oid = 0;
		while(lock_OID){
			lock_OID = false;
			if (DBAccess.RunSQL("UPDATE Sys_Serial SET IntVal=IntVal+"+len+" WHERE CfgKey='OID'") == 0) {
				DBAccess.RunSQL("INSERT INTO Sys_Serial (CfgKey,IntVal) VALUES ('OID',100)");
			}
			oid = DBAccess.RunSQLReturnValInt("SELECT  IntVal FROM Sys_Serial WHERE CfgKey='OID'");

		}
		lock_OID = true;
		return oid-len;
	}
	public static long GenerOID(String cfgKey,long len){
		long oid = 0;
		while(lock_OID){
			lock_OID = false;
			if (DBAccess.RunSQL("UPDATE Sys_Serial SET IntVal=IntVal+"+len+" WHERE CfgKey='"+cfgKey+"'") == 0) {
				long curOID = 100+len;
				DBAccess.RunSQL("INSERT INTO Sys_Serial (CfgKey,IntVal) VALUES ('"+cfgKey+"',"+curOID+")");
			}
			Paras ps = new Paras();
			ps.SQL = "SELECT IntVal FROM Sys_Serial WHERE CfgKey=" + SystemConfig.getAppCenterDBVarStr() + "CfgKey";
			ps.Add("CfgKey", cfgKey);
			oid = DBAccess.RunSQLReturnValInt(ps);

		}
		lock_OID = true;
		return oid-len;
	}
	// 第二版本的生成 OID。
	/**
	 * 锁
	 */
	private static boolean lock_HT_CfgKey = false;
	private static Hashtable<String, Object> lock_HT = new Hashtable<String, Object>();
	private static Hashtable<String, Object> lock_Len_HT = new Hashtable<String, Object>();
	public static long GenerOID(String cfgKey){
		long num=-1;
		while(num<0){
			num = GenerOIDExt(cfgKey);
		}
		return num;
	}
	/**
	 * 生成唯一的序列号
	 *
	 * param cfgKey
	 *            配置信息
	 * @return 唯一的序列号
	 * @throws Exception
	 */
	public static long GenerOIDExt(String cfgKey) {
		long num = -1;
		Object lockHT = lock_HT.get(cfgKey);
		if(lockHT == null)
			lock_HT.put(cfgKey,true);
		Object lockLenHT = lock_Len_HT.get(cfgKey);
		if(lockLenHT == null)
			lock_Len_HT.put(cfgKey,true);
		boolean isRunSQL = false;
		while(lock_HT.get(cfgKey).equals(true)&&lock_Len_HT.get(cfgKey).equals(true)){
			lock_HT.put(cfgKey,false);
			lock_Len_HT.put(cfgKey,false);
			Paras ps = new Paras();
			ps.Add("CfgKey", cfgKey);
			String sql = "UPDATE Sys_Serial SET IntVal=IntVal+1 WHERE CfgKey='"+cfgKey+"'";
			num = DBAccess.RunSQL(sql);
			if (num == 0) {
				sql = "INSERT INTO Sys_Serial (CFGKEY,INTVAL) VALUES ('" + cfgKey + "',100)";
				DBAccess.RunSQL(sql);
				num = 100;
			}else{
				sql = "SELECT IntVal FROM Sys_Serial WHERE CfgKey=" + SystemConfig.getAppCenterDBVarStr() + "CfgKey";
				ps.Add("CfgKey", cfgKey);
				num = DBAccess.RunSQLReturnValInt(sql, ps);
			}
			isRunSQL = true;
		}
		if(isRunSQL){
			lock_HT.put(cfgKey,true);
			lock_Len_HT.put(cfgKey,true);
		}
		return num;
	}

	// 第二版本的生成 OID。

	/**
	 * 获取一个从OID, 更新到OID. 用例: 我已经明确知道要用到260个OID, 但是为了避免多次取出造成效率浪费，就可以一次性取出
	 * 260个OID.
	 *
	 * param cfgKey
	 * param getOIDNum
	 *            要获取的OID数量.
	 * @return 从OID
	 * @throws Exception
	 */
	public static long GenerOID(String cfgKey, int len) throws Exception {
		long oid = 0;
		Object lockHT = lock_HT.get(cfgKey);
		if(lockHT == null)
			lock_HT.put(cfgKey,true);
		Object lockLenHT = lock_Len_HT.get(cfgKey);
		if(lockLenHT == null)
			lock_Len_HT.put(cfgKey,true);
		boolean isRunSQL = false;
		while(lock_HT.get(cfgKey).equals(true)&&lock_Len_HT.get(cfgKey).equals(true)){
			lock_HT.put(cfgKey,false);
			lock_Len_HT.put(cfgKey,false);
			if (DBAccess.RunSQL("UPDATE Sys_Serial SET IntVal=IntVal+"+len+" WHERE CfgKey='"+cfgKey+"'") == 0) {
				long curOID = 100+len;
				DBAccess.RunSQL("INSERT INTO Sys_Serial (CfgKey,IntVal) VALUES ('"+cfgKey+"',"+curOID+")");
			}
			Paras ps = new Paras();
			ps.SQL = "SELECT IntVal FROM Sys_Serial WHERE CfgKey=" + SystemConfig.getAppCenterDBVarStr() + "CfgKey";
			ps.Add("CfgKey", cfgKey);
			oid = DBAccess.RunSQLReturnValInt(ps);
			isRunSQL = true;
		}
		if(isRunSQL){
			lock_HT.put(cfgKey,true);
			lock_Len_HT.put(cfgKey,true);
		}
		return oid-len;
	}

	public static int GenerOIDByKey32(String intKey) throws Exception {
		Paras ps = new Paras();
		ps.Add("CfgKey", intKey);

		String sql = "";
		sql = "UPDATE Sys_Serial SET IntVal=IntVal+1 WHERE CfgKey=" + SystemConfig.getAppCenterDBVarStr() + "CfgKey";
		int num = DBAccess.RunSQL(sql, ps);
		if (num == 0) {
			sql = "INSERT INTO Sys_Serial (CFGKEY,INTVAL) VALUES (" + SystemConfig.getAppCenterDBVarStr()
					+ "CfgKey,'100')";
			DBAccess.RunSQL(sql, ps);
			return Integer.parseInt("100");
		}
		sql = "SELECT IntVal FROM Sys_Serial WHERE CfgKey=" + SystemConfig.getAppCenterDBVarStr() + "CfgKey";
		int val = DBAccess.RunSQLReturnValInt(sql, ps);
		return val;
	}

	public static long GenerOID(String table, String intKey) throws Exception {
		Paras ps = new Paras();
		ps.Add("CfgKey", intKey);

		String sql = "";
		sql = new StringBuilder("UPDATE ")
			.append(table)
			.append(" SET IntVal=IntVal+1 WHERE CfgKey=")
			.append(SystemConfig.getAppCenterDBVarStr())
			.append("CfgKey")
			.toString();
		int num = DBAccess.RunSQL(sql, ps);
		if (num == 0) {
			sql = new StringBuilder("INSERT INTO ")
				.append(table)
				.append(" (CFGKEY,INTVAL) VALUES (")
				.append(SystemConfig.getAppCenterDBVarStr())
				.append("CfgKey,100)")
				.toString();
			DBAccess.RunSQL(sql, ps);
			return Integer.parseInt(intKey + "100");
		}
		sql = new StringBuilder("SELECT  IntVal FROM ")
			.append(table)
			.append(" WHERE CfgKey=")
			.append(SystemConfig.getAppCenterDBVarStr())
			.append("CfgKey")
			.toString();
		int val = DBAccess.RunSQLReturnValInt(sql, ps);

		return Long.parseLong(intKey + (new Integer(val)).toString());
	}

	// 取得连接对象 ，CS、BS共用属性【关键属性】
	public static Connection getGetAppCenterDBConn_MSSQL() throws Exception {

		return ContextHolderUtils.getInstance().getDataSource().getConnection();
	}

	private static Hashtable<String, Connection> _HashtableConn = null;

	public static void SetConnOfTransactionForMySQL(String buessID, Connection conn) {
		if (_HashtableConn == null)
			_HashtableConn = new Hashtable();

		_HashtableConn.put(buessID, conn);
	}

	public static Connection GetConnOfTransactionForMySQL(String buessID) throws Exception {
		if (buessID == null)
			return null;

		if (_HashtableConn == null) {
			_HashtableConn = new Hashtable();
			return null;
		}

		if (_HashtableConn.containsKey(buessID) == false)
			return null;

		Connection conn = _HashtableConn.get(buessID);
		return conn;
	}

	/**
	 * 手动事务（{@link #DoTransactionBegin}）在 Hashtable 中绑定的连接。
	 * 历史命名含 MySQL，实际各库类型共用同一套绑定逻辑。
	 */
	private static final class RunSqlConn {
		final Connection connection;
		/** 为 true 表示来自手动事务，勿在单次 SQL 的 finally 中 close */
		final boolean manualTransaction;
		RunSqlConn(Connection connection, boolean manualTransaction) {
			this.connection = connection;
			this.manualTransaction = manualTransaction;
		}
	}

	/**
	 * RunSQL/RunSQLReturnTable 取连接：若已 DoTransactionBegin，则复用绑定连接，否则从连接池按库类型取新连接（由调用方在 finally 中关闭）。
	 */
	private static RunSqlConn obtainRunSqlConnection() throws Exception {
		Connection tx = GetConnOfTransactionForMySQL(WebUser.getNo());
		if (tx != null) {
			return new RunSqlConn(tx, true);
		}
		switch (getAppCenterDBType()) {
		case MSSQL:
			return new RunSqlConn(getGetAppCenterDBConn_MSSQL(), false);
		case Oracle:
		case GBASE8CByOracle:
		case KingBaseR3:
		case KingBaseR6:
			return new RunSqlConn(getGetAppCenterDBConn_Oracle(), false);
		case MySQL:
		case KingBaseR6ForMySQL:
		case GBASE8A:
		case GBASE8CByMySQL:
			return new RunSqlConn(getGetAppCenterDBConn_MySQL(), false);
		case PostgreSQL:
		case HGDB:
			return new RunSqlConn(getGetAppCenterDBConn_PSQL(), false);
		case DM:
			return new RunSqlConn(getGetAppCenterDBConn_Oracle(), false);
		default:
			throw new RuntimeException("发现未知的数据库连接类型！");
		}
	}

	public static Connection getGetAppCenterDBConn_MySQL() throws Exception {

		return ContextHolderUtils.getInstance().getDataSource().getConnection();

		/*
		 * String id= WebUser.getNoOfRel(); if (id==null) return
		 * ContextHolderUtils.getInstance().getDataSource().getConnection();
		 *
		 * Connection conn= GetConn(id); if (conn==null) return
		 * ContextHolderUtils.getInstance().getDataSource().getConnection();
		 *
		 * return conn;
		 */

	}

	public static Connection getGetAppCenterDBConn_Oracle() throws Exception {

		return ContextHolderUtils.getInstance().getDataSource().getConnection();
	}
	public static Connection getGetAppCenterDBConn_PSQL() throws Exception {

		return ContextHolderUtils.getInstance().getDataSource().getConnection();
	}

	public static Connection getGetAppCenterDBConn_GBASE8CByOracle() throws Exception {

		return ContextHolderUtils.getInstance().getDataSource().getConnection();
	}
	// 取得连接对象 ，CS、BS共用属性

	/**
	 * AppCenterDBType
	 */
	public static DBType getAppCenterDBType() {
		return SystemConfig.getAppCenterDBType();
	}


	public static String _connectionUserID = null;
	/**
	 连接用户的ID
	*/
	public static String getConnectionUserID()throws Exception
	{
		if (_connectionUserID == null)
		{
			String[] strs = SystemConfig.getAppCenterDSN().split("[;]", -1);
			for (String str : strs)
			{
				if (str.toLowerCase().contains("user ") == true)
				{
					_connectionUserID = str.split("[=]", -1)[1];
					break;
				}
			}
		}
		return _connectionUserID;
	}

	// 运行 SQL

	// 通过主应用程序在其他库上运行sql

	// pk
	/**
	 * 建立主键
	 *
	 * param tab
	 *            物理表
	 * param pk
	 *            主键
	 * @throws Exception
	 */
	public static void CreatePK(String tab, String pk, DBType db) {
		if (tab == null || "".equals(tab))
			return;

		if (DBAccess.IsExitsTabPK(tab)) {
			return;
		}
		String sql="";
		switch (db)
		{
			case Informix:
				sql = "ALTER TABLE " + tab.toUpperCase() + " ADD CONSTRAINT  PRIMARY KEY(" + pk + ") CONSTRAINT " + tab + "pk ";
				break;
			case MySQL:
			case KingBaseR6ForMySQL:
				sql = "ALTER TABLE " + tab + " ADD CONSTRAINT  " + tab + "px PRIMARY KEY(" + pk + ")";
				break;
            case DM:
                sql = "ALTER TABLE " + tab.toUpperCase() + " ADD CONSTRAINT " + tab.toUpperCase() + "_PK PRIMARY KEY(" + pk.toUpperCase() + ")";
                break;
			case HGDB:
				sql="ALTER TABLE " + tab.toUpperCase() + " ADD  PRIMARY KEY (" + pk.toUpperCase() + ")";
				break;
			default:
				sql = "ALTER TABLE " + tab.toUpperCase() + " ADD CONSTRAINT " + tab + "pk PRIMARY KEY(" + pk.toUpperCase() + ")";
				break;
		}

		//这个地方不应该出现异常, 需要处理一下在向数据库计划流程中出现.
		try
		{
			DBAccess.RunSQL(sql);
		}
		catch (Exception ex)
		{
		}
	}

	public static void CreatePK(String tab, String pk1, String pk2, DBType db) {

		if (DBAccess.IsExitsTabPK(tab)) {
			return;
		}

		String sql;
		sql = "ALTER TABLE " + tab.toUpperCase() + " ADD CONSTRAINT " + tab + "pk  PRIMARY KEY(" + pk1.toUpperCase()
				+ "," + pk2.toUpperCase() + ")";

		DBAccess.RunSQL(sql);
	}

	public static void CreatePK(String tab, String pk1, String pk2, String pk3, DBType db) {

		if (DBAccess.IsExitsTabPK(tab)) {
			return;
		}

		String sql;

		sql = "ALTER TABLE " + tab.toUpperCase() + " ADD CONSTRAINT " + tab + "pk PRIMARY KEY(" + pk1.toUpperCase()
				+ "," + pk2.toUpperCase() + "," + pk3.toUpperCase() + ")";
		DBAccess.RunSQL(sql);
	}
	public static void DropIndex(String table, String idxName) throws Exception {
		String sql = "";
		switch (SystemConfig.getAppCenterDBType())
		{
			case HGDB:
				sql = "DROP INDEX IF EXISTS " + idxName;
				break;
			default:
				break;
		}
		try{
			if(!sql.equals("")){
				DBAccess.RunSQL(sql);
			}
		}catch (Exception ex)
		{

		}
	}
	public static void CreatIndex(String table, String fields) throws Exception {
		if(DBAccess.IsView(table))
			return;
		String myFields = fields.replace(",", "_");
		String idxName = table + "_" + myFields;
		if (DBAccess.IsExitsTableIndex(table, idxName) == true)
			return;
		String sql = "CREATE INDEX " + idxName + " ON " + table + " (" + fields + ")";
		try {
            DBAccess.RunSQL(sql);
        } catch (Exception e) {
            // 忽略错误.
            // Log.DebugWriteError(e);
        }
	}
	// index
	public static void CreatIndex(String table, String fields, DBType db) {

		String myFields = fields.replace(",", "_");
		String idxName = table + "_" + myFields;
		try {
			if (DBAccess.IsExitsTableIndex(table, idxName)) return;
		} catch (Exception ex) {
			Log.DebugWriteError(ex);
		}
		String sql="";
		switch (db)
		{
			case HGDB:
				sql="CREATE INDEX ON " + table+ " USING btree (" + fields + ")";
				break;
			default:
				 sql = "CREATE INDEX " + idxName + " ON " + table + " (" + fields + ")";
				break;
		}

        try {
            DBAccess.RunSQL(sql);
        } catch (Exception e) {
            // 忽略错误.
            // Log.DebugWriteError(e);
        }

	}

	public static void CreatIndex(String table, String pk1, String pk2) {
		String idxName = table + "_" + pk1+"_"+pk2;
		try {
			if (DBAccess.IsExitsTableIndex(table, idxName)) return;
		} catch (Exception ex) {
			Log.DebugWriteError(ex);
		}
        try {
            DBAccess.RunSQL("CREATE INDEX " + idxName + " ON " + table + " (" + pk1 + "," + pk2 + ")");
        } catch (Exception e) {
            // 忽略错误.
            // Log.DebugWriteError(e);
        }
	}

	public static void CreatIndex(String table, String pk1, String pk2, String pk3) {
		String idxName = table + "_" + pk1 + "_" + pk2+"_"+pk3;
		try {
			if (DBAccess.IsExitsTableIndex(table, idxName)) return;
		} catch (Exception ex) {
			Log.DebugWriteError(ex);
		}
        try {
            DBAccess.RunSQL("CREATE INDEX " + idxName + " ON " + table + " (" + pk1 + "," + pk2 + "," + pk3 + ")");
        } catch (Exception e) {
            // 忽略错误.
            // Log.DebugWriteError(e);
        }
	}




	public static DataTable ReadProText(String proName) throws Exception {
		String sql = "";
		switch (SystemConfig.getAppCenterDBType()) {
		case Oracle:
		case KingBaseR3:
		case KingBaseR6:
		case DM:
		case GBASE8CByOracle:
			sql = "SELECT text FROM user_source WHERE name=UPPER('" + proName + "') ORDER BY LINE ";
			break;
		default:
			sql = "SP_Help  " + proName;
			break;
		}

		try {
			return DBAccess.RunSQLReturnTable(sql);
		} catch (java.lang.Exception e) {
			sql = "select * from Port_Emp WHERE 1=2";
			return DBAccess.RunSQLReturnTable(sql);
		}
	}
	public static void RunSQLScript(String sqlOfScriptFilePath) {
		RunSQLScript(sqlOfScriptFilePath,true);
	}
	public static void RunSQLScript(String sqlOfScriptFilePath,boolean isCutDoubleJianHao){

		String str = DataType.ReadTextFile(sqlOfScriptFilePath);
		if (SystemConfig.getAppCenterDBType() == DBType.KingBaseR3
				|| SystemConfig.getAppCenterDBType() == DBType.KingBaseR6ForMySQL
				|| SystemConfig.getAppCenterDBType() == DBType.KingBaseR8
				|| SystemConfig.getAppCenterDBType() == DBType.KingBaseR6)
			str = str.replace("Sys_Enum", "Sys_Enums");
		String[] strs = str.split("[;]", -1);
		for (String s : strs) {
			if (DataType.IsNullOrEmpty(s)) {
				continue;
			}

			if (isCutDoubleJianHao == true && s.contains("--")) {
				continue;
			}

			if (s.contains("/*")) {
				continue;
			}

			DBAccess.RunSQL(s);
		}
	}

	/**
	 * 执行具有Go的sql 文本。
	 *
	 * param sqlOfScriptFilePath
	 * @throws IOException
	 * @throws Exception
	 */
	public static void RunSQLScriptGo(String sqlOfScriptFilePath) throws IOException, Exception {
		String str = DataType.ReadTextFile(sqlOfScriptFilePath);
		/*
		 * warning String[] strs = str.split(new String[] { "--GO--" },
		 * StringSplitOptions.RemoveEmptyEntries);
		 */
		String[] strs = str.split("--GO--");
		for (String s : strs) {
			/*
			 * warning if (DataType.IsNullOrEmpty(s) ||
			 * StringHelper.isNullOrWhiteSpace(s)) { continue; }
			 */
			if (DataType.IsNullOrEmpty(s)) {
				continue;
			}

			// if (s.contains("--"))
			// continue;

			if (s.contains("/**")) {
				continue;
			}

			String mysql = s.replace("--GO--", "");
			if (DataType.IsNullOrEmpty(mysql.trim())) {
				continue;
			}

			DBAccess.RunSQL(mysql);
		}
	}

	public static void RunSQLs(String sql) {
		if (DataType.IsNullOrEmpty(sql)) {
			return;
		}

		sql = sql.replace("@GO", "~");
		sql = sql.replace("@", "~");
		String[] strs = sql.split("[~]", -1);
		for (String str : strs) {
			if (DataType.IsNullOrEmpty(str)) {
				continue;
			}

			if (str.trim().startsWith("--") || str.trim().startsWith("/*")){
				continue;
			}

			RunSQL(str);
		}
	}

	/**
	 * 运行带有参数的sql
	 *
	 * param ps
	 * @return
	 * @throws Exception
	 */
	public static int RunSQL(Paras ps) {
		return RunSQL(ps.SQL, ps);
	}
	/**
	 * 运行sql
	 *
	 * param sql
	 * @return
	 * @throws Exception
	 */
	public static int RunSQL(String sql) {

		if (DataType.IsNullOrEmpty(sql) == true) {
			return 1;
		}

		Paras ps = new Paras();
		ps.SQL=sql;
		return RunSQL(ps);
	}

	public static int RunSQL(String sql, String paraKey, Object val) {
		Paras ens = new Paras();
		ens.Add(paraKey, val);
		return RunSQL(sql, ens);
	}

	public static int RunSQL(String sql, String paraKey1, Object val1, String paraKey2, Object val2) {
		Paras ens = new Paras();
		ens.Add(paraKey1, val1);
		ens.Add(paraKey2, val2);
		return RunSQL(sql, ens);
	}

	public static int RunSQL(String sql, String paraKey1, Object val1, String paraKey2, Object val2, String k3,
			Object v3) {
		Paras ens = new Paras();
		ens.Add(paraKey1, val1);
		ens.Add(paraKey2, val2);
		ens.Add(k3, v3);
		return RunSQL(sql, ens);
	}

	// 执行SQL锁，暂时没有用
	private static boolean lockRunSQL = false;

	/**
	 * 执行sql
	 *
	 * param sql
	 * param paras
	 * @return
	 * @throws Exception
	 */
	public static int RunSQL(String sql, Paras paras) {
		if (sql == null || sql.trim().equals("")) {
			return 1;
		}

		lockRunSQL = true;

		int result = 0;
		try {
			switch (getAppCenterDBType()) {
			case MSSQL:
				result = RunSQL_200705_SQL(sql, paras);
				break;
			case Oracle:
			case GBASE8CByOracle:
				result = RunSQL_200705_Ora(sql.replace("]", "").replace("[", ""), paras);
				break;
			case MySQL:
			case KingBaseR6ForMySQL:
			case GBASE8A:
			case GBASE8CByMySQL:
				result = RunSQL_200705_MySQL(sql, paras);
				break;
			case PostgreSQL:
			case HGDB:
				result = RunSQL_201902_PSQL(sql, paras);
				break;
			case DM:
				result = RunSQL_20191230_DM(sql.replace("]", "").replace("[", ""), paras);
				break;
			case KingBaseR3:
			case KingBaseR6:
				result = RunSQL_200705_Ora(sql.replace("]", "").replace("[", ""), paras);
				break;
			default:
				throw new RuntimeException("发现未知的数据库连接类型！");
			}
			return result;
		} catch (RuntimeException ex) {
			throw ex;
		} finally {
			lockRunSQL = false;
		}
	}

	/**
	 * 运行sql返回结果
	 *
	 * param sql
	 *            sql
	 * param paras
	 *            参数
	 * @return 执行的结果
	 * @throws Exception
	 */
	private static int RunSQL_200705_SQL(String sql, Paras paras) {
		ResultSet rs = null;
		Connection conn = null;
		Statement stmt = null;
		NamedParameterStatement pstmt = null;
		boolean isManualTransaction = false;
		try {
			RunSqlConn rsc = obtainRunSqlConnection();
			conn = rsc.connection;
			isManualTransaction = rsc.manualTransaction;
			int i = 0;
			if (null != paras && paras.size() > 0) {
				pstmt = new NamedParameterStatement(conn, sql);
				PrepareCommand(pstmt, paras);
				i = pstmt.executeUpdate();
			} else {
				stmt = conn.createStatement();// 创建用于执行静态sql语句的Statement对象，st属局部变量
				i = stmt.executeUpdate(sql);
			}
			DealRunSQLLog(sql,paras);

			if (Log.isLoggerDebugEnabled()) {
				Log.DefaultLogWriteLineDebug("SQL: " + sql);
				Log.DefaultLogWriteLineDebug("Param: " + (paras==null?"":paras.getDebugInfo()) + ", Result: Rows=" + i);
			}

			return i;
		} catch (Exception ex) {
			throw DealRunSQLException(ex,sql,paras,"RunSQL_200705_SQL");
		} finally {
			try {
				if (rs != null)
					rs.close();
				if (stmt != null)
					stmt.close();
				if (pstmt != null)
					pstmt.close();
				if (isManualTransaction == false && conn != null)
					conn.close();
			} catch (SQLException ex) {
				Log.DebugWriteError(ex.getMessage());
			}
		}
	}

	private static int RunSQL_200705_Ora(String sql, Paras paras) {
		if (sql.endsWith(";") == true && SystemConfig.getAppCenterDBType()!=DBType.KingBaseR3)
			sql = "begin " + sql + " end;";
		ResultSet rs = null;
		Connection conn = null;
		Statement stmt = null;
		NamedParameterStatement pstmt = null;
		boolean isManualTransaction = false;
		try {
			RunSqlConn rsc = obtainRunSqlConnection();
			conn = rsc.connection;
			isManualTransaction = rsc.manualTransaction;
			int i = 0;
			if (null != paras && paras.size() > 0) {
				pstmt = new NamedParameterStatement(conn, sql);
				PrepareCommand(pstmt, paras);
				i = pstmt.executeUpdate();
			} else {
				stmt = conn.createStatement();// 创建用于执行静态sql语句的Statement对象，st属局部变量
				i = stmt.executeUpdate(sql);
			}
			DealRunSQLLog(sql,paras);
			if (Log.isLoggerDebugEnabled()) {
				Log.DefaultLogWriteLineDebug("SQL: " + sql);
				Log.DefaultLogWriteLineDebug("Param: " + (paras==null?"":paras.getDebugInfo()) + ", Result: Rows=" + i);
			}
			return i;
		} catch (Exception ex) {
			throw DealRunSQLException(ex,sql,paras,"RunSQL_200705_Ora");
		} finally {
			try {
				if (rs != null)
					rs.close();
				if (stmt != null)
					stmt.close();
				if (pstmt != null)
					pstmt.close();
				if (isManualTransaction == false && conn != null)
					conn.close();
			} catch (SQLException ex) {
				ex.printStackTrace();
			}
		}
	}

	/**
	 * RunSQL_200705_MySQL
	 *
	 * param sql
	 * param paras
	 * @return
	 * @throws Exception
	 */
	private static int RunSQL_200705_MySQL(String sql, Paras paras) {

		Connection conn = null;
		Statement stmt = null;
		NamedParameterStatement pstmt = null;
		boolean isTtrack = false;
		try {
			RunSqlConn rsc = obtainRunSqlConnection();
			conn = rsc.connection;
			isTtrack = rsc.manualTransaction;
			int i = 0;
			if (null != paras && paras.size() > 0) {
				pstmt = new NamedParameterStatement(conn, sql);
				PrepareCommand(pstmt, paras);
				i = pstmt.executeUpdate();

			} else {
				stmt = conn.createStatement();// 创建用于执行静态sql语句的Statement对象，st属局部变量
				i = stmt.executeUpdate(sql);
			}
			DealRunSQLLog(sql,paras);
			if (Log.isLoggerDebugEnabled()) {
				Log.DefaultLogWriteLineDebug("SQL: " + sql);
				Log.DefaultLogWriteLineDebug("Param: " + (paras==null?"":paras.getDebugInfo()) + ", Result: Rows=" + i);
			}
			// conn.commit();
			return i;
		} catch (Exception ex) {
			throw DealRunSQLException(ex,sql,paras,"RunSQL_200705_MySQL");
		} finally {
			try {

				if (stmt != null)
					stmt.close();

				if (pstmt != null)
					pstmt.close();

				if (isTtrack == false && conn != null)
					conn.close();
				String msg = " @SQL: " + sql + "\n  @Param: " + (paras == null ? "" : paras.getDebugInfo());
				Log.DefaultLogWriteLineInfo(msg);
			} catch (SQLException ex) {
				ex.printStackTrace();
			}
		}
	}
	private static int RunSQL_201902_PSQL(String sql, Paras paras){
		ResultSet rs = null;
		Connection conn = null;
		Statement stmt = null;
		NamedParameterStatement pstmt = null;
		boolean isManualTransaction = false;
		try {
			RunSqlConn rsc = obtainRunSqlConnection();
			conn = rsc.connection;
			isManualTransaction = rsc.manualTransaction;
			int i = 0;
			if (null != paras && paras.size() > 0) {
				pstmt = new NamedParameterStatement(conn, sql);
				PrepareCommand(pstmt, paras);
				i = pstmt.executeUpdate();
			} else {
				stmt = conn.createStatement();// 创建用于执行静态sql语句的Statement对象，st属局部变量
				i = stmt.executeUpdate(sql);
			}
			DealRunSQLLog(sql,paras);
			if (Log.isLoggerDebugEnabled()) {
				Log.DefaultLogWriteLineDebug("SQL: " + sql);
				Log.DefaultLogWriteLineDebug("Param: " + (paras==null?"":paras.getDebugInfo()) + ", Result: Rows=" + i);
			}
			return i;
		} catch (Exception ex) {
			throw DealRunSQLException(ex,sql,paras,"RunSQL_201902_PSQL");
		} finally {
			try {
				if (rs != null)
					rs.close();
				if (stmt != null)
					stmt.close();
				if (pstmt != null)
					pstmt.close();
				if (isManualTransaction == false && conn != null)
					conn.close();
			} catch (SQLException ex) {
				ex.printStackTrace();
			}
		}
	}

	/**
	 * 适配达梦
	 * param sql
	 * param paras
	 * @return
	 */
	private static int RunSQL_20191230_DM(String sql, Paras paras)
	{
		Connection conn = null;
		boolean isManualTransaction = false;
		try {
			sql = bp.wf.Glo.processSqlAlias(sql);
			int result;
			RunSqlConn rsc = obtainRunSqlConnection();
			conn = rsc.connection;
			isManualTransaction = rsc.manualTransaction;
			if (paras != null && paras.size() > 0) {
				try (NamedParameterStatement pstmt = new NamedParameterStatement(conn, sql)) {
					PrepareCommand(pstmt, paras);
					result = pstmt.executeUpdate();
				}
			} else {
				try (Statement stmt = conn.createStatement()) {
					result = stmt.executeUpdate(sql);
				}
			}
			DealRunSQLLog(sql,paras);
			if (Log.isLoggerDebugEnabled()) {
				Log.DefaultLogWriteLineDebug("SQL: " + sql);
				Log.DefaultLogWriteLineDebug("Param: " + (paras==null?"":paras.getDebugInfo()) + ", Result: Rows=" + result);
			}
			return result;
		} catch (Exception ex) {
			throw DealRunSQLException(ex,sql,paras,"RunSQL_20191230_DM");
		} finally {
			try {
				if (isManualTransaction == false && conn != null) {
					conn.close();
				}
			} catch (SQLException ex) {
				ex.printStackTrace();
			}
		}
	}
	public static DataTable RunSQLReturnTable(String sql, Paras paras) {
		if (DataType.IsNullOrEmpty(sql)) {
			throw new RuntimeException("要执行的 sql =null ");
		}
		try {
			DataTable dt = null;
			switch (getAppCenterDBType()) {
			case MSSQL:
				dt = RunSQLReturnTable_200705_SQL(sql, paras);
				break;
			case Oracle:
			case KingBaseR3:
			case KingBaseR6:
			case GBASE8CByOracle:
				dt = RunSQLReturnTable_200705_Ora(sql, paras);
				break;
			case MySQL:
			case KingBaseR6ForMySQL:
			case GBASE8A:
			case GBASE8CByMySQL:
				dt = RunSQLReturnTable_200705_MySQL(sql, paras);
				break;
			case DM:
				dt = RunSQLReturnTable_200705_DM(sql, paras);
				break;
			case PostgreSQL:
			case HGDB:
				dt = RunSQLReturnTable_201902_PSQL(sql, paras);
				break;
			default:
				throw new RuntimeException("@发现未知的数据库连接类型！");
			}
			return dt;
		} catch (RuntimeException ex) {
			throw ex;
		}
	}

	/**
	 * 处理通用的RunSQL执行抛异常的报错提示
	 * @param ex 异常
	 * @param sql SQL语句
	 * @param paras 参数
	 * @param methodName 执行SQL的方法名
	 * @return 返回异常信息
	 */
	private static  RuntimeException DealRunSQLException(Exception ex, String sql, Paras paras,String methodName){
		String msg = String.format("@运行查询在(%s)出错。\n  @SQL: %s \n  @Param: %s \n  @异常信息: %s", methodName,sql,paras.getDebugInfo(),StringUtils.replace(ex.getMessage(), "\n", " "));
		Log.DefaultLogWriteLineError(msg);
		if(SystemConfig.isDebug())
			return new RuntimeException(msg, ex);
		return new RuntimeException("SQL语句执行错误,请联系管理员查看错误日志");
	}
	private static String GetTableNameCN(String tableName){
		try {
			// 通过 ClassFactory 获取所有 Entity 对象
			String cl = "bp.en.Entity";
			ArrayList al = bp.en.ClassFactory.GetObjects(cl);
			// 遍历所有 Entity，查找匹配的物理表名
			for (Object obj : al) {
				if (obj == null || !(obj instanceof bp.en.Entity)) {
					continue;
				}
				try {
					bp.en.Entity en = (bp.en.Entity) obj;
					bp.en.Map map = en.getEnMap();
					if (map != null) {
						String physicsTable = map.getPhysicsTable();
						// 处理可能包含数据库前缀的情况（如 "database.table"）
						if (physicsTable != null) {
							if (physicsTable.contains(".")) {
								String[] parts = physicsTable.split("\\.");
								physicsTable = parts[parts.length - 1];
							}
							// 比较表名（不区分大小写）
							if (physicsTable.equalsIgnoreCase(tableName)) {
								String enDesc = map.getEnDesc();
								if (!DataType.IsNullOrEmpty(enDesc)) {
									return enDesc;
								}
							}
						}
					}
				} catch (Exception e) {
					// 忽略单个 Entity 的错误，继续查找
					continue;
				}
			}

			//根据Map
			if(SystemConfig.getRedisIsEnable()){
				RMapCache<String, java.util.Map<String, Object>> mapCache = Cache.getMapCacheRedsTS();
				for(java.util.Map<String, Object> rmapCache : mapCache.values()){
					if (rmapCache instanceof Hashtable) {
						Hashtable<String, Object> container = (Hashtable<String, Object>) rmapCache;
						if (container.containsKey("map")) {
							Map enMap = (Map) container.get("map");
							String enDesc = enMap.getEnDesc();
							if (!DataType.IsNullOrEmpty(enDesc)) {
								return enDesc;
							}
						}
					}
				}
			} else {
				ConcurrentHashMap<String, Map> mapCache = Cache.getMapCacheTS();
				for(Map map : mapCache.values()){
					if(map.getPhysicsTable().equalsIgnoreCase(tableName)){
						String enDesc = map.getEnDesc();
						if (!DataType.IsNullOrEmpty(enDesc)) {
							return enDesc;
						}
					}

				}
			}
		} catch (Exception e) {
			// 如果通过 ClassFactory 查找失败，使用静态映射作为后备
		}
		return tableName;
	}
	private static void DealRunSQLLog(String sql,Paras paras){
		//获取SQL操作的表
		String tableName = extractTableNameFromSQL(sql);
		if(DataType.IsNullOrEmpty(tableName))
			return;
		String tableNameCN = GetTableNameCN(tableName);
		if(DataType.IsNullOrEmpty(tableNameCN))
			tableNameCN = tableName;
		sql = sql.trim();
		sql = sql.replaceAll("~","'");
		//定义不记录的日志表 流程的事件,单据实体,菜单
		String[] notLogTables={"WF_","Port_","GPM_","Track","Sys_"};
		//是否含有当前表, 记录日志但不显示,这些都是系统配置或者流程删除.
		boolean isContains = tableName.startsWith("WF_") || tableName.startsWith("Port_") || tableName.startsWith("GPM_") || tableName.endsWith("Track")
				|| tableName.startsWith("Rpt") || tableName.startsWith("Sys_") ;
		//定义特殊说明的表
		List<String> specialTables = new ArrayList<String>();
		String remark="对["+tableNameCN+"]进行";//操作说明

		//执行删除操作,需要全部记录,
		if(sql.trim().toUpperCase().startsWith("DELETE")){
			remark+="删除操作";
			if(paras.size() == 0)
				bp.sys.base.Glo.WriteDataLog("SQL:"+sql,"SQL语句删除",remark,isContains?false:true);
			else
				bp.sys.base.Glo.WriteDataLog("SQL:"+sql+"参数Param:"+paras.getDebugInfo(),"SQL语句删除",remark,isContains?false:true);
			return;
		}
		if(isContains)
			return;
		//更新操作
		if(sql.toUpperCase().startsWith("UPDATE")){
			remark+="更新操作";
			if(paras.size() == 0)
				bp.sys.base.Glo.WriteDataLog("SQL:"+sql,"SQL语句更新",remark,isContains?false:true);
			else
				bp.sys.base.Glo.WriteDataLog("SQL:"+sql+"参数Param:"+paras.getDebugInfo(),"SQL语句更新",remark,isContains?false:true);
		}
		//插入操作
		if(sql.toUpperCase().startsWith("INSERT")){
			if(tableName.equalsIgnoreCase("Sys_UserLogT"))
				return;
			remark+="插入操作";
			if(paras.size() == 0)
				bp.sys.base.Glo.WriteDataLog("SQL:"+sql,"SQL语句插入",remark,isContains?false:true);
			else
				bp.sys.base.Glo.WriteDataLog("SQL:"+sql+"参数Param:"+paras.getDebugInfo(),"SQL语句插入",remark,isContains?false:true);
		}
	}
	private static String extractTableNameFromSQL(String sql) {
		if (DataType.IsNullOrEmpty(sql)) {
			return null;
		}
		String cleaned = sql.trim();
		cleaned = cleaned.replaceAll("--.*", "");
		cleaned = cleaned.replaceAll("/\\*.*?\\*/", "");

		Matcher matcher = DELETE_PATTERN.matcher(cleaned);
		if (matcher.find()) {
			return matcher.group(1).replace("`", "").replace("[", "").replace("]", "");
		}

		matcher = UPDATE_PATTERN.matcher(cleaned);
		if (matcher.find()) {
			return matcher.group(1).replace("`", "").replace("[", "").replace("]", "");
		}

		matcher = INSERT_PATTERN.matcher(cleaned);
		if (matcher.find()) {
			return matcher.group(1).replace("`", "").replace("[", "").replace("]", "");
		}

		return null;
	}
	public static DataTable RunSQLReturnTable_200705_SQL(String sql, Paras paras) {
		ResultSet rs = null;
		Connection conn = null;
		Statement stmt = null;
		NamedParameterStatement pstmt = null;
		boolean isManualTransaction = false;
		if (sql.trim().endsWith("WHERE")) {
			sql = sql.replace("WHERE", "");
		}
		try {
			RunSqlConn rsc = obtainRunSqlConnection();
			conn = rsc.connection;
			isManualTransaction = rsc.manualTransaction;
			DataTable oratb = new DataTable("otb");
			if (null != paras && paras.size() > 0) {
				pstmt = new NamedParameterStatement(conn, sql);
				PrepareCommand(pstmt, paras);
				// pstmt.setString(1, "李思");
				rs = pstmt.executeQuery();
				ResultSetMetaData rsmd = rs.getMetaData();
				int size = rsmd.getColumnCount();
				for (int i = 0; i < size; i++) {
					oratb.Columns.Add(rsmd.getColumnName(i + 1), Para.getDAType(rsmd.getColumnType(i + 1)));
				}
				while (rs.next()) {
					DataRow dr = oratb.NewRow();// 產生一列DataRow
					for (int i = 0; i < size; i++) {
						Object val = rs.getObject(i + 1);
						if (dr != null && dr.columns.size() > 0 && dr.columns.get(i).DataType != null) {
							if (dr.columns.get(i).DataType.toString().contains("Integer")
									|| dr.columns.get(i).DataType.toString().contains("Double")) {
								if (val == null) {
									dr.setValue(i, null);
								} else {
									if(dr.columns.get(i).DataType.toString().contains("Integer"))
										dr.setValue(i, rs.getLong(i+1));
									if(dr.columns.get(i).DataType.toString().contains("Double")){
										BigDecimal bigVal = rs.getBigDecimal(i+1);
										if(bigVal.toString().contains("E") == true)
											dr.setValue(i, rs.getLong(i+1));
										else 	dr.setValue(i, rs.getBigDecimal(i+1));
									}
								}

							} else {
								dr.setValue(i, val);
							}
						} else {
							dr.setValue(i, val);
						}
						// dr.setDataType(i, Para.getDAType(val));
					}
					oratb.Rows.add(dr);// DataTable加入此DataRow
				}
			} else {
				stmt = conn.createStatement(ResultSet.TYPE_SCROLL_SENSITIVE, ResultSet.CONCUR_UPDATABLE);
				rs = stmt.executeQuery(sql);
				ResultSetMetaData rsmd = rs.getMetaData();
				int size = rsmd.getColumnCount();
				for (int i = 0; i < size; i++) {
					oratb.Columns.Add(rsmd.getColumnName(i + 1), Para.getDAType(rsmd.getColumnType(i + 1)));
				}
				while (rs.next()) {
					DataRow dr = oratb.NewRow();// 產生一列DataRow
					for (int i = 0; i < size; i++) {
						Object val = rs.getObject(i + 1);
						if (dr != null && dr.columns.size() > 0 && dr.columns.get(i).DataType != null) {
							if (dr.columns.get(i).DataType.toString().contains("Integer")
									|| dr.columns.get(i).DataType.toString().contains("Double")) {
								if (val == null) {
									dr.setValue(i, null);
								} else {
									if(dr.columns.get(i).DataType.toString().contains("Integer"))
										dr.setValue(i, rs.getLong(i+1));
									if(dr.columns.get(i).DataType.toString().contains("Double")){
										BigDecimal bigVal = rs.getBigDecimal(i+1);
										if(bigVal.toString().contains("E") == true)
											dr.setValue(i, rs.getLong(i+1));
										else 	dr.setValue(i, rs.getBigDecimal(i+1));
									}
								}

							} else {
								dr.setValue(i, val);
							}
						} else {
							dr.setValue(i, val);
						}
					}
					oratb.Rows.add(dr);// DataTable加入此DataRow
				}
			}
			if (Log.isLoggerDebugEnabled()) {
				Log.DefaultLogWriteLineDebug("SQL: " + sql);
				Log.DefaultLogWriteLineDebug("Param: " + (paras==null?"":paras.getDebugInfo()) + ", Result: Rows=" + oratb.Rows.size());
			}
			return oratb;
		} catch (Exception ex) {
			throw DealRunSQLException(ex,sql,paras,"RunSQLReturnTable_200705_SQL");
		} finally {
			try {
				if (rs != null)
					rs.close();
				if (stmt != null)
					stmt.close();
				if (pstmt != null)
					pstmt.close();
				if (isManualTransaction == false && conn != null)
					conn.close();
			} catch (SQLException ex) {
				ex.printStackTrace();
			}
		}
	}


	private static DataTable RunSQLReturnTable_200705_Ora(String sql, Paras paras) {
		ResultSet rs = null;
		Connection conn = null;
		Statement stmt = null;
		NamedParameterStatement pstmt = null;
		boolean isManualTransaction = false;
		if (sql.trim().endsWith("WHERE")) {
			sql = sql.replace("WHERE", "");
		}
		try {
			RunSqlConn rsc = obtainRunSqlConnection();
			conn = rsc.connection;
			isManualTransaction = rsc.manualTransaction;
			DataTable oratb = new DataTable("otb");
			if (null != paras && paras.size() > 0) {
				pstmt = new NamedParameterStatement(conn, sql);
				PrepareCommand(pstmt, paras);
				rs = pstmt.executeQuery();
				ResultSetMetaData rsmd = rs.getMetaData();
				int size = rsmd.getColumnCount();
				for (int i = 0; i < size; i++) {
					oratb.Columns.Add(rsmd.getColumnName(i + 1), Para.getDAType(rsmd.getColumnType(i + 1)));
				}
				while (rs.next()) {
					DataRow dr = oratb.NewRow();// 產生一列DataRow
					for (int i = 0; i < size; i++) {
						Object val = rs.getObject(i + 1);
						if (SystemConfig.getAppCenterDBType()==DBType.KingBaseR3 &&(rsmd.getColumnType(i + 1)==2 ||rsmd.getColumnType(i + 1)==3)) {
							if (val == null) {
								dr.setValue(i, null);
							} else {
								if(val.toString().indexOf(".")!=-1)
									dr.setValue(i, rs.getBigDecimal(i+1));
								else
									dr.setValue(i, rs.getBigDecimal(i+1).longValue());
							}

						} else {
							dr.setValue(i, val);
						}
					}
					oratb.Rows.add(dr);// DataTable加入此DataRow
				}
			} else {
				stmt = conn.createStatement(ResultSet.TYPE_SCROLL_SENSITIVE, ResultSet.CONCUR_UPDATABLE);
				rs = stmt.executeQuery(sql);
				ResultSetMetaData rsmd = rs.getMetaData();
				int size = rsmd.getColumnCount();
				for (int i = 0; i < size; i++) {
					oratb.Columns.Add(rsmd.getColumnName(i + 1), Para.getDAType(rsmd.getColumnType(i + 1)));
				}
				while (rs.next()) {
					DataRow dr = oratb.NewRow();// 產生一列DataRow

					for (int i = 0; i < size; i++) {

						Object val = rs.getObject(i + 1);
						if (SystemConfig.getAppCenterDBType()==DBType.KingBaseR3 &&(rsmd.getColumnType(i + 1)==2 ||rsmd.getColumnType(i + 1)==3)) {
							if (val == null) {
								dr.setValue(i, null);
							} else {
								if(val.toString().indexOf(".")!=-1)
									dr.setValue(i, rs.getBigDecimal(i+1));
								else
									dr.setValue(i, rs.getBigDecimal(i+1).longValue());
							}

						} else {
							dr.setValue(i, val);
						}
					}
					oratb.Rows.add(dr);// DataTable加入此DataRow
				}
			}
			if (Log.isLoggerDebugEnabled()) {
				Log.DefaultLogWriteLineDebug("SQL: " + sql);
				Log.DefaultLogWriteLineDebug("Param: " + (paras==null?"":paras.getDebugInfo()) + ", Result: Rows=" + oratb.Rows.size());
			}
			return oratb;
		} catch (Exception ex) {
			throw DealRunSQLException(ex,sql,paras,"RunSQLReturnTable_200705_Ora");
		} finally {
			try {
				if (rs != null)
					rs.close();
				if (stmt != null)
					stmt.close();
				if (pstmt != null)
					pstmt.close();
				if (isManualTransaction == false && conn != null)
					conn.close();
			} catch (SQLException ex) {
				ex.printStackTrace();
			}
		}
	}

	private static int RunSQLReturnResultSet_201809_DM(String sql, Paras paras, Entity en, Attrs attrs) {
		ResultSet rs = null;
		Connection conn = null;
		Statement stmt = null;
		NamedParameterStatement pstmt = null;
		boolean isManualTransaction = false;
		if (sql.trim().endsWith("WHERE")) {
			sql = sql.replace("WHERE", "");
		}
		try {
			RunSqlConn rsc = obtainRunSqlConnection();
			conn = rsc.connection;
			isManualTransaction = rsc.manualTransaction;
			if (null != paras && paras.size() > 0) {
				pstmt = new NamedParameterStatement(conn, sql);
				PrepareCommand(pstmt, paras);
				rs = pstmt.executeQuery();
			} else {
				stmt = conn.createStatement(ResultSet.TYPE_SCROLL_SENSITIVE, ResultSet.CONCUR_UPDATABLE);
				rs = stmt.executeQuery(sql);
			}
			if (rs.next() == false)
				return 0;

			Hashtable ht = en.getRow();

			for (int idx = 0; idx < attrs.size(); idx++) {
				Attr attr = attrs.get(idx);

				Object val = rs.getObject(idx + 1);

				if (val == null) {
					/*if (attr.getItIsNum() == true)
						val = 0;
					else*/
						val = "";
				}

				ht.put(attr.getKey(), val);

			}
			if (Log.isLoggerDebugEnabled()) {
				Log.DefaultLogWriteLineDebug("SQL: " + sql);
				Log.DefaultLogWriteLineDebug("Param: " + paras.getDebugInfo() + ", Result: Rows=" + rs.getRow());
			}
			return 1;
		} catch (Exception ex) {
			String msg = "@运行查询在(RunSQLReturnTable_200705_Ora)出错。\n  @SQL: " + sql + "\n  @Param: "
					+ paras.getDebugInfo() + "\n  @异常信息: " + StringUtils.replace(ex.getMessage(), "\n", " ");
			Log.DefaultLogWriteLineError(msg);
			throw new RuntimeException(msg, ex);
		} finally {
			try {
				if (rs != null)
					rs.close();
				if (stmt != null)
					stmt.close();
				if (pstmt != null)
					pstmt.close();
				if (isManualTransaction == false && conn != null)
					conn.close();
			} catch (SQLException ex) {
				ex.printStackTrace();
			}
		}
	}

	private static int RunSQLReturnTable_201902_PSQL(String sql, Paras paras, Entity en, Attrs attrs) {
		ResultSet rs = null;
		Connection conn = null;
		Statement stmt = null;
		NamedParameterStatement pstmt = null;
		boolean isManualTransaction = false;
		if (sql.trim().endsWith("WHERE")) {
			sql = sql.replace("WHERE", "");
		}
		try {
			RunSqlConn rsc = obtainRunSqlConnection();
			conn = rsc.connection;
			isManualTransaction = rsc.manualTransaction;
			if (null != paras && paras.size() > 0) {
				pstmt = new NamedParameterStatement(conn, sql);
				PrepareCommand(pstmt, paras);
				rs = pstmt.executeQuery();
			} else {
				stmt = conn.createStatement(ResultSet.TYPE_SCROLL_SENSITIVE, ResultSet.CONCUR_UPDATABLE);
				rs = stmt.executeQuery(sql);
			}
			if (rs.next() == false)
				return 0;

			Hashtable ht = en.getRow();

			for (int idx = 0; idx < attrs.size(); idx++) {
				Attr attr = attrs.get(idx);

				Object val = rs.getObject(idx + 1);

				if (val == null) {
					/*if (attr.getItIsNum() == true)
						val = 0;
					else*/
						val = "";
				}

				ht.put(attr.getKey(), val);

			}
			if (Log.isLoggerDebugEnabled()) {
				Log.DefaultLogWriteLineDebug("SQL: " + sql);
				Log.DefaultLogWriteLineDebug("Param: " + paras.getDebugInfo() + ", Result: Rows=" + rs.getRow());
			}
			return 1;
		} catch (Exception ex) {
			String msg = "@运行查询在(RunSQLReturnTable_200705_Ora)出错。\n  @SQL: " + sql + "\n  @Param: "
					+ paras.getDebugInfo() + "\n  @异常信息: " + StringUtils.replace(ex.getMessage(), "\n", " ");
			Log.DefaultLogWriteLineError(msg);
			throw new RuntimeException(msg, ex);
		} finally {
			try {
				if (rs != null)
					rs.close();
				if (stmt != null)
					stmt.close();
				if (pstmt != null)
					pstmt.close();
				if (isManualTransaction == false && conn != null)
					conn.close();
			} catch (SQLException ex) {
				ex.printStackTrace();
			}
		}
	}
	private static int RunSQLReturnResultSet_201809_Ora(String sql, Paras paras, Entities ens, Attrs attrs) {
		ResultSet rs = null;
		Connection conn = null;
		Statement stmt = null;
		NamedParameterStatement pstmt = null;
		boolean isManualTransaction = false;
		if (sql.trim().endsWith("WHERE")) {
			sql = sql.replace("WHERE", "");
		}
		try {
			RunSqlConn rsc = obtainRunSqlConnection();
			conn = rsc.connection;
			isManualTransaction = rsc.manualTransaction;
			if (null != paras && paras.size() > 0) {
				pstmt = new NamedParameterStatement(conn, sql);
				PrepareCommand(pstmt, paras);
				rs = pstmt.executeQuery();
			} else {
				stmt = conn.createStatement(ResultSet.TYPE_SCROLL_SENSITIVE, ResultSet.CONCUR_UPDATABLE);
				rs = stmt.executeQuery(sql);
			}
			Attr attr = null;
			Entity myen = ens.getNewEntity();
			SQLCache sqlCache = myen.getSQLCache();
			bp.en.Map map = myen.getEnMap();

			while (rs.next()) {

				Entity en = ens.getNewEntity();
				en.setSQLCache(sqlCache);
				en.set_enMap(map);

				Hashtable ht = en.getRow();
				for (int idx = 0; idx < attrs.size(); idx++) {
					attr = attrs.get(idx);
					Object val = rs.getObject(idx + 1);
					if (val == null) {
						/*if (attr.getItIsNum() == true)
							val = 0;
						else*/
							val = "";
					}
					if(SystemConfig.getAppCenterDBType() == DBType.KingBaseR3)
						ht.put(attr.getKey(), bp.sys.base.Glo.GenerRealType(attrs,attr.getKey(),val));
					else
						ht.put(attr.getKey(), val);
				}
				ens.add(en); // 加入里面去.
			}

			if (Log.isLoggerDebugEnabled()) {
				Log.DefaultLogWriteLineDebug("SQL: " + sql);
				Log.DefaultLogWriteLineDebug("Param: " + paras.getDebugInfo() + ", Result: Rows=" + ens.size());
			}
			return ens.size();

		} catch (Exception ex) {
			String msg = "@运行查询在(RunSQLReturnTable_200705_Ora)出错。\n  @SQL: " + sql + "\n  @Param: "
					+ paras.getDebugInfo() + "\n  @异常信息: " + StringUtils.replace(ex.getMessage(), "\n", " ");
			Log.DefaultLogWriteLineError(msg);
			throw new RuntimeException(msg, ex);
		} finally {
			try {
				if (rs != null)
					rs.close();
				if (stmt != null)
					stmt.close();
				if (pstmt != null)
					pstmt.close();
				if (isManualTransaction == false && conn != null)
					conn.close();
			} catch (SQLException ex) {
				ex.printStackTrace();
			}
		}
	}

	private static int RunSQLReturnResultSet_201809_DM(String sql, Paras paras, Entities ens, Attrs attrs) {
		ResultSet rs = null;
		Connection conn = null;
		Statement stmt = null;
		NamedParameterStatement pstmt = null;
		boolean isManualTransaction = false;
		if (sql.trim().endsWith("WHERE")) {
			sql = sql.replace("WHERE", "");
		}
		try {
			RunSqlConn rsc = obtainRunSqlConnection();
			conn = rsc.connection;
			isManualTransaction = rsc.manualTransaction;
			if (null != paras && paras.size() > 0) {
				pstmt = new NamedParameterStatement(conn, sql);
				PrepareCommand(pstmt, paras);
				rs = pstmt.executeQuery();
			} else {
				stmt = conn.createStatement(ResultSet.TYPE_SCROLL_SENSITIVE, ResultSet.CONCUR_UPDATABLE);
				rs = stmt.executeQuery(sql);
			}
			Attr attr = null;
			Entity myen = ens.getNewEntity();
			SQLCache sqlCache = myen.getSQLCache();
			bp.en.Map map = myen.getEnMap();

			while (rs.next()) {

				Entity en = ens.getNewEntity();
				en.setSQLCache(sqlCache);
				en.set_enMap(map);
				// en.setRow( sqlCache.CreateNewRow() );

				Hashtable ht = en.getRow();
				for (int idx = 0; idx < attrs.size(); idx++) {
					attr = attrs.get(idx);
					Object val = rs.getObject(idx + 1);
					if (val == null) {
						/*if (attr.getItIsNum() == true)
							val = 0;
						else*/
							val = "";
					}
					ht.put(attr.getKey(), val);
				}
				ens.add(en); // 加入里面去.
			}

			if (Log.isLoggerDebugEnabled()) {
				Log.DefaultLogWriteLineDebug("SQL: " + sql);
				Log.DefaultLogWriteLineDebug("Param: " + paras.getDebugInfo() + ", Result: Rows=" + ens.size());
			}
			return ens.size();

		} catch (Exception ex) {
			String msg = "@运行查询在(RunSQLReturnResultSet_201809_DM)出错。\n  @SQL: " + sql + "\n  @Param: "
					+ paras.getDebugInfo() + "\n  @异常信息: " + StringUtils.replace(ex.getMessage(), "\n", " ");
			Log.DefaultLogWriteLineError(msg);
			throw new RuntimeException(msg, ex);
		} finally {
			try {
				if (rs != null)
					rs.close();
				if (stmt != null)
					stmt.close();
				if (pstmt != null)
					pstmt.close();
				if (isManualTransaction == false && conn != null)
					conn.close();
			} catch (SQLException ex) {
				ex.printStackTrace();
			}
		}
	}

	/**
	 * RunSQLReturnTable_200705_MySQL
	 *
	 * param sql
	 *            要执行的sql
	 * @return 返回table
	 * @throws Exception
	 */
	private static DataTable RunSQLReturnTable_200705_MySQL(String sql, Paras paras) {
		ResultSet rs = null;
		Connection conn = null;
		Statement stmt = null;
		NamedParameterStatement pstmt = null;
		boolean isManualTransaction = false;
		try {
			RunSqlConn rsc = obtainRunSqlConnection();
			conn = rsc.connection;
			isManualTransaction = rsc.manualTransaction;
			DataTable oratb = new DataTable("otb");
			String nameLabel = "";
			if (null != paras && paras.size() > 0) {
				pstmt = new NamedParameterStatement(conn, sql);
				PrepareCommand(pstmt, paras);
				rs = pstmt.executeQuery();
				ResultSetMetaData rsmd = rs.getMetaData();
				int size = rsmd.getColumnCount();
				for (int i = 0; i < size; i++) {
					// 原来的 oratb.Columns.Add(rsmd.getColumnName(i + 1),
					// Para.getDAType(rsmd.getColumnType(i + 1)));
					// mysql取值导致流程名称重复，改为label取值
					nameLabel = rsmd.getColumnLabel(i + 1);
					oratb.Columns.Add(nameLabel, Para.getDAType(rsmd.getColumnType(i + 1)));
				}
				while (rs.next()) {
					DataRow dr = oratb.NewRow();// 產生一列DataRow
					for (int i = 0; i < size; i++) {
						Object val = rs.getObject(i + 1);
						// Object val = rs.getObject(i + 1);
						if (dr != null && dr.columns.size() > 0 && dr.columns.get(i).DataType != null) {
							if (dr.columns.get(i).DataType.toString().contains("Integer")
									|| dr.columns.get(i).DataType.toString().contains("Float")
									|| dr.columns.get(i).DataType.toString().contains("Double")) {
								if (val == null) {
									dr.setValue(i, null);
								} else {
									if(dr.columns.get(i).DataType.toString().contains("Float") || dr.columns.get(i).DataType.toString().contains("Double")){
										val = rs.getBigDecimal(i+1);
									}
									dr.setValue(i, val);
								}

							} else {
								dr.setValue(i, val);
							}
						} else {
							dr.setValue(i, val);
						}
					}
					oratb.Rows.add(dr);// DataTable加入此DataRow
				}
			} else {

				if("bp".equals(SystemConfig.getRunOnPlant())) {
					stmt = conn.createStatement(ResultSet.TYPE_SCROLL_SENSITIVE, ResultSet.CONCUR_UPDATABLE);
				}else { // jeesite平台时
					stmt = conn.createStatement(ResultSet.TYPE_SCROLL_SENSITIVE, ResultSet.CONCUR_READ_ONLY);
				}

				rs = stmt.executeQuery(sql);
				ResultSetMetaData rsmd = rs.getMetaData();
				int size = rsmd.getColumnCount();
				for (int i = 0; i < size; i++) {
					// oratb.Columns.Add(rsmd.getColumnName(i + 1),
					// Para.getDAType(rsmd.getColumnType(i + 1)));
					nameLabel = rsmd.getColumnLabel(i + 1);
					oratb.Columns.Add(nameLabel, Para.getDAType(rsmd.getColumnType(i + 1)));
				}
				while (rs.next()) {
					DataRow dr = oratb.NewRow();// 產生一列DataRow
					for (int i = 0; i < size; i++) {

						Object val = rs.getObject(i + 1);
						if (dr != null && dr.columns.size() > 0 && dr.columns.get(i).DataType != null) {
							if (dr.columns.get(i).DataType.toString().contains("Integer")
									|| dr.columns.get(i).DataType.toString().contains("Float")
									|| dr.columns.get(i).DataType.toString().contains("Double")) {
								if (val == null) {
									dr.setValue(i, null);
								} else {
									if(dr.columns.get(i).DataType.toString().contains("Float") || dr.columns.get(i).DataType.toString().contains("Double")){
										val = rs.getBigDecimal(i+1);
									}
									dr.setValue(i, val);
								}

							} else {
								dr.setValue(i, val);
							}
						} else {
							dr.setValue(i, val);
						}
					}
					oratb.Rows.add(dr);// DataTable加入此DataRow
				}
			}
			if (Log.isLoggerDebugEnabled()) {
				Log.DefaultLogWriteLineDebug("SQL: " + sql);
				Log.DefaultLogWriteLineDebug("Param: " + (paras!=null?paras.getDebugInfo():"" )+ ", Result: Rows=" + oratb.Rows.size());
			}
			return oratb;
		} catch (Exception ex) {
			throw DealRunSQLException(ex,sql,paras,"RunSQLReturnTable_200705_MySQL");
		} finally {
			try {
				if (rs != null)
					rs.close();
				if (stmt != null)
					stmt.close();
				if (pstmt != null)
					pstmt.close();
				if (isManualTransaction == false && conn != null)
					conn.close();
			} catch (SQLException ex) {
				ex.printStackTrace();
			}
		}
	}
	/**
	 * RunSQLReturnTable_200705_DM
	 *
	 * param sql
	 *            要执行的sql
	 * @return 返回table
	 * @throws Exception
	 */
	private static DataTable RunSQLReturnTable_200705_DM(String sql, Paras paras) {
		if (sql.trim().endsWith("WHERE")) {
			sql = sql.replace("WHERE", "");
		}
		Connection conn = null;
		boolean isManualTransaction = false;
		try {
			sql = bp.wf.Glo.processSqlAlias(sql);
			DataTable oratb = new DataTable("otb");
			RunSqlConn rsc = obtainRunSqlConnection();
			conn = rsc.connection;
			isManualTransaction = rsc.manualTransaction;
			if (null != paras && paras.size() > 0) {
				try (NamedParameterStatement pstmt = new NamedParameterStatement(conn, sql)) {
					PrepareCommand(pstmt, paras);
					try (ResultSet rs = pstmt.executeQuery()) {
						fillDMDataTable(oratb, rs);
					}
				}
			} else {
				try (Statement stmt = conn.createStatement(ResultSet.TYPE_SCROLL_SENSITIVE, ResultSet.CONCUR_UPDATABLE);
					 ResultSet rs = stmt.executeQuery(sql)) {
					fillDMDataTable(oratb, rs);
				}
			}
			if (Log.isLoggerDebugEnabled()) {
				Log.DebugWriteInfo("SQL: " + sql);
				Log.DebugWriteInfo("Param: " + (paras==null?"":paras.getDebugInfo()) + ", Result: Rows=" + oratb.Rows.size());
			}
			return oratb;
		} catch (Exception ex) {
			throw DealRunSQLException(ex,sql,paras,"RunSQLReturnTable_200705_DM");
		} finally {
			try {
				if (isManualTransaction == false && conn != null) {
					conn.close();
				}
			} catch (SQLException ex) {
				ex.printStackTrace();
			}
		}
	}

	private static void fillDMDataTable(DataTable table, ResultSet rs) throws Exception {
		ResultSetMetaData rsmd = rs.getMetaData();
		int size = rsmd.getColumnCount();
		for (int i = 0; i < size; i++) {
			String columnName = rsmd.getColumnLabel(i + 1);
			if ("NO".equals(columnName) && SystemConfig.getAppCenterDBType() == DBType.DM){
				columnName="No";
			}
			table.Columns.Add(columnName, Para.getDAType(rsmd.getColumnType(i + 1)));
		}
		while (rs.next()) {
			DataRow dr = table.NewRow();
			for (int i = 0; i < size; i++) {
				Object val = rs.getObject(i + 1);
				if(dr.columns.get(i).DataType.toString().contains("String")){
					val = rs.getString(i + 1);
				}
				if (dr.columns.get(i).DataType.toString().contains("BigDecimal")) {
					if (val == null) {
						dr.setValue(i, null);
					} else {
						dr.setValue(i, val);
					}

				} else {
					dr.setValue(i, val);
				}
			}
			table.Rows.add(dr);
		}
	}

	private static DataTable RunSQLReturnTable_201902_PSQL(String sql, Paras paras) {
		ResultSet rs = null;
		Connection conn = null;
		Statement stmt = null;
		NamedParameterStatement pstmt = null;
		boolean isManualTransaction = false;
		if (sql.trim().endsWith("WHERE")) {
			sql = sql.replace("WHERE", "");
		}
		try {
			RunSqlConn rsc = obtainRunSqlConnection();
			conn = rsc.connection;
			isManualTransaction = rsc.manualTransaction;
			DataTable oratb = new DataTable("otb");
			if (null != paras && paras.size() > 0) {
				pstmt = new NamedParameterStatement(conn, sql);
				PrepareCommand(pstmt, paras);
				rs = pstmt.executeQuery();
				ResultSetMetaData rsmd = rs.getMetaData();
				int size = rsmd.getColumnCount();
				for (int i = 0; i < size; i++) {
					oratb.Columns.Add(rsmd.getColumnName(i + 1), Para.getDAType(rsmd.getColumnType(i + 1)));
				}
				while (rs.next()) {
					DataRow dr = oratb.NewRow();// 產生一列DataRow
					for (int i = 0; i < size; i++) {
						Object val = rs.getObject(i + 1);
						if(dr.columns.get(i).DataType.toString().contains("String")){
							val = rs.getString(i + 1);
							dr.setValue(i, val);
							continue;
						}
						if (dr.columns.get(i).DataType.toString().contains("Integer")
								|| dr.columns.get(i).DataType.toString().contains("Float")
								|| dr.columns.get(i).DataType.toString().contains("Double")) {
							if (val == null) {
								dr.setValue(i, null);
							} else {
								if(dr.columns.get(i).DataType.toString().contains("Float") || dr.columns.get(i).DataType.toString().contains("Double")){
									val = rs.getBigDecimal(i+1);
								}
								dr.setValue(i, val);
							}
							continue;
						}
						 if (dr.columns.get(i).DataType.toString().contains("BigDecimal")) {
							if (val == null) {
								dr.setValue(i, null);
							} else {
								dr.setValue(i, val);
							}

						} else {
							dr.setValue(i, val);
						}
					}
					oratb.Rows.add(dr);// DataTable加入此DataRow
				}
			} else {
				stmt = conn.createStatement(ResultSet.TYPE_SCROLL_SENSITIVE, ResultSet.CONCUR_UPDATABLE);
				rs = stmt.executeQuery(sql);
				ResultSetMetaData rsmd = rs.getMetaData();
				int size = rsmd.getColumnCount();
				for (int i = 0; i < size; i++) {
					oratb.Columns.Add(rsmd.getColumnName(i + 1), Para.getDAType(rsmd.getColumnType(i + 1)));
				}
				while (rs.next()) {
					DataRow dr = oratb.NewRow();// 產生一列DataRow

					for (int i = 0; i < size; i++) {

						Object val = rs.getObject(i + 1);
						if(dr.columns.get(i).DataType.toString().contains("String")){
							val = rs.getString(i + 1);
							dr.setValue(i, val);
							continue;
						}
						if (dr.columns.get(i).DataType.toString().contains("Integer")
								|| dr.columns.get(i).DataType.toString().contains("Float")
								|| dr.columns.get(i).DataType.toString().contains("Double")) {
							if (val == null) {
								dr.setValue(i, null);
							} else {
								if(dr.columns.get(i).DataType.toString().contains("Float") || dr.columns.get(i).DataType.toString().contains("Double")){
									val = rs.getBigDecimal(i+1);
								}
								dr.setValue(i, val);
							}
							continue;
						}
						if (dr.columns.get(i).DataType.toString().contains("BigDecimal")) {
							if (val == null) {
								dr.setValue(i, null);
							} else {
								dr.setValue(i, val);
							}

						} else {
							dr.setValue(i, val);
						}
					}
					oratb.Rows.add(dr);// DataTable加入此DataRow
				}
			}
			if (Log.isLoggerDebugEnabled()) {
				Log.DefaultLogWriteLineDebug("SQL: " + sql);
				Log.DefaultLogWriteLineDebug("Param: " + (paras==null?"":paras.getDebugInfo()) + ", Result: Rows=" + oratb.Rows.size());
			}
			return oratb;
		} catch (Exception ex) {
			throw DealRunSQLException(ex,sql,paras,"RunSQLReturnTable_201902_PSQL");
		} finally {
			try {
				if (rs != null)
					rs.close();
				if (stmt != null)
					stmt.close();
				if (pstmt != null)
					pstmt.close();
				if (isManualTransaction == false && conn != null)
					conn.close();
			} catch (SQLException ex) {
				ex.printStackTrace();
			}
		}
	}
	private static void PrepareCommand(NamedParameterStatement ps, Paras params) throws Exception {
		if (null == params || params.size() <= 0) {
			return;
		}
		try {
			for (Para para : params) {
				if (para.DAType == String.class) {
					try {
						if (para.val != null && !para.val.equals("")) {
							ps.setString(para.ParaName, String.valueOf(para.val));
						} else {
							ps.setString(para.ParaName, "");
						}
					} catch (Exception e) {
						ps.setString(para.ParaName, "");
					}
				} else if (para.DAType == Long.class) {
					ps.setLong(para.ParaName, (Long) para.val);
				} else if (para.DAType == Integer.class) {
					ps.setInt(para.ParaName, (int)para.val);
				} else if (para.DAType == Float.class) {
					ps.setFloat(para.ParaName, (Float) para.val);
				} else if (para.DAType == Double.class) {
					ps.setDouble(para.ParaName, (Double) para.val);
				} else if (para.DAType == BigDecimal.class) {
					ps.setBigDecimal(para.ParaName, (BigDecimal) para.val);
				} else if (para.DAType == Date.class) {
					Date date = (Date) para.val;
					if (date == null) {
						ps.setDate(para.ParaName, null);
					} else {
						ps.setDate(para.ParaName, new java.sql.Date(date.getTime()));
					}
				} else if (para.DAType == Boolean.class) {
					ps.setBoolean(para.ParaName, (Boolean) para.val);
				}else if (para.DAType == ArrayList.class){
					ps.setNull(para.ParaName,Types.NULL);
				}
			}
		} catch (SQLException ex) {
			String msg = "@运行查询在(PrepareCommand)出错  @异常信息：" + StringUtils.replace(ex.getMessage(), "\n", " ");
			Log.DefaultLogWriteLineError(msg, ex);
		}
	}
	private static void PrepareCallProCommand(CallableStatement ps, Paras params) throws Exception {
		if (null == params || params.size() <= 0) {
			return;
		}
		try {
			for (Para para : params) {
				if (para.DAType == String.class) {
					try {
						if (para.val != null && !para.val.equals("")) {
							ps.setString(para.ParaName, String.valueOf(para.val));
						} else {
							ps.setString(para.ParaName, "");
						}
					} catch (Exception e) {
						ps.setString(para.ParaName, "");
					}
				} else if (para.DAType == Long.class) {
					ps.setLong(para.ParaName, (Long) para.val);
				} else if (para.DAType == Integer.class) {
					// if ("".equals(para.val))
					// para.val = "0";
					ps.setInt(para.ParaName,
							para.val instanceof String ? Integer.parseInt("" + para.val) : (Integer) para.val);
				} else if (para.DAType == Float.class) {
					ps.setFloat(para.ParaName, (Float) para.val);
				} else if (para.DAType == Double.class) {
					ps.setDouble(para.ParaName, (Double) para.val);
				} else if (para.DAType == BigDecimal.class) {
					ps.setBigDecimal(para.ParaName, (BigDecimal) para.val);
				} else if (para.DAType == Date.class) {
					Date date = (Date) para.val;
					if (date == null) {
						ps.setDate(para.ParaName, null);
					} else {
						ps.setDate(para.ParaName, new java.sql.Date(date.getTime()));
					}
				} else if (para.DAType == Boolean.class) {
					ps.setBoolean(para.ParaName, (Boolean) para.val);
				}else if (para.DAType == ArrayList.class){
					ps.setNull(para.ParaName,Types.NULL);
				}
			}
		} catch (SQLException ex) {
			String msg = "@运行查询在(PrepareCommand)出错  @异常信息：" + StringUtils.replace(ex.getMessage(), "\n", " ");
			Log.DefaultLogWriteLineError(msg, ex);
		}
	}
	// 在当前Connection上执行
	public static DataTable RunSQLReturnTable(Paras ps) {
		return RunSQLReturnTable(ps.SQL, ps);
	}

	public static int RunSQLReturnTableCount = 0;

	public static String RunSQLReturnTableJson(String sql)
	{
		Paras ps = new Paras();
		return bp.tools.Json.ToJson(RunSQLReturnTable(sql, ps));
	}

	/**
	 * 传递一个select 语句返回一个查询结果集合。
	 *
	 * param sql
	 *            select sql
	 * @return 查询结果集合DataTable
	 * @throws Exception
	 */
	public static DataTable RunSQLReturnTable(String sql) {
		Paras ps = new Paras();
		return RunSQLReturnTable(sql, ps);
	}

	public static DataTable RunSQLReturnTable(String sql, String key1, Object v1, String key2, Object v2)
			throws Exception {
		Paras ens = new Paras();
		ens.Add(key1, v1);
		ens.Add(key2, v2);
		return RunSQLReturnTable(sql, ens);
	}

	public static DataTable RunSQLReturnTable(String sql, String key, Object val) {
		Paras ens = new Paras();
		ens.Add(key, val);
		return RunSQLReturnTable(sql, ens);
	}

	private static boolean lockRunSQLReTable = false;

	public static DataSet RunSQLReturnDataSet(String sqls) {
		DataSet ds = new DataSet();
		String[] str = sqls.split(";");
		for (String s : str) {
			if (DataType.IsNullOrEmpty(s) == true)
				continue;
			DataTable dt = DBAccess.RunSQLReturnTable(s);
			ds.Tables.add(dt);
		}
		return ds;
	}

	// 查询单个值的方法.

	// OleDbConnection
	public static float RunSQLReturnValFloat(Paras ps) throws Exception {
		return RunSQLReturnValFloat(ps.SQL, ps, 0);
	}

	public static float RunSQLReturnValFloat(String sql, Paras ps, float val) throws Exception {
		ps.SQL=sql;
		Object obj = DBAccess.RunSQLReturnVal(ps);

		try {
			if (obj == null || obj.toString().equals("")) {
				return val;
			} else {
				return Float.parseFloat(obj.toString());
			}
		} catch (RuntimeException ex) {
			throw new RuntimeException(ex.getMessage() + sql + " @OBJ=" + obj, ex);
		}
	}

	/**
	 * 运行sql返回float
	 *
	 * param sql
	 *            要执行的sql,返回一行一列.
	 * param isNullAsVal
	 *            如果是空值就返回的默认值
	 * @return float的返回值
	 * @throws Exception
	 */
	public static float RunSQLReturnValFloat(String sql, float isNullAsVal) throws Exception {
		return RunSQLReturnValFloat(sql, new Paras(), isNullAsVal);
	}

	public static float RunSQLReturnValFloat(String sql) throws Exception {
		try {
			return Float.parseFloat(DBAccess.RunSQLReturnVal(sql).toString());
		} catch (RuntimeException ex) {
			throw new RuntimeException(ex.getMessage() + sql, ex);
		}
	}

	public static int RunSQLReturnValInt(Paras ps, int IsNullReturnVal) {
		return RunSQLReturnValInt(ps.SQL, ps, IsNullReturnVal);
	}
	public static int RunSQLReturnValInt(String sql, int IsNullReturnVal) {
		Object obj = "";
		obj = DBAccess.RunSQLReturnVal(sql);
		if (obj == null || obj.toString().equals("")) {
			return IsNullReturnVal;
		} else {
			if (obj.toString().indexOf(".") != -1) {
				return Integer.parseInt(obj.toString().substring(0, obj.toString().indexOf(".")));
			} else {
				return Integer.parseInt(obj.toString());
			}

		}
	}

	public static long RunSQLReturnValLong(String sql, int IsNullReturnVal) {
		Object obj = "";
		obj = DBAccess.RunSQLReturnVal(sql);
		if (obj == null || obj.toString().equals("")) {
			return IsNullReturnVal;
		} else {
			if (obj.toString().indexOf(".") != -1) {
				return Long.parseLong(obj.toString().substring(0, obj.toString().indexOf(".")));
			} else {
				return Long.parseLong(obj.toString());
			}

		}
	}

	public static int RunSQLReturnValInt(String sql, int IsNullReturnVal, Paras paras) throws Exception {
		Object obj = "";

		obj = DBAccess.RunSQLReturnVal(sql, paras);
		if (obj == null || obj.toString().equals("")) {
			return IsNullReturnVal;
		} else {
			return Integer.parseInt(obj.toString());
		}
	}

	public static BigDecimal RunSQLReturnValDecimal(String sql, BigDecimal IsNullReturnVal, int blws) {
		Paras ps = new Paras();
		ps.SQL=sql;
		return RunSQLReturnValDecimal(ps, IsNullReturnVal, blws);
	}

	public static BigDecimal RunSQLReturnValDecimal(Paras ps, BigDecimal IsNullReturnVal, int blws) {
		try {
			Object obj = DBAccess.RunSQLReturnVal(ps);
			if (obj == null || "".equals(obj.toString())) {
				return IsNullReturnVal;
			} else {
				BigDecimal d = new BigDecimal(Double.valueOf(obj.toString()));
				/*
				 * warning return BigDecimal.(d, blws);
				 */
				return d.setScale(blws, BigDecimal.ROUND_HALF_UP);
			}
		} catch (RuntimeException ex) {
			throw new RuntimeException("RunSQLReturnValDecimal " + ex.getMessage() + ps.SQL, ex);
		}
	}

	// 在当前的Connection执行 SQL 语句，返回首行首列
	public static int RunSQLReturnCOUNT(String sql) {
		return RunSQLReturnTable(sql).Rows.size();
	}

	public static int RunSQLReturnValInt(Paras ps) {

		String str = DBAccess.RunSQLReturnString(ps.SQL, ps);
		if (str.contains(".")) {
			str = str.substring(0, str.indexOf("."));
		}
		try {
			if (DataType.IsNullOrEmpty(str)) {
				return 0;
			}
			return Integer.parseInt(str);
		} catch (RuntimeException ex) {
			throw new RuntimeException("@" + ps.SQL + "   Val=" + str + ex.getMessage(), ex);
		}
	}

	public static int RunSQLReturnValInt(String sql) {

		Object obj = DBAccess.RunSQLReturnVal(sql);
		/*
		 * warning if (obj == null || obj == DBNull.getValue()) { throw new
		 * RuntimeException("@没有获取您要查询的数据,请检查SQL:" + sql +
		 * " @关于查询出来的详细信息已经记录日志文件，请处理。"); }
		 */
		if (obj == null) {
			throw new RuntimeException("@没有获取您要查询的数据,请检查SQL:" + sql + " @关于查询出来的详细信息已经记录日志文件，请处理。");
		}
		String s = obj.toString();
		if (s.contains(".")) {
			s = s.substring(0, s.indexOf("."));
		}
		return Integer.parseInt(s);
	}

	public static int RunSQLReturnValInt(String sql, Paras paras) {
		return DBAccess.RunSQLReturnValInt(sql, paras, 0);
	}

	public static int RunSQLReturnValInt(String sql, Paras paras, int isNullAsVal) {
		try {
			Object obj = DBAccess.RunSQLReturnVal(sql, paras);
			if (obj == null ) {
				return isNullAsVal;
			} else {
				return Integer.parseInt(obj.toString());
			}
		} catch (java.lang.Exception e) {
			return isNullAsVal;
		}
	}

	public static String RunSQLReturnString(String sql, Paras ps) {
		if (ps == null) {
			ps = new Paras();
		}
		Object obj = DBAccess.RunSQLReturnVal(sql, ps);
		if (obj == null) {
			return null;
		} else {
			return obj.toString();
		}
	}

	/**
	 * 执行查询返回结果,如果为dbNull 返回 null.
	 *
	 * param sql
	 *            will run sql.
	 * @return ,如果为dbNull 返回 null.
	 * @throws Exception
	 */
	public static String RunSQLReturnString(String sql) {
		return RunSQLReturnString(sql, new Paras());

	}

	public static String RunSQLReturnStringIsNull(Paras ps, String isNullAsVal) throws Exception {
		String v = RunSQLReturnString(ps);
		if (v == null) {
			return isNullAsVal;
		} else {
			return v;
		}
	}

	/**
	 * 运行sql返回一个值
	 *
	 * @param sql
	 * @param isNullAsVal
	 * @return
	 * @throws Exception
	 */
	public static String RunSQLReturnStringIsNull(String sql, String isNullAsVal) {
		String s = RunSQLReturnString(sql, new Paras());
		if (s == null) {
			return isNullAsVal;
		}
		return s;
	}

	public static String RunSQLReturnString(Paras ps) {
		return RunSQLReturnString(ps.SQL, ps);
	}

	// 在当前的Connection执行 SQL 语句，返回首行首列
	public static Object RunSQLReturnVal(String sql, String pkey, Object val) throws Exception {
		Paras ps = new Paras();
		ps.Add(pkey, val);
		return RunSQLReturnVal(sql, ps);
	}

	public static Object RunSQLReturnVal(String sql, Paras paras) {
		RunSQLReturnTableCount++;
		DataTable dt = null;
		switch (SystemConfig.getAppCenterDBType()) {
			case Oracle:
			case KingBaseR3:
			case KingBaseR6:
			case GBASE8CByOracle:
				dt = DBAccess.RunSQLReturnTable_200705_Ora(sql, paras);
				break;
			case MSSQL:
				dt = DBAccess.RunSQLReturnTable_200705_SQL(sql, paras);
				break;
			case MySQL:
			case KingBaseR6ForMySQL:
			case GBASE8CByMySQL:
			case GBASE8A:
				dt = DBAccess.RunSQLReturnTable_200705_MySQL(sql, paras);
				break;
			case DM:
				dt = DBAccess.RunSQLReturnTable_200705_DM(sql, paras);
				break;
			case PostgreSQL:
			case HGDB:
				dt = DBAccess.RunSQLReturnTable_201902_PSQL(sql, paras);
				break;
			default:
				throw new RuntimeException("@没有判断的数据库类型");
		}
		if (dt.Rows.size() == 0) {
			return null;
		}
		return dt.Rows.get(0).getValue(0);
	}

	public static Object RunSQLReturnVal(Paras ps) {
		return RunSQLReturnVal(ps.SQL, ps);
	}

	public static Object RunSQLReturnVal(String sql) {
		RunSQLReturnTableCount++;
		DataTable dt = null;
		// System.out.print(SystemConfig.getAppCenterDBType());
		switch (SystemConfig.getAppCenterDBType()) {
		case Oracle:
		case KingBaseR3:
		case KingBaseR6:
		case GBASE8CByOracle:
			dt = DBAccess.RunSQLReturnTable_200705_Ora(sql, new Paras());
			break;
		case MSSQL:
			dt = DBAccess.RunSQLReturnTable_200705_SQL(sql, new Paras());
			break;
		case MySQL:
		case KingBaseR6ForMySQL:
		case GBASE8CByMySQL:
		case GBASE8A:
			dt = DBAccess.RunSQLReturnTable_200705_MySQL(sql, new Paras());
			break;
		case DM:
			dt = DBAccess.RunSQLReturnTable_200705_DM(sql, new Paras());
			break;
		case PostgreSQL:
		case HGDB:
			dt = DBAccess.RunSQLReturnTable_201902_PSQL(sql, new Paras());
			break;
		default:
			throw new RuntimeException("@没有判断的数据库类型");
		}
		if (dt.Rows.size() == 0)
			return null;

		return dt.Rows.get(0).getValue(0);
	}

	// 检查是不是存在
	/**
	 * 检查是不是存在
	 *
	 * param sql
	 *            sql
	 * @return 检查是不是存在
	 * @throws Exception
	 */
	public static boolean IsExits(String sql) throws Exception {
		if (sql.toUpperCase().contains("SELECT") == false)
			return DBAccess.IsExitsObject(sql);

		if (RunSQLReturnVal(sql) == null) {
			return false;
		}
		return true;
	}

	public static boolean IsExits(String sql, Paras ps) {
		if (RunSQLReturnVal(sql, ps) == null) {
			return false;
		}
		return true;
	}

	/**
	 * 判断是否存在主键pk .
	 *
	 * param tab
	 *            物理表
	 * @return 是否存在
	 * @throws Exception
	 */
	public static boolean IsExitsTabPK(String tab) {
		if (DBAccess.GetTablePKName(tab) == null)
			return false;
		else
			return true;

		/*Paras ps = new Paras();
		ps.Add("Tab", tab);
		String sql = "";
		switch (getAppCenterDBType()) {
		case MSSQL:
			sql = "SELECT column_name, table_name,CONSTRAINT_NAME FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE WHERE table_name =:Tab ";
			break;
		case Oracle:
			sql = "SELECT constraint_name, constraint_type,search_condition, r_constraint_name  from user_constraints WHERE table_name = upper(:Tab) AND constraint_type = 'P'";
			break;
		case MySQL:
		case KingBaseR6ForMySQL:
			sql = "SELECT column_name, table_name, CONSTRAINT_NAME from INFORMATION_SCHEMA.KEY_COLUMN_USAGE WHERE table_name =:Tab and table_schema='"
					+ SystemConfig.getAppCenterDBDatabase() + "' ";
			break;
		case DM:
			sql = "SELECT constraint_name, constraint_type,search_condition, r_constraint_name  from user_constraints WHERE table_name = upper(:Tab) AND constraint_type = 'P'";
			break;
		case KingBaseR3:
		case KingBaseR6:
			sql = "SELECT column_name, table_name, CONSTRAINT_NAME from INFORMATION_SCHEMA.KEY_COLUMN_USAGE WHERE upper(table_name) =upper(:Tab) ";
			break;
		case PostgreSQL:
		case HGDB:
			sql = " SELECT ";
			sql += " pg_constraint.conname AS pk_name ";
			sql += " FROM ";
			sql += " pg_constraint ";
			sql += " INNER JOIN pg_class ON pg_constraint.conrelid = pg_class.oid ";
			sql += " WHERE ";
			sql += " pg_class.relname =:Tab ";
			sql += " AND pg_constraint.contype = 'p' ";
			ps.Add("Tab", tab.toLowerCase());
			break;
		default:
			throw new RuntimeException("数据库连接配置失败！ ");
		}
		DataTable dt = DBAccess.RunSQLReturnTable(sql, ps);
		if (dt.Rows.size() >= 1) {
			return true;
		} else {
			return false;
		}*/
	}


	/**
	 判断系统中是否存在对象.

	 param
	 @return
	*/
	public static boolean IsExitsObject(String obj) throws Exception {
		//有的同事写的表名包含dbo.导致创建失败.
		obj = obj.replace("dbo.", "");
		obj=obj.trim();

		// 增加参数.
		Paras ps = new Paras();
		ps.Add("obj", obj);
		try
		{
			switch (getAppCenterDBType())
			{
				case Oracle:
				case DM:
					if (obj.indexOf(".") != -1)
					{
						obj = obj.split("[.]", -1)[1];
					}
					return IsExits("select object_name from all_objects WHERE  object_name = upper(:obj) and OWNER='" + SystemConfig.getUser().toUpperCase() + "' ", ps);
//
				case MSSQL:
					return IsExits("SELECT name FROM sysobjects WHERE name = '" + obj + "'");
				case PostgreSQL:
				case HGDB:
				case GBASE8CByOracle:
					return IsExits("SELECT relname FROM pg_class WHERE relname = '" + obj.toLowerCase() + "'");
				case Informix:
					return IsExits("select tabname from systables where tabname = '" + obj.toLowerCase() + "'");
				case MySQL:
				case KingBaseR6ForMySQL:
				case GBASE8A:
				case GBASE8CByMySQL:
					/*如果不是检查的PK.*/
					if (obj.indexOf(".") != -1)
					{
						obj = obj.split("[.]", -1)[1];
					}

					// *** 屏蔽到下面的代码, 不需要从那个数据库里取，jflow 发现的bug  edit by :zhoupeng   2016.01.26 for fuzhou.
					return IsExits("SELECT table_name, table_type FROM information_schema.tables  WHERE  table_name = '" + obj + "' AND TABLE_SCHEMA='" + SystemConfig.getAppCenterDBDatabase() + "' ");

				case Access:
					//return false ; //IsExits("SELECT * FROM MSysObjects WHERE (((MSysObjects.getName()) =  '"+obj+"' ))");
					return IsExits("SELECT * FROM MSysObjects WHERE Name =  '" + obj + "'");
				case KingBaseR3:
				case KingBaseR6:
					if (obj.indexOf(".") != -1)
					{
						obj = obj.split("[.]", -1)[1];
					}
					return IsExits("select object_name from all_objects WHERE  object_name = :obj ", ps);

				default:
					throw new RuntimeException("没有识别的数据库编号");
			}
		}catch (Exception ex)
		{
			throw new Exception("err@判断对象是否存在出现错误,请检查数据库设置不能区分大小写,参考:https://gitee.com/opencc/JFlow/wikis/pages/preview?sort_id=9400758&doc_id=31094, 详细信息:" + ex.getMessage());
		}
	}

	/**
	 * 是否存在索引？
	 * @param table 表名称
	 * @param indexName 索引名称
	 * @return 是否存在索引？
	 */
	public static Boolean IsExitsTableIndex(String table, String indexName) throws Exception {
		String sql = "";

		int i = 0;
		switch (DBAccess.getAppCenterDBType())
		{
			case MSSQL:
				i = DBAccess.RunSQLReturnValInt("SELECT COUNT(*) FROM sys.indexes  WHERE object_id=OBJECT_ID('" + table + "', N'U') and NAME='" + indexName + "'", 0);
				break;
			case KingBaseR6ForMySQL:
				sql = "SELECT COUNT(*) FROM pg_indexes WHERE schemaname = '" + bp.difference.SystemConfig.getAppCenterDBDatabase() + "' AND tablename = '" + table + "' AND indexname = '" + indexName + "' ";
				i = DBAccess.RunSQLReturnValInt(sql);
				break;
			case MySQL:
			case GBASE8CByMySQL:
			case GBASE8A:
				sql = "SELECT count(*) FROM information_schema.statistics WHERE table_schema='" + bp.difference.SystemConfig.getAppCenterDBDatabase() + "' AND table_name = '" + table + "' AND index_name = '" + indexName + "' ";
				i = DBAccess.RunSQLReturnValInt(sql);
				break;
			case PostgreSQL:
			case UX:
			case HGDB:
				sql = "SELECT count(*) FROM pg_indexes WHERE  tablename = '" + table.toLowerCase() + "' and indexname = '" + indexName.toLowerCase() + "'";
				//string sql1 = "select count(*) from information_schema.statistics where   table_name ='" + table.ToLower() + "' and  index_name='" + indexName.ToLower() + "'";
				i = DBAccess.RunSQLReturnValInt(sql);
				break;
			case DM:
				if (table.indexOf(".") != -1)
					table = table.split(".")[1];
				i = DBAccess.RunSQLReturnValInt("SELECT COUNT(*) from user_indexes WHERE table_name=upper('" + table + "') AND index_name=upper('" + indexName + "')");
				break;
			case Oracle:
			case KingBaseR3:
			case KingBaseR6:
			case GBASE8CByOracle:
				if (table.indexOf(".") != -1)
					table = table.split(".")[1];
				i = DBAccess.RunSQLReturnValInt("SELECT COUNT(*) from user_indexes WHERE table_name=upper('" + table + "') AND index_name=upper('" + indexName + "')");
				break;

			default:
				throw new Exception("err@IsExitsTableCol没有判断的数据库类型.");
		}
        return i >= 1;
	}

	/**
	 * 表中是否存在指定的列
	 *
	 * param table
	 *            表名
	 * param col
	 *            列名
	 * @return 是否存在 true=存在，false=不存在
	 * @throws Exception
	 */
	public static boolean IsExitsTableCol(String table, String col) throws Exception {
		Paras ps = new Paras();
		ps.Add("tab", table);
		ps.Add("col", col);

		int i = 0;
		switch (DBAccess.getAppCenterDBType()) {
		// case Access:
		// return false;
		// break;
		case MSSQL:
			i = DBAccess.RunSQLReturnValInt("SELECT  COUNT(*) FROM information_schema.COLUMNS  WHERE TABLE_NAME='"
					+ table + "' AND COLUMN_NAME='" + col + "'", 0);
			break;
		case MySQL:
		case KingBaseR6ForMySQL:
		case GBASE8CByMySQL:
		case GBASE8A:
			String sql = "select count(*) FROM information_schema.columns WHERE TABLE_SCHEMA='"
					+ SystemConfig.getAppCenterDBDatabase() + "' AND table_name ='" + table
					+ "' and column_Name='" + col + "'";
			i = DBAccess.RunSQLReturnValInt(sql);
			break;
		case Oracle:
		case KingBaseR3:
		case KingBaseR6:
		case GBASE8CByOracle:
			if (table.indexOf(".") != -1) {
				table = table.split("[.]", -1)[1];
			}
			i = DBAccess.RunSQLReturnValInt(
					"SELECT COUNT(*) from user_tab_columns  WHERE table_name= upper(:tab) AND column_name= upper(:col) ",
					ps);
			break;
		case DM:
			if (table.indexOf(".") != -1) {
				table = table.split("[.]", -1)[1];
			}
			i = DBAccess.RunSQLReturnValInt(
					"SELECT COUNT(*) AS CNT  FROM DBA_TAB_COLUMNS where TABLE_NAME=upper(:tab) and COLUMN_NAME = upper(:col) AND OWNER='" + SystemConfig.getUser().toUpperCase() + "'",
					ps);
			break;
		case PostgreSQL:
		case HGDB:
			String sql1 = "select count(*) from information_schema.columns where   table_name ='" + table.toLowerCase() + "' and  column_name='" + col.toLowerCase() + "'";
			i = DBAccess.RunSQLReturnValInt(sql1);
			break;
		default:
			throw new RuntimeException("error");
		}
		if (i == 1) {
			return true;
		} else {
			return false;
		}
	}

	/**
	 * 获得表的基础信息，返回如下列: 1, 字段名称，字段描述，字段类型，字段长度.
	 *
	 * param tableName
	 *            表名
	 */
	public static DataTable GetTableSchema(String tableName) {
		String sql = "";
		switch (SystemConfig.getAppCenterDBType()) {
		case MSSQL:
			sql = "SELECT column_name as FName, data_type as FType, CHARACTER_MAXIMUM_LENGTH as FLen , column_name as FDesc FROM information_schema.columns where table_name='"
					+ tableName + "'";
			break;
		case Oracle:
		case KingBaseR3:
		case KingBaseR6:
		case DM:
		case GBASE8CByOracle:
			sql = "SELECT COLUMN_NAME as FName,DATA_TYPE as FType,DATA_LENGTH as FLen,COLUMN_NAME as FDesc FROM all_tab_columns WHERE table_name = upper('"
					+ tableName + "')";
			break;
		case MySQL:
		case KingBaseR6ForMySQL:
		case GBASE8CByMySQL:
		case GBASE8A:
			sql = "SELECT COLUMN_NAME FName,DATA_TYPE FType,CHARACTER_MAXIMUM_LENGTH FLen,COLUMN_COMMENT FDesc FROM information_schema.columns WHERE table_name='"
					+ tableName + "' and TABLE_SCHEMA='" + SystemConfig.getAppCenterDBDatabase() + "'";
			break;

		default:
			break;
		}

		DataTable dt = DBAccess.RunSQLReturnTable(sql);
		if (SystemConfig.getAppCenterDBFieldCaseModel()!=FieldCaseModel.None ) {
			dt.Columns.get(0).setColumnName("FName");
			dt.Columns.get(1).setColumnName("FType");
			dt.Columns.get(2).setColumnName("FLen");
			dt.Columns.get(3).setColumnName("FDesc");
		}
		return dt;
	}

	/**
	 * 安装前检查数据库用户权限
	 *
	 * @return
	 */
	public static boolean isCanInstall() {
		String checkSql = "CREATE TABLE CHECKDB(NO int)";
		try {
			// 建表
			RunSQL(checkSql);
			// 建视图
			checkSql = "CREATE VIEW CHECKDBVIEW AS SELECT * FROM CHECKDB";
			RunSQL(checkSql);
			// 删除表
			checkSql = "DROP TABLE CHECKDB";
			RunSQL(checkSql);
			// 删除视图
			checkSql = "DROP VIEW CHECKDBVIEW";
			RunSQL(checkSql);
		} catch (Exception e) {
			return false;
		}
		return true;
	}

	public static void AlterColumnToBigInt(String table, String fieldName) {
		String sql = "";
		switch (SystemConfig.getAppCenterDBType()) {
			case Oracle:
				//判断是否有索引
				sql="SELECT index_name FROM user_indexes WHERE table_name = '"+table+"'";
				DataTable dt = DBAccess.RunSQLReturnTable(sql);
				if(dt.Rows.size()!=0){
					String indexName = dt.Rows.get(0).getValue(0).toString();
					DBAccess.RunSQL("DROP INDEX "+indexName);
				}
				//创建新字段
				DBAccess.RunSQL("ALTER TABLE " + table + " ADD (MyPK_NEW NUMBER(19))");
				//把数据转到新字段
				DBAccess.RunSQL("UPDATE " + table + " SET MyPK_NEW = " + fieldName);
				//删除旧字段
				DBAccess.RunSQL("ALTER TABLE " + table + " DROP COLUMN " + fieldName);
				//把新字段改成旧字段
				DBAccess.RunSQL("ALTER TABLE " +table+" RENAME COLUMN MyPK_NEW TO "+ fieldName);
				break;
            case DM:
                sql = "ALTER TABLE " + table + " MODIFY (" + fieldName + "  BIGINT)";
                break;
			case MSSQL:
			case GBASE8CByOracle:
				//判断是否有索引
				sql="SELECT i.name AS IndexName FROM  sys.indexes i " +
						" INNER JOIN sys.index_columns ic ON i.object_id = ic.object_id AND i.index_id = ic.index_id " +
						" INNER JOIN  sys.columns c ON ic.object_id = c.object_id AND ic.column_id = c.column_id " +
						" WHERE  i.object_id = OBJECT_ID('"+table+"')   AND c.name = '"+fieldName+"'" +
						" ORDER BY  i.name, ic.key_ordinal";
				dt = DBAccess.RunSQLReturnTable(sql);
				if(dt.Rows.size()!=0){
					String indexName = dt.Rows.get(0).getValue(0).toString();
					DBAccess.RunSQL("DROP INDEX "+indexName+" ON "+table);
				}
				sql = "ALTER TABLE " + table + " ALTER COLUMN " + fieldName + " bigint";
				break;
			case KingBaseR3:
			case KingBaseR6:
			case KingBaseR8:
				sql = "ALTER TABLE " + table + " ALTER COLUMN " + fieldName + " TYPE bigint USING " + fieldName + "::bigint";
				break;
			case PostgreSQL:
			case HGDB:
				sql = "ALTER TABLE " + table.toLowerCase() + " ALTER COLUMN " + fieldName.toLowerCase() + " SET DATA TYPE BIGINT";
				break;
			case MySQL:
			case KingBaseR6ForMySQL:
			case GBASE8CByMySQL:
			case GBASE8A:
				sql = "ALTER TABLE " + table + " MODIFY " + fieldName + " bigint(64)";
				break;

			default:
				Log.DebugWriteError("修改MyPK类型错误： " + "@不支持的数据库类型." + SystemConfig.getAppCenterDBType());
				throw new RuntimeException("@不支持的数据库类型." + SystemConfig.getAppCenterDBType());
		}
		DBAccess.RunSQL(sql);
	}

	/**
	 * 删除表的主键
	 *
	 * param table
	 *            表名称
	 */
	public static void DropTablePK(String table) {
		String pkName = DBAccess.GetTablePKName(table);
		if (pkName == null) {
			return;
		}

		String sql = "";
		switch (SystemConfig.getAppCenterDBType()) {
		case Oracle:
		case DM:
		case MSSQL:
		case KingBaseR3:
		case KingBaseR6:
		case GBASE8CByOracle:
			sql = "ALTER TABLE " + table + " DROP CONSTRAINT " + pkName;
			break;
		case PostgreSQL:
		case HGDB:
			sql = "ALTER TABLE " + table.toLowerCase() + " DROP CONSTRAINT " + pkName.toLowerCase();
			break;
		case KingBaseR6ForMySQL:
			sql = "ALTER TABLE " + table.toLowerCase() + " DROP CONSTRAINT " + pkName;
			break;
		case MySQL:
		case GBASE8CByMySQL:
		case GBASE8A:
			sql = "ALTER TABLE " + table + " DROP primary key";
			break;

		default:
			Log.DebugWriteError("DBAccess DropTablePK " + "@不支持的数据库类型." + SystemConfig.getAppCenterDBType());
			throw new RuntimeException("@不支持的数据库类型." + SystemConfig.getAppCenterDBType());
		}
		DBAccess.RunSQL(sql);
	}

	/**
	 * 获得table的主键
	 *
	 * param table
	 *            表名称
	 * @return 主键名称、没有返回为空.
	 */
	public static String GetTablePKName(String table) {
		String sql = "";
		switch (getAppCenterDBType()) {
		case Access:
			return null;
		case MSSQL:
			sql = "SELECT CONSTRAINT_NAME,column_name FROM INFORMATION_SCHEMA.KEY_COLUMN_USAGE WHERE table_name ='"
					+ table + "'";
			break;
		case Oracle:
		case KingBaseR3:
		case KingBaseR6:
			sql = "SELECT constraint_name, constraint_type,search_condition, r_constraint_name  from user_constraints WHERE table_name = '"
					+ table.toUpperCase() + "' AND constraint_type = 'P'";
			break;
        case DM:
            sql = "SELECT constraint_name, constraint_type,search_condition, r_constraint_name  from user_constraints WHERE " +
                    "owner = '" + SystemConfig.getAppCenterDBDatabase() + "' AND table_name = '" + table.toUpperCase() + "' AND constraint_type = 'P'";
            break;
		case KingBaseR6ForMySQL:
			sql = "SELECT kcu.CONSTRAINT_NAME\n" +
					"FROM information_schema.table_constraints tc\n" +
					"JOIN information_schema.key_column_usage kcu \n" +
					"  ON tc.constraint_name = kcu.constraint_name\n" +
					"  AND tc.table_schema = kcu.table_schema\n" +
					"WHERE tc.constraint_type = 'PRIMARY KEY'\n" +
					"  AND tc.table_schema = '" + SystemConfig.getAppCenterDBDatabase() + "'\n" +
					"  AND tc.table_name = '" + table.toUpperCase() + "'";
			break;
		case MySQL:
		case GBASE8CByMySQL:
		case GBASE8A:
		case GBASE8CByOracle:
				sql = "SELECT CONSTRAINT_NAME , column_name, table_name CONSTRAINT_NAME from INFORMATION_SCHEMA.KEY_COLUMN_USAGE WHERE table_name ='"
					+ table + "' and table_schema='" + SystemConfig.getAppCenterDBDatabase() + "' ";
			break;
		case Informix:
			sql = "SELECT * FROM sysconstraints c inner j = lower('"
					+ table.toLowerCase() + "') and constrtype = 'P'";
			break;
		case PostgreSQL:
		case HGDB:
			sql = " SELECT ";
			sql += " pg_constraint.conname AS pk_name ";
			sql += " FROM ";
			sql += " pg_constraint ";
			sql += " INNER JOIN pg_class ON pg_constraint.conrelid = pg_class.oid ";
			sql += " WHERE ";
			sql += " pg_class.relname ='"+table.toLowerCase()+"'";
			sql += " AND pg_constraint.contype = 'p' ";
			break;
		default:
			Log.DebugWriteError("DBAccess GetTablePKName " + "@没有判断的数据库类型.");
			throw new RuntimeException("@没有判断的数据库类型.");
		}
		DataTable dt = DBAccess.RunSQLReturnTable(sql);
		if (dt.Rows.size() == 0) {
			return null;
		}
		return dt.getValue(0, 0).toString();
	}

	/**
	 * 从数据库里获得文本
	 *
	 * param tableName
	 *            表名
	 * param tablePK
	 *            主键
	 * param pkVal
	 *            主键值
	 * param fileSaveField
	 *            保存字段
	 * @return
	 * @throws Exception
	 */
	public static String GetBigTextFromDB(String tableName, String tablePK, String pkVal, String fileSaveField)throws Exception {
		//对于特殊的数据库进行判断.
		if (SystemConfig.getAppCenterDBType() == DBType.Oracle
				|| SystemConfig.getAppCenterDBType() == DBType.DM
				|| SystemConfig.getAppCenterDBType() == DBType.KingBaseR3
				|| SystemConfig.getAppCenterDBType() == DBType.KingBaseR6) {
			byte[] byteFile = GetByteFromDB(tableName, tablePK, pkVal, fileSaveField);
			if (byteFile == null) {
				return "";
			}
			return new String(byteFile,"UTF-8");
		}
		//其他的数据库类型直接从 text字段去.
		if(DataType.IsNullOrEmpty(pkVal)==true)
			return "";
		try {
			String strSQL = "SELECT " + fileSaveField + " FROM " + tableName + " WHERE " + tablePK + "='" + pkVal + "'";
			return DBAccess.RunSQLReturnStringIsNull(strSQL, "");
		}catch(Exception e){
            if (DBAccess.IsExitsTableCol(tableName, fileSaveField) == false)
            {
                String sql = "ALTER TABLE " + tableName + " ADD  " + fileSaveField + " text ";
                DBAccess.RunSQL(sql);
				return "";
			}
            String getSql = "SELECT " + fileSaveField + " FROM " + tableName + " WHERE " + tablePK + " = '" + pkVal + "'";
            return DBAccess.RunSQLReturnString(getSql);
		}
	}
	public static byte[] GetByteFromDB(String tableName, String tablePK, String pkVal, String fileSaveField) throws Exception {

		return GetByteFromDB (tableName,  tablePK,  pkVal,  fileSaveField,true);
	}
	/**
	 * 从数据库里提取文件
	 *
	 * param tableName
	 *            表名
	 * param tablePK
	 *            表主键
	 * param pkVal
	 *            主键值
	 * param fileSaveField
	 *            字段
	 */
	public static byte[] GetByteFromDB(String tableName, String tablePK, String pkVal, String fileSaveField,boolean isFirst)  throws Exception {
        //增加对oracle数据库的逻辑 qin
        if (bp.difference.SystemConfig.getAppCenterDBType() == DBType.Oracle
				|| SystemConfig.getAppCenterDBType() == DBType.DM
        		|| SystemConfig.getAppCenterDBType() == DBType.KingBaseR3
        		|| SystemConfig.getAppCenterDBType() == DBType.KingBaseR6
				|| SystemConfig.getAppCenterDBType() == DBType.GBASE8CByOracle) {

            Connection conn = null;
            PreparedStatement pstmt = null;
            ResultSet rs = null;
            try {
                conn = DBAccess.getGetAppCenterDBConn_Oracle();
                String strSQL = "SELECT " + fileSaveField + " FROM " + tableName + " WHERE " + tablePK + "='" + pkVal + "'";
                pstmt = conn.prepareStatement(strSQL);
                rs = pstmt.executeQuery();
                byte[] byteFile = null;
                if (rs.next()) {
                    byteFile = rs.getBytes(fileSaveField);
                }
                return byteFile;
            } catch (Exception ex) {
                // 如果字段不存在，自动补充 blob 字段后返回 null，由上层按需重新写入数据
                if (DBAccess.IsExitsTableCol(tableName, fileSaveField) == false) {
                    String sql = "ALTER TABLE " + tableName + " ADD  " + fileSaveField + " blob ";
                    DBAccess.RunSQL(sql);
                    return null;
                } else {
                    // 字段存在但类型不正确，尝试自动修复为 blob 类型
                    DBAccess.RunSQL("ALTER TABLE " + tableName + " RENAME COLUMN " + fileSaveField + " TO " + fileSaveField + "_bak");
                    DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD  " + fileSaveField + " blob ");
                    DBAccess.RunSQL("UPDATE " + tableName + " SET " + fileSaveField + " = " + fileSaveField + "_bak");
                    DBAccess.RunSQL("ALTER TABLE " + tableName + " DROP COLUMN " + fileSaveField + "_bak");
                    if (isFirst == true) {
                        // 再试一次，避免死循环
                        return GetByteFromDB(tableName, tablePK, pkVal, fileSaveField, false);
                    }
                    throw new Exception("表:" + tableName + "查询字段" + fileSaveField + "失败" + ex.getMessage());
                }
            } finally {
                try {
                    if (rs != null)
                        rs.close();
                } catch (Exception e) {
                }
                try {
                    if (pstmt != null)
                        pstmt.close();
                } catch (Exception e) {
                }
                try {
                    if (conn != null)
                        conn.close();
                } catch (Exception e) {
                }
            }
        }

        if (bp.difference.SystemConfig.getAppCenterDBType() == DBType.MSSQL) {
            Connection conn = null;
            PreparedStatement pstmt = null;
            ResultSet rs = null;
            try {
                conn = DBAccess.getGetAppCenterDBConn_MSSQL();
                String strSQL = "SELECT " + fileSaveField + " FROM " + tableName + " WHERE " + tablePK + "='" + pkVal + "'";
                pstmt = conn.prepareStatement(strSQL);
                rs = pstmt.executeQuery();
                byte[] byteFile = null;
                if (rs.next()) {
                    byteFile = rs.getBytes(fileSaveField);
                }
                return byteFile;
            } catch (Exception ex) {
                if (DBAccess.IsExitsTableCol(tableName, fileSaveField) == false) {
                    /*如果没有此列，就自动创建此列.*/
                    String sql = "ALTER TABLE " + tableName + " ADD  " + fileSaveField + " image ";
                    DBAccess.RunSQL(sql);
                    return null;
                }
                throw new Exception("@缺少此字段,有可能系统自动修复." + ex.getMessage());
            } finally {
                try {
                    if (rs != null)
                        rs.close();
                } catch (Exception e) {
                }
                try {
                    if (pstmt != null)
                        pstmt.close();
                } catch (Exception e) {
                }
                try {
                    if (conn != null)
                        conn.close();
                } catch (Exception e) {
                }
            }
        }
        if (SystemConfig.isMySQLFamily(bp.difference.SystemConfig.getAppCenterDBType())) {
            Connection conn = null;
            PreparedStatement pstmt = null;
            ResultSet rs = null;
            try {
                conn = DBAccess.getGetAppCenterDBConn_MySQL();
                String strSQL = "SELECT " + fileSaveField + " FROM " + tableName + " WHERE " + tablePK + "='" + pkVal + "'";
                pstmt = conn.prepareStatement(strSQL);
                rs = pstmt.executeQuery();
                byte[] byteFile = null;
                if (rs.next()) {
                    byteFile = rs.getBytes(fileSaveField);
                }
                return byteFile;
            } catch (Exception ex) {
                if (DBAccess.IsExitsTableCol(tableName, fileSaveField) == false) {
                    /*如果没有此列，就自动创建此列.*/
                    String sql = "ALTER TABLE " + tableName + " ADD  " + fileSaveField + " longblob NULL ";
                    DBAccess.RunSQL(sql);
                    return null;
                }
                throw new Exception("@缺少此字段,有可能系统自动修复." + ex.getMessage()
                        + "， 请检查该表[" + tableName + "]字段[" + fileSaveField + "]是否是  LONGBLOB 类型.");
            } finally {
                try {
                    if (rs != null)
                        rs.close();
                } catch (Exception e) {
                }
                try {
                    if (pstmt != null)
                        pstmt.close();
                } catch (Exception e) {
                }
                try {
                    if (conn != null)
                        conn.close();
                } catch (Exception e) {
                }
            }
        }
        if (bp.difference.SystemConfig.getAppCenterDBType() == DBType.PostgreSQL
                || bp.difference.SystemConfig.getAppCenterDBType() == DBType.HGDB) {
            Connection conn = null;
            PreparedStatement pstmt = null;
            ResultSet rs = null;
            try {
                conn = DBAccess.getGetAppCenterDBConn_PSQL();
                String strSQL = "SELECT " + fileSaveField + " FROM " + tableName + " WHERE " + tablePK + "='" + pkVal + "'";
                pstmt = conn.prepareStatement(strSQL);
                rs = pstmt.executeQuery();
                byte[] byteFile = null;
                if (rs.next()) {
                    byteFile = rs.getBytes(fileSaveField);
                }
                return byteFile;
            } catch (Exception ex) {
                if (DBAccess.IsExitsTableCol(tableName, fileSaveField) == false) {
                    /*如果没有此列，就自动创建此列.*/
                    String sql = "ALTER TABLE " + tableName + " ADD  " + fileSaveField + " bytea  ";
                    DBAccess.RunSQL(sql);
                    return null;
                }
                throw new Exception("@缺少此字段,有可能系统自动修复." + ex.getMessage()
                        + "， 请检查该表[" + tableName + "]字段[" + fileSaveField + "]是否是  LONGBLOB 类型.");
            } finally {
                try {
                    if (rs != null)
                        rs.close();
                } catch (Exception e) {
                }
                try {
                    if (pstmt != null)
                        pstmt.close();
                } catch (Exception e) {
                }
                try {
                    if (conn != null)
                        conn.close();
                } catch (Exception e) {
                }
            }
        }
        return null;
    }



	/**
	 * 开启事物 @xushuaho
	 */
	public static void DoTransactionBegin() throws Exception {

		Connection conn = ContextHolderUtils.getInstance().getDataSource().getConnection();
		conn.setAutoCommit(false); // 设置不能自动提交.
		SetConnOfTransactionForMySQL(WebUser.getNo(), conn);
	}

	// 提交事物 @xushuaho
	public static void DoTransactionCommit() throws Exception {

		String id = WebUser.getNo();
		Connection conn = DBAccess.GetConnOfTransactionForMySQL(id);
		conn.commit();
		conn.setAutoCommit(true); // 设置不能自动提交.
		conn.close();
		_HashtableConn.remove(id);
	}

	// 回滚事物 @xushuaho
	public static void DoTransactionRollback() throws Exception {

		String buessID = WebUser.getNo();

		Connection conn = DBAccess.GetConnOfTransactionForMySQL(buessID);
		conn.rollback();
		conn.setAutoCommit(true); // 设置不能自动提交.
		conn.close();
		_HashtableConn.remove(buessID);

	}

	public static DataTable ToLower(DataTable dt) {
		// 把列名转成小写.
		for (int i = 0; i < dt.Columns.size(); i++) {
			dt.Columns.get(i).setColumnName(dt.Columns.get(i).ColumnName.toLowerCase());
		}
		return dt;
	}

	/**
	 * 检查是否连接成功.
	 *
	 * @return
	 */
	public static boolean TestIsConnection() {
		try {
			switch (SystemConfig.getAppCenterDBType()) {
			case MSSQL:
			case HGDB:
			case PostgreSQL:
				DBAccess.RunSQLReturnString("SELECT 1+2 ");
				break;
			case Oracle:
			case KingBaseR3:
			case KingBaseR6:
			case DM:
			case MySQL:
			case KingBaseR6ForMySQL:
			case GBASE8CByOracle:
			case GBASE8CByMySQL:
			case GBASE8A:
				DBAccess.RunSQLReturnString("SELECT 1+2 FROM DUAL ");
				break;
			case Informix:
				DBAccess.RunSQLReturnString("SELECT 1+2 FROM DUAL ");
				break;
			default:
				break;
			}
			return true;
		} catch (RuntimeException ex) {
			return false;
		}
	}

	/**
	 * 通用SQL查询分页返回DataTable
	 *
	 * param sql
	 *            SQL语句，不带排序（Order By）语句
	 * param pageSize
	 *            每页记录数量
	 * param pageIdx
	 *            请求页码
	 * param key
	 *            记录主键（不能为空，不能有重复，必须包含在返回字段中）
	 * param orderKey
	 *            排序字段（此字段必须包含在返回字段中）
	 * param orderType
	 *            排序方式，ASC/DESC
	 * @return
	 */
	public static DataTable RunSQLReturnTable(String sql, int pageSize, int pageIdx, String key, String orderKey,
			String orderType) {
		switch (DBAccess.getAppCenterDBType()) {
		case MSSQL:
			return RunSQLReturnTable_201612_SQL(sql, pageSize, pageIdx, key, orderKey, orderType);
		case Oracle:
		case KingBaseR3:
		case KingBaseR6:
		case GBASE8CByOracle:
			return RunSQLReturnTable_201612_Ora(sql, pageSize, pageIdx, orderKey, orderType);
		case MySQL:
		case KingBaseR6ForMySQL:
		case GBASE8CByMySQL:
		case GBASE8A:
			return RunSQLReturnTable_201612_MySql(sql, pageSize, pageIdx, key, orderKey, orderType);
		case DM:
			return RunSQLReturnTable_201612_DM(sql, pageSize, pageIdx, orderKey, orderType);
		case PostgreSQL:
		case HGDB:
			return RunSQLReturnTable_201612_PostgreSQL(sql, pageSize, pageIdx, key, orderKey, orderType);
		default:
			throw new RuntimeException("@未涉及的数据库类型！");
		}
	}

	/**
	 * 通用SqlServer查询分页返回DataTable
	 * @param sql SQL语句，不带排序（Order By）语句
	 * @param pageSize 每页记录数量
	 * @param pageIdx 请求页码
	 * @param key 记录主键（不能为空，不能有重复，必须包含在返回字段中）
	 * @param orderKey 排序字段（此字段必须包含在返回字段中）
	 * @param orderType 排序方式，ASC/DESC
	 * @return DataTable
	 */
	private static DataTable RunSQLReturnTable_201612_SQL(String sql, int pageSize, int pageIdx, String key,
			String orderKey, String orderType) {
		String sqlstr = "";

		orderType = DataType.IsNullOrEmpty(orderType) ? "ASC" : orderType.toUpperCase();

		if (pageIdx < 1) {
			pageIdx = 1;
		}

		if (pageIdx == 1) {
			sqlstr = "SELECT TOP " + pageSize + " * FROM (" + sql + ") T1" + (DataType.IsNullOrEmpty(orderKey) ? ""
					: String.format(" ORDER BY T1.%1$s %2$s", orderKey, orderType));
		} else {
			sqlstr = "SELECT TOP " + pageSize + " * FROM (" + sql + ") T1" + " WHERE T1." + key
					+ (orderType.equals("ASC") ? " > " : " < ") + "(" + " SELECT "
					+ (orderType.equals("ASC") ? "MAX(T3." : "MIN(T3.") + key + ") FROM (" + " SELECT TOP ((" + pageIdx
					+ " - 1) * 10) T2." + key + " FROM (" + sql + ") T2"
					+ (DataType.IsNullOrEmpty(orderKey) ? ""
							: String.format(" ORDER BY T2.%1$s %2$s", orderKey, orderType))
					+ " ) T3)" + (DataType.IsNullOrEmpty(orderKey) ? ""
							: String.format(" ORDER BY T1.%1$s %2$s", orderKey, orderType));
		}

		return RunSQLReturnTable(sqlstr);
	}

	/**
	 * 通用Oracle查询分页返回DataTable
	 *
	 * param sql
	 *            SQL语句，不带排序（Order By）语句
	 * param pageSize
	 *            每页记录数量
	 * param pageIdx
	 *            请求页码
	 * param orderKey
	 *            排序字段（此字段必须包含在返回字段中）
	 * param orderType
	 *            排序方式，ASC/DESC
	 * @return
	 */
	private static DataTable RunSQLReturnTable_201612_Ora(String sql, int pageSize, int pageIdx, String orderKey,
			String orderType) {
		if (pageIdx < 1) {
			pageIdx = 1;
		}

		int start = (pageIdx - 1) * pageSize + 1;
		int end = pageSize * pageIdx;

		orderType = DataType.IsNullOrEmpty(orderType) ? "ASC" : orderType.toUpperCase();

		String sqlstr = "SELECT * FROM ( SELECT T1.*, ROWNUM RN " + "FROM (SELECT * FROM  (" + sql + ") T2 "
				+ (DataType.IsNullOrEmpty(orderType) ? "" : String.format("ORDER BY T2.%1$s %2$s", orderKey, orderType))
				+ ") T1 WHERE ROWNUM <= " + end + " ) WHERE RN >=" + start;

		return RunSQLReturnTable(sqlstr);
	}

	/**
	 * 通用DM查询分页返回DataTable
	 *
	 * param sql
	 *            SQL语句，不带排序（Order By）语句
	 * param pageSize
	 *            每页记录数量
	 * param pageIdx
	 *            请求页码
	 * param orderKey
	 *            排序字段（此字段必须包含在返回字段中）
	 * param orderType
	 *            排序方式，ASC/DESC
	 * @return
	 */
	private static DataTable RunSQLReturnTable_201612_DM(String sql, int pageSize, int pageIdx, String orderKey,
														  String orderType) {
		if (pageIdx < 1) {
			pageIdx = 1;
		}

		int start = (pageIdx - 1) * pageSize + 1;
		int end = pageSize * pageIdx;

		orderType = DataType.IsNullOrEmpty(orderType) ? "ASC" : orderType.toUpperCase();

		String sqlstr = "SELECT * FROM ( SELECT T1.*, ROWNUM RN " + "FROM (SELECT * FROM  (" + sql + ") T2 "
				+ (DataType.IsNullOrEmpty(orderType) ? "" : String.format("ORDER BY T2.%1$s %2$s", orderKey, orderType))
				+ ") T1 WHERE ROWNUM <= " + end + " ) WHERE RN >=" + start;

		return RunSQLReturnTable(sqlstr);
	}


	/**
	 * 通用PostgreSQL/HGDB查询分页返回DataTable
	 *
	 * param sql
	 *            SQL语句，不带排序（Order By）语句
	 * param pageSize
	 *            每页记录数量
	 * param pageIdx
	 *            请求页码
	 * param orderKey
	 *            排序字段（此字段必须包含在返回字段中）
	 * param orderType
	 *            排序方式，ASC/DESC
	 * @return
	 */
	private static DataTable RunSQLReturnTable_201612_PostgreSQL(String sql, int pageSize, int pageIdx, String key, String orderKey,
														 String orderType) {
		if (pageIdx < 1) {
			pageIdx = 1;
		}


		orderType = DataType.IsNullOrEmpty(orderType) ? "ASC" : orderType.toUpperCase();

		String sqlstr = "SELECT * FROM (" + sql + ") T1 WHERE T1." + key + (orderType.equals("ASC") ? " >= " : " <= ")
				+ "(SELECT T2." + key + " FROM (" + sql + ") T2"
				+ (DataType.IsNullOrEmpty(orderKey) ? "" : String.format(" ORDER BY T2.%1$s %2$s", orderKey, orderType))
				+ " LIMIT 1 offset " + ((pageIdx - 1) * pageSize) + ") LIMIT " + pageSize;


		return RunSQLReturnTable(sqlstr);
	}
	/**
	 * 通用MySql查询分页返回DataTable
	 *
	 * param sql
	 *            SQL语句，不带排序（Order By）语句
	 * param pageSize
	 *            每页记录数量
	 * param pageIdx
	 *            请求页码
	 * param key
	 *            记录主键（不能为空，不能有重复，必须包含在返回字段中）
	 * param orderKey
	 *            排序字段（此字段必须包含在返回字段中）
	 * param orderType
	 *            排序方式，ASC/DESC
	 * @return
	 */
	private static DataTable RunSQLReturnTable_201612_MySql(String sql, int pageSize, int pageIdx, String key,
			String orderKey, String orderType) {
		String sqlstr = "";
		orderType = DataType.IsNullOrEmpty(orderType) ? "ASC" : orderType.toUpperCase();

		if (pageIdx < 1) {
			pageIdx = 1;
		}

		sqlstr = "SELECT * FROM (" + sql + ") T1 WHERE T1." + key + (orderType.equals("ASC") ? " >= " : " <= ")
				+ "(SELECT T2." + key + " FROM (" + sql + ") T2"
				+ (DataType.IsNullOrEmpty(orderKey) ? "" : String.format(" ORDER BY T2.%1$s %2$s", orderKey, orderType))
				+ " LIMIT " + ((pageIdx - 1) * pageSize) + ",1) LIMIT " + pageSize;

		return RunSQLReturnTable(sqlstr);
	}
	/**
	 * 是否是view
	 *
	 * param tabelOrViewName
	 * @return
	 */
	public static boolean IsView(String tabelOrViewName)
	{
		return IsView(tabelOrViewName, SystemConfig.getAppCenterDBType());
	}
	/**
	 * 是否是view
	 *
	 * param tabelOrViewName
	 * @return
	 */
	public static boolean IsView(String tabelOrViewName,DBType dbType) {
		String sql = "";
		switch (dbType) {
		case Oracle:
			sql = "SELECT TABTYPE  FROM TAB WHERE UPPER(TNAME)=:v";
			DataTable oradt = DBAccess.RunSQLReturnTable(sql, "v", tabelOrViewName.toUpperCase());
			if (oradt.Rows.size() == 0) {
				throw new RuntimeException("@表不存在[" + tabelOrViewName + "]");
			}
			if (oradt.Rows.get(0).getValue(0).toString().toUpperCase().trim().equals("VIEW")) {
				return true;
			} else {
				return false;
			}
		case DM:
			sql = "SELECT VIEW_NAME  FROM user_views WHERE VIEW_NAME =:v";
			oradt = DBAccess.RunSQLReturnTable(sql, "v", tabelOrViewName.toUpperCase());
			if (oradt.Rows.size() == 0) {
				return false;
			}
			if (oradt.Rows.get(0).getValue(0).toString().toUpperCase().trim().equals(tabelOrViewName.toUpperCase())) {
				return true;
			} else {
				return false;
			}
		case Access:
			sql = "select   Type   from   msysobjects   WHERE   UCASE(name)='" + tabelOrViewName.toUpperCase() + "'";
			DataTable dtw = DBAccess.RunSQLReturnTable(sql);
			if (dtw.Rows.size() == 0) {
				throw new RuntimeException("@表不存在[" + tabelOrViewName + "]");
			}
			if (dtw.Rows.get(0).getValue(0).toString().trim().equals("5")) {
				return true;
			} else {
				return false;
			}
		case MSSQL:
			sql = new StringBuilder("select xtype from sysobjects WHERE name =")
				.append(SystemConfig.getAppCenterDBVarStr())
				.append("v")
				.toString();
			DataTable dt1 = DBAccess.RunSQLReturnTable(sql, "v", tabelOrViewName);
			if (dt1.Rows.size() == 0) {
				throw new RuntimeException("@表不存在[" + tabelOrViewName + "]");
			}

			if (dt1.Rows.get(0).getValue(0).toString().toUpperCase().trim().equals("V")) {
				return true;
			} else {
				return false;
			}
		case Informix:
			sql = "select tabtype from systables where tabname = '" + tabelOrViewName.toLowerCase() + "'";
			DataTable dtaa = DBAccess.RunSQLReturnTable(sql);
			if (dtaa.Rows.size() == 0) {
				throw new RuntimeException("@表不存在[" + tabelOrViewName + "]");
			}

			if (dtaa.Rows.get(0).getValue(0).toString().toUpperCase().trim().equals("V")) {
				return true;
			} else {
				return false;
			}
		case MySQL:
		case KingBaseR6ForMySQL:
		case GBASE8CByMySQL:
		case GBASE8A:
			sql = "SELECT Table_Type FROM information_schema.TABLES WHERE UPPER(table_name)='" + tabelOrViewName.toUpperCase()
					+ "' and table_schema='" + SystemConfig.getAppCenterDBDatabase() + "'";
			DataTable dt2 = DBAccess.RunSQLReturnTable(sql);
			if (dt2.Rows.size() == 0) {
				throw new RuntimeException("@表不存在[" + tabelOrViewName + "]");
			}

			if (dt2.Rows.get(0).getValue(0).toString().toUpperCase().trim().equals("VIEW")) {
				return true;
			} else {
				return false;
			}
		case KingBaseR3:
		case KingBaseR6:
			sql = "SELECT Table_Type FROM information_schema.TABLES WHERE UPPER(table_name)='" + tabelOrViewName.toUpperCase() +"'";
			DataTable dt3 = DBAccess.RunSQLReturnTable(sql);
			if (dt3.Rows.size() == 0) {
				throw new RuntimeException("@表不存在[" + tabelOrViewName + "]KingBase");
			}

			if (dt3.Rows.get(0).getValue(0).toString().toUpperCase().trim().equals("VIEW")) {
				return true;
			} else {
				return false;
			}
		case HGDB:
		case PostgreSQL:
		case GBASE8CByOracle:

				sql="SELECT relkind FROM pg_class WHERE relname='"+tabelOrViewName.toLowerCase()+"'";
			DataTable dt4 = DBAccess.RunSQLReturnTable(sql);
			if (dt4.Rows.size() == 0) {
				throw new RuntimeException("@表不存在[" + tabelOrViewName + "]");
			}

			if (dt4.Rows.get(0).getValue(0).toString().toUpperCase().trim().equals("V")) {
				return true;
			} else {
				return false;
			}
		default:
			throw new RuntimeException("@没有做的判断。");
		}

		/*
		 * DataTable dt = DBAccess.RunSQLReturnTable(sql, "v",
		 * tabelOrViewName.toUpperCase()); if (dt.Rows.size() == 0) { throw new
		 * RuntimeException("@表不存在[" + tabelOrViewName + "]"); }
		 *
		 * if (dt.Rows.get(0).getValue(0).toString().equals("VIEW")) { return
		 * true; } else { return false; } return true;
		 */
	}

	 public static void DropTableColumn(String table, String columnName)
     {
         try
         {
             DBAccess.DropConstraintOfSQL(table, columnName);

             String sql = "ALTER TABLE " + table + " DROP COLUMN " + columnName;
             DBAccess.RunSQL(sql);
         }catch(Exception ex)
         {

         }
     }

	public static DataTable RunProcReturnTable(String sql, Paras paras)
	{
		if (DataType.IsNullOrEmpty(sql))
		{
			throw new RuntimeException("要执行的 sql = null ");
		}

		try
		{
			DataTable dt = null;
			switch (DBAccess.getAppCenterDBType())
			{
				case MSSQL:
					dt = RunProcReturnTable_SQL(sql, paras);
					break;
				case MySQL:
				case KingBaseR6ForMySQL:
				case GBASE8CByMySQL:
				case GBASE8A:
					dt = RunProcReturnTable_MySQL(sql, paras);
					break;
				case Oracle:
				case DM:
				case PostgreSQL:
				case UX:
				case KingBaseR3:
				case KingBaseR6:
				case HGDB:
				case GBASE8CByOracle:
					throw new RuntimeException("err@RunProcReturnTable数据库类型还未处理！");

				default:
					throw new RuntimeException("err@RunProcReturnTable发现未知的数据库连接类型！");
			}
			return dt;
		}
		catch (RuntimeException ex)
		{
			bp.da.Log.DebugWriteError(ex.getMessage());
			throw ex;
		}
	}
	private static DataTable RunProcReturnTable_SQL(String sql, Paras paras)
	{
		ResultSet rs = null;
		Connection conn = null;
		CallableStatement callableStatement = null;
		DataTable oratb = new DataTable("otb");
		try {
			conn = DBAccess.getGetAppCenterDBConn_MSSQL();

			callableStatement = conn.prepareCall(sql);
			if (null != paras && paras.size() > 0) {

				PrepareCallProCommand(callableStatement, paras);
			}
			rs = callableStatement.executeQuery();
			ResultSetMetaData rsmd = rs.getMetaData();
			int size = rsmd.getColumnCount();
			for (int i = 0; i < size; i++) {
				oratb.Columns.Add(rsmd.getColumnName(i + 1), Para.getDAType(rsmd.getColumnType(i + 1)));
			}
			while (rs.next()) {
				DataRow dr = oratb.NewRow();// 產生一列DataRow
				for (int i = 0; i < size; i++) {
					Object val = rs.getObject(i + 1);
					if (dr != null && dr.columns.size() > 0 && dr.columns.get(i).DataType != null) {
						if (dr.columns.get(i).DataType.toString().contains("Integer")
								|| dr.columns.get(i).DataType.toString().contains("Double")) {
							if (val == null) {
								dr.setValue(i, null);
							} else {
								dr.setValue(i, val);
							}

						} else {
							dr.setValue(i, val);
						}
					} else {
						dr.setValue(i, val);
					}
					// dr.setDataType(i, Para.getDAType(val));
					if (Log.isLoggerDebugEnabled()) {
						Log.DefaultLogWriteLineDebug("SQL: " + sql);
						Log.DefaultLogWriteLineDebug("Param: " + (paras==null?"":paras.getDebugInfo()) + ", Result: Rows=" + i);
					}
				}

				oratb.Rows.add(dr);// DataTable加入此DataRow
			}


			return oratb;
		} catch (Exception ex) {

			String msg = "@运行更新在(RunProcReturnTable_SQL)出错。\n  @SQL: " + sql + "\n  @Param: " + paras.getDebugInfo()
					+ "\n  @异常信息: " + StringUtils.replace(ex.getMessage(), "\n", " ");
			Log.DefaultLogWriteLineError(msg);

			throw new RuntimeException(msg, ex);
		} finally {
			try {
				if (rs != null)
					rs.close();
				if (callableStatement != null)
					callableStatement.close();
				if (conn != null)
					conn.close();
			} catch (SQLException ex) {
				ex.printStackTrace();
			}
		}
	}
	private static DataTable RunProcReturnTable_MySQL(String sql, Paras paras)
	{

		ResultSet rs = null;
		Connection conn = null;
		CallableStatement  pstmt = null;

		try {
			conn = DBAccess.getGetAppCenterDBConn_MySQL();
			DataTable oratb = new DataTable("otb");
			String nameLabel = "";
			if (null != paras && paras.size() > 0) {
				pstmt = conn.prepareCall(sql);
				PrepareCallProCommand(pstmt, paras);
			}
			rs = pstmt.executeQuery();
			ResultSetMetaData rsmd = rs.getMetaData();
			int size = rsmd.getColumnCount();
			for (int i = 0; i < size; i++) {
				nameLabel = rsmd.getColumnLabel(i + 1);
				oratb.Columns.Add(nameLabel, Para.getDAType(rsmd.getColumnType(i + 1)));
			}
			while (rs.next()) {
				DataRow dr = oratb.NewRow();// 產生一列DataRow
				for (int i = 0; i < size; i++) {
					Object val = rs.getObject(i + 1);
					// Object val = rs.getObject(i + 1);
					if (dr != null && dr.columns.size() > 0 && dr.columns.get(i).DataType != null) {
						if (dr.columns.get(i).DataType.toString().contains("Integer")
								|| dr.columns.get(i).DataType.toString().contains("Float")) {
							if (val == null) {
								dr.setValue(i, null);
							} else {
								dr.setValue(i, val);
							}

						} else {
							dr.setValue(i, val);
						}
					} else {
						dr.setValue(i, val);
					}
				}
				oratb.Rows.add(dr);// DataTable加入此DataRow
			}
			if (Log.isLoggerDebugEnabled()) {
				Log.DefaultLogWriteLineDebug("SQL: " + sql);
				Log.DefaultLogWriteLineDebug("Param: " + (paras!=null?paras.getDebugInfo():"" )+ ", Result: Rows=" + oratb.Rows.size());
			}
			return oratb;
		} catch (Exception ex) {
			String msg = "@运行查询在(RunSQLReturnTable_200705_MySQL)出错。\n  @SQL: " + sql + "\n  @Param: "
					+ (paras!=null?paras.getDebugInfo():"" ) + "\n  @异常信息: " + StringUtils.replace(ex.getMessage(), "\n", " ");
			Log.DefaultLogWriteLineError(msg);
			throw new RuntimeException(msg, ex);
		} finally {
			try {
				if (rs != null)
					rs.close();
				if (pstmt != null)
					pstmt.close();
				if (conn != null)
					conn.close();
			} catch (SQLException ex) {
				ex.printStackTrace();
			}
		}
	}

	/***
	 * 创建字段
	 * @param tableName
	 * @param columnName
	 * @param attrMyDataType
	 * @param desc
	 * @param defaultVal
	 */
	public static void CreateTableColumn(String tableName, String columnName,int attrMyDataType,String desc,String defaultVal) throws Exception {
		if (DBAccess.IsExitsTableCol(tableName, columnName))
			return;
		try
		{
			switch (SystemConfig.getAppCenterDBType())
			{
				case MSSQL:
					/*不存在此列 , 就增加此列。*/
					switch (attrMyDataType)
					{
						case DataType.AppString:
							DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " NVARCHAR(" + 300 + ") DEFAULT '" + defaultVal + "' NULL ");
							break;
						case DataType.AppDate:
						case DataType.AppDateTime:
							DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " NVARCHAR(20) DEFAULT '" + defaultVal + "' NULL ");
							break;
						case DataType.AppInt:
						case DataType.AppBoolean:
							if(DataType.IsNullOrEmpty(defaultVal)==true)
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " INT DEFAULT NULL NULL ");
							else
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " INT DEFAULT " + Integer.parseInt(defaultVal) + " NULL ");
							break;
						case DataType.AppFloat:
							if(DataType.IsNullOrEmpty(defaultVal)==true)
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " FLOAT (11,2) DEFAULT NULL NULL ");
							else
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " FLOAT (11,2) DEFAULT '" + defaultVal + "' NULL ");
							break;
						case DataType.AppMoney:
							if(DataType.IsNullOrEmpty(defaultVal)==true)
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " DECIMAL (20,4) DEFAULT NULL NULL ");
							else
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " DECIMAL (20,4) DEFAULT '" + defaultVal + "' NULL ");
							break;
						case DataType.AppDouble:
							if(DataType.IsNullOrEmpty(defaultVal)==true)
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " DOUBLE DEFAULT NULL NULL ");
							else
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " DOUBLE DEFAULT '" + defaultVal + "'  NULL ");
							break;
						default:
							throw new Exception("error MyFieldType= " + attrMyDataType + " key=" + columnName);
					}
					break;
				case Oracle:
				case DM:
					/*不存在此列 , 就增加此列。*/
					switch (attrMyDataType)
					{
						case DataType.AppString:
							DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " VARCHAR(" + 300 + ") DEFAULT '" + defaultVal + "' NULL ");
							break;
						case DataType.AppDate:
						case DataType.AppDateTime:
							DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " VARCHAR(20) DEFAULT '" + defaultVal + "' NULL ");
							break;
						case DataType.AppInt:
						case DataType.AppBoolean:
							if(DataType.IsNullOrEmpty(defaultVal)==true)
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " INT DEFAULT NULL NULL ");
							else
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " INT DEFAULT " + Integer.parseInt(defaultVal) + " NULL ");
							break;
						case DataType.AppFloat:
							if(DataType.IsNullOrEmpty(defaultVal)==true)
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " FLOAT (11,2) DEFAULT NULL NULL ");
							else
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " FLOAT (11,2) DEFAULT '" + defaultVal + "' NULL ");
							break;
						case DataType.AppMoney:
							if(DataType.IsNullOrEmpty(defaultVal)==true)
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " DECIMAL (20,4) DEFAULT NULL NULL ");
							else
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " DECIMAL (20,4) DEFAULT '" + defaultVal + "' NULL ");
							break;
						case DataType.AppDouble:
							if(DataType.IsNullOrEmpty(defaultVal)==true)
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " DOUBLE DEFAULT NULL NULL ");
							else
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " DOUBLE DEFAULT '" + defaultVal + "'  NULL ");
							break;
						default:
							throw new Exception("error MyFieldType= " + attrMyDataType + " key=" + columnName);
					}
					break;
				case MySQL:
				case KingBaseR6ForMySQL:
				case GBASE8CByMySQL:
				case GBASE8A:
					/*不存在此列 , 就增加此列。*/
					switch (attrMyDataType)
					{
						case DataType.AppString:
							DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " NVARCHAR(" + 300 + ") DEFAULT '" + defaultVal + "' NULL ");
							break;
						case DataType.AppDate:
						case DataType.AppDateTime:
							DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " NVARCHAR(20) DEFAULT '" + defaultVal + "' NULL ");
							break;
						case DataType.AppInt:
						case DataType.AppBoolean:
							if(DataType.IsNullOrEmpty(defaultVal)==true)
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " INT DEFAULT NULL NULL ");
							else
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " INT DEFAULT " + Integer.parseInt(defaultVal) + " NULL ");
							break;
						case DataType.AppFloat:
							if(DataType.IsNullOrEmpty(defaultVal)==true)
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " FLOAT (11,2) DEFAULT NULL NULL ");
							else
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " FLOAT (11,2) DEFAULT '" + defaultVal + "' NULL ");
							break;
						case DataType.AppMoney:
							if(DataType.IsNullOrEmpty(defaultVal)==true)
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " DECIMAL (20,4) DEFAULT NULL NULL ");
							else
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " DECIMAL (20,4) DEFAULT '" + defaultVal + "' NULL ");
							break;
						case DataType.AppDouble:
							if(DataType.IsNullOrEmpty(defaultVal)==true)
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " DOUBLE DEFAULT NULL NULL ");
							else
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " DOUBLE DEFAULT '" + defaultVal + "'  NULL ");
							break;
						default:
							throw new Exception("error MyFieldType= " + attrMyDataType + " key=" + columnName);
					}
					break;
				case Informix:
					/*不存在此列 , 就增加此列。*/
					switch (attrMyDataType)
					{
						case DataType.AppString:
							DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " varchar(" + 300 + ") DEFAULT '" + defaultVal + "' NULL ");
							break;
						case DataType.AppDate:
						case DataType.AppDateTime:
							DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " varchar(20) DEFAULT '" + defaultVal + "' NULL ");
							break;
						case DataType.AppInt:
						case DataType.AppBoolean:
							if(DataType.IsNullOrEmpty(defaultVal)==true)
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " INT8 DEFAULT NULL NULL ");
							else
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " INT8 DEFAULT " + Integer.parseInt(defaultVal) + " NULL ");
							break;
						case DataType.AppFloat:
							if(DataType.IsNullOrEmpty(defaultVal)==true)
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " FLOAT (11,2) DEFAULT NULL NULL ");
							else
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " FLOAT (11,2) DEFAULT '" + defaultVal + "' NULL ");
							break;
						case DataType.AppMoney:
							if(DataType.IsNullOrEmpty(defaultVal)==true)
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " DECIMAL (20,4) DEFAULT NULL NULL ");
							else
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " DECIMAL (20,4) DEFAULT '" + defaultVal + "' NULL ");
							break;
						case DataType.AppDouble:
							if(DataType.IsNullOrEmpty(defaultVal)==true)
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " DOUBLE DEFAULT NULL NULL ");
							else
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " DOUBLE DEFAULT '" + defaultVal + "'  NULL ");
							break;
						default:
							throw new Exception("error MyFieldType= " + attrMyDataType + " key=" + columnName);
					}
					break;
				case PostgreSQL:
				case HGDB:
				case GBASE8CByOracle:
					/*不存在此列 , 就增加此列。*/
					switch (attrMyDataType)
					{
						case DataType.AppString:
							DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " VARCHAR(" + 300 + ") DEFAULT '" + defaultVal + "' NULL ");
							break;
						case DataType.AppDate:
						case DataType.AppDateTime:
							DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " VARCHAR(20) DEFAULT '" + defaultVal + "' NULL ");
							break;
						case DataType.AppInt:
						case DataType.AppBoolean:
							if(DataType.IsNullOrEmpty(defaultVal)==true)
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " INT DEFAULT NULL NULL ");
							else
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " INT DEFAULT " + Integer.parseInt(defaultVal) + " NULL ");
							break;
						case DataType.AppFloat:
							if(DataType.IsNullOrEmpty(defaultVal)==true)
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " FLOAT (11,2) DEFAULT NULL NULL ");
							else
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " FLOAT (11,2) DEFAULT '" + defaultVal + "' NULL ");
							break;
						case DataType.AppMoney:
							if(DataType.IsNullOrEmpty(defaultVal)==true)
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " DECIMAL (20,4) DEFAULT NULL NULL ");
							else
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " DECIMAL (20,4) DEFAULT '" + defaultVal + "' NULL ");
							break;
						case DataType.AppDouble:
							if(DataType.IsNullOrEmpty(defaultVal)==true)
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " DOUBLE DEFAULT NULL NULL ");
							else
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " DOUBLE DEFAULT '" + defaultVal + "'  NULL ");
							break;
						default:
							throw new Exception("error MyFieldType= " + attrMyDataType + " key=" + columnName);
					}
					break;
				case KingBaseR3:
				case KingBaseR6:
					/*不存在此列 , 就增加此列。*/
					switch (attrMyDataType)
					{
						case DataType.AppString:
							DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " VARCHAR(" + 300 + ") DEFAULT '" + defaultVal + "' NULL ");
							break;
						case DataType.AppDate:
						case DataType.AppDateTime:
							DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " VARCHAR(20) DEFAULT '" + defaultVal + "' NULL ");
							break;
						case DataType.AppInt:
						case DataType.AppBoolean:
							if(DataType.IsNullOrEmpty(defaultVal)==true)
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " INT DEFAULT NULL NULL ");
							else
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " INT DEFAULT " + Integer.parseInt(defaultVal) + " NULL ");
							break;
						case DataType.AppFloat:
							if(DataType.IsNullOrEmpty(defaultVal)==true)
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " FLOAT (11,2) DEFAULT NULL NULL ");
							else
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " FLOAT (11,2) DEFAULT '" + defaultVal + "' NULL ");
							break;
						case DataType.AppMoney:
							if(DataType.IsNullOrEmpty(defaultVal)==true)
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " DECIMAL (20,4) DEFAULT NULL NULL ");
							else
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " DECIMAL (20,4) DEFAULT '" + defaultVal + "' NULL ");
							break;
						case DataType.AppDouble:
							if(DataType.IsNullOrEmpty(defaultVal)==true)
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " DOUBLE DEFAULT NULL NULL ");
							else
								DBAccess.RunSQL("ALTER TABLE " + tableName + " ADD " + columnName + " DOUBLE DEFAULT '" + defaultVal + "'  NULL ");
							break;
						default:
							throw new Exception("error MyFieldType= " + attrMyDataType + " key=" + columnName);
					}
					break;
				default:
					throw new RuntimeException("@没有涉及到的数据库类型");
			}


		}
		catch (Exception ex)
		{
			if (DBAccess.IsExitsTableCol(tableName, columnName) == true)
				return; //@处理并发的问题.
			throw ex;
		}
	}
	/**
	 * 修改表的名字
	 * @param oldTable 旧表名称
	 * @param newTableName 新表名称
	 */
	public static void renameTable(String oldTable, String newTableName) throws Exception {
		if (oldTable.equals(newTableName)) {
			return;
		}

		if (!DBAccess.IsExitsObject(oldTable)) {
			return;
		}

		if (DBAccess.IsExitsObject(newTableName)) {
			return;
		}

		String sql = "";
		DBType dbType = SystemConfig.getAppCenterDBType();

		switch (dbType) {
			case Oracle:
			case KingBaseR3:
			case KingBaseR6:
			case KingBaseR8:
			case PostgreSQL:
			case HGDB:
			case GBASE8CByOracle:
				sql = "ALTER TABLE " + oldTable + " RENAME TO " + newTableName;
				break;
			case MSSQL:
				sql = "EXEC sp_rename '" + oldTable + "','" + newTableName + "','OBJECT'";
				break;
			case MySQL:
			case KingBaseR6ForMySQL:
			case DM:
				sql = "RENAME TABLE " + oldTable + " TO " + newTableName;
				break;
			default:
				throw new Exception("err@RenameTable不支持的数据库类型." + dbType);
		}

		DBAccess.RunSQL(sql);
	}
	public static void RenameTableField(String table, String oldfield, String newfield) throws Exception {
		if (oldfield.equals(newfield) == true)
		{
			return;
		}
		if (DBAccess.IsExitsTableCol(table, oldfield) == false)
		{
			return;
		}
		if (DBAccess.IsExitsTableCol(table, newfield) == true)
		{
			return;
		}
		String sql = "";
		DataTable dt = null;
		switch (SystemConfig.getAppCenterDBType())
		{
			case Oracle:
			case KingBaseR3:
			case KingBaseR6:
			case PostgreSQL:
			case HGDB:
			case GBASE8CByOracle:
				sql = "alter table " + table + " rename column " + oldfield + " to " + newfield;
				break;
			case MSSQL:
				sql = "exec sp_rename '" + table + ".[" + oldfield + "]','" + newfield + "','column'";
				break;

			case MySQL:
			case KingBaseR6ForMySQL:
			case DM:
			case GBASE8CByMySQL:
			case GBASE8A:
				sql = "select COLUMN_TYPE, COLUMN_DEFAULT  FROM information_schema.columns WHERE TABLE_SCHEMA='" + SystemConfig.getAppCenterDBDatabase() + "' AND table_name='" + table + "' AND  column_Name='" + oldfield + "'";
				dt = DBAccess.RunSQLReturnTable(sql);
				sql = "ALTER TABLE " + table + " CHANGE " + oldfield + " " + newfield + " " + dt.Rows.get(0).getValue(0);
				break;
			default:
				throw new RuntimeException("err@DropTablePK不支持的数据库类型." + SystemConfig.getAppCenterDBType());
		}
		DBAccess.RunSQL(sql);
	}

	private static void setPrimaryKeyParameter(PreparedStatement pstmt, Connection conn, String tableName, String pkColumn, String pkVal) throws SQLException {
		ColumnTypeInfo typeInfo = resolveColumnType(conn, tableName, pkColumn);
		if (typeInfo == null) {
			pstmt.setString(2, pkVal);
			return;
		}

		try {
			switch (typeInfo.jdbcType) {
				case Types.TINYINT:
				case Types.SMALLINT:
				case Types.INTEGER:
					pstmt.setInt(2, Integer.parseInt(pkVal));
					return;
				case Types.BIGINT:
					pstmt.setLong(2, Long.parseLong(pkVal));
					return;
				case Types.DECIMAL:
				case Types.NUMERIC:
					pstmt.setBigDecimal(2, new BigDecimal(pkVal));
					return;
				case Types.FLOAT:
				case Types.REAL:
				case Types.DOUBLE:
					pstmt.setDouble(2, Double.parseDouble(pkVal));
					return;
				default:
					break;
			}
		} catch (NumberFormatException ex) {
			throw new SQLException("Failed to convert primary key value '" + pkVal + "' for column " + pkColumn + "", ex);
		}

		pstmt.setString(2, pkVal);
	}

	private static ColumnTypeInfo resolveColumnType(Connection conn, String tableName, String columnName) throws SQLException {
		DatabaseMetaData metaData = conn.getMetaData();

		IdentifierParts identifierParts = parseIdentifier(tableName);
		List<String> tableCandidates = buildIdentifierCandidates(identifierParts.objectName);
		List<String> columnCandidates = buildIdentifierCandidates(columnName);

		LinkedHashSet<String> schemaCandidates = new LinkedHashSet<>();
		if (!DataType.IsNullOrEmpty(identifierParts.schemaName)) {
			schemaCandidates.addAll(buildIdentifierCandidates(identifierParts.schemaName));
		}

		try {
			String schema = conn.getSchema();
			if (!DataType.IsNullOrEmpty(schema)) {
				schemaCandidates.addAll(buildIdentifierCandidates(schema));
			}
		} catch (AbstractMethodError | SQLFeatureNotSupportedException ignored) {
		}

		String metaUser = metaData.getUserName();
		if (!DataType.IsNullOrEmpty(metaUser)) {
			schemaCandidates.addAll(buildIdentifierCandidates(metaUser));
		}
		schemaCandidates.add(null);

		LinkedHashSet<String> catalogCandidates = new LinkedHashSet<>();
		try {
			String catalog = conn.getCatalog();
			if (!DataType.IsNullOrEmpty(catalog)) {
				catalogCandidates.addAll(buildIdentifierCandidates(catalog));
			}
		} catch (SQLFeatureNotSupportedException ignored) {
		}
		String cfgCatalog = SystemConfig.getAppCenterDBDatabase();
		if (!DataType.IsNullOrEmpty(cfgCatalog)) {
			catalogCandidates.addAll(buildIdentifierCandidates(cfgCatalog));
		}
		catalogCandidates.add(null);

		for (String catalog : catalogCandidates) {
			for (String schema : schemaCandidates) {
				for (String table : tableCandidates) {
					for (String column : columnCandidates) {
						try (ResultSet rs = metaData.getColumns(catalog, schema, table, column)) {
							if (rs.next()) {
								int jdbcType = rs.getInt("DATA_TYPE");
								return new ColumnTypeInfo(jdbcType);
							}
						}
					}
				}
			}
		}

		return null;
	}

	private static List<String> buildIdentifierCandidates(String identifier) {
		LinkedHashSet<String> values = new LinkedHashSet<>();
		if (!DataType.IsNullOrEmpty(identifier)) {
			String normalized = normalizeIdentifier(identifier);
			values.add(normalized);
			values.add(normalized.toUpperCase());
			values.add(normalized.toLowerCase());
		}
		return new ArrayList<>(values);
	}

	private static IdentifierParts parseIdentifier(String identifier) {
		if (DataType.IsNullOrEmpty(identifier) || !identifier.contains(".")) {
			return new IdentifierParts(null, normalizeIdentifier(identifier));
		}

		String[] segments = identifier.split("\\.");
		if (segments.length != 2) {
			return new IdentifierParts(null, normalizeIdentifier(identifier));
		}

		return new IdentifierParts(normalizeIdentifier(segments[0]), normalizeIdentifier(segments[1]));
	}

	private static String normalizeIdentifier(String identifier) {
		if (identifier == null) {
			return null;
		}
		String value = identifier.trim();
		if ((value.startsWith("\"") && value.endsWith("\"")) || (value.startsWith("'") && value.endsWith("'"))
				|| (value.startsWith("[") && value.endsWith("]")) || (value.startsWith("`") && value.endsWith("`"))) {
			value = value.substring(1, value.length() - 1);
		}
		return value;
	}

	private static final class IdentifierParts {
		private final String schemaName;
		private final String objectName;

		private IdentifierParts(String schemaName, String objectName) {
			this.schemaName = schemaName;
			this.objectName = objectName;
		}
	}

	private static final class ColumnTypeInfo {
		private final int jdbcType;

		private ColumnTypeInfo(int jdbcType) {
			this.jdbcType = jdbcType;
		}
	}




	/**
	 * 通用SQL查询分页返回DataTable
	 * pageSize(每页记录数量)  pageIdx(请求页码  从1开始)  放到request中
	 *  1.request中检测到有这2个值 用分页，如果没有这2个值 不用分页，自动判断
	 * @return
	 *   DataTable 中增加存储分页相关数据
	 */
	public static DataTable RunSQLReturnTableByPageOwn(Paras paras) {
		return RunSQLReturnTableByPageOwn(paras.SQL, paras);
	}
	/**
	 * 通用SQL查询分页返回DataTable
	 * pageSize(每页记录数量)  pageIdx(请求页码  从1开始)  放到request中
	 *  1.request中检测到有这2个值 用分页，如果没有这2个值 不用分页，自动判断
	 * @return
	 *   DataTable 中增加存储分页相关数据
	 */
	public static DataTable RunSQLReturnTableByPageOwn(String  sql) {
		return RunSQLReturnTableByPageOwn(sql, null);
	}
	/**
	 * 通用SQL查询分页返回DataTable
	 *  pageSize(每页记录数量)  pageIdx(请求页码 从1开始)  放到request中
	 *  1.request中检测到有这2个值 用分页，如果没有这2个值 不用分页，自动判断
	 * @return
	 *   DataTable 中增加存储分页相关数据
	 */
	public static DataTable RunSQLReturnTableByPageOwn(String sql, Paras paras) {
		DataTable oratb = new DataTable("otb");
		//第几页
		String pageIndexStr = ContextHolderUtils.getRequest().getParameter("pageIndex") == null ? "" : ContextHolderUtils.getRequest().getParameter("pageIndex").toString();
		//每页显示的记录数
		String pageSizeStr = ContextHolderUtils.getRequest().getParameter("pageSize") == null ? "" : ContextHolderUtils.getRequest().getParameter("pageSize").toString();
		try {
			if (DataType.IsNullOrEmpty(pageIndexStr) || DataType.IsNullOrEmpty(pageSizeStr)) {
				return DBAccess.RunSQLReturnTable(sql, paras);
			}
			int pageIndex = Integer.parseInt(pageIndexStr);
			int pageSize = Integer.parseInt(pageSizeStr);
			if (pageIndex==0 || pageSize==0) {
				return DBAccess.RunSQLReturnTable(sql, paras);
			}
			if (pageIndex < 1) pageIndex = 1;
			if (pageSize < 1) pageSize = 10; // 默认每页10条
			String countSql = "SELECT COUNT(*) FROM (" + sql + ") as total_count";
			String updateSql = sql;
			switch (DBAccess.getAppCenterDBType()) {
				case MSSQL:
					// MSSQL分页（兼容旧版本）
					if (pageSize > 0) {
						int offset = (pageIndex - 1) * pageSize;
						int endRow = pageIndex * pageSize;

						// 使用ROW_NUMBER()方法
						updateSql = "SELECT * FROM (" +
								"    SELECT *, ROW_NUMBER() OVER (ORDER BY (SELECT 1)) as RowNum " +
								"    FROM (" + updateSql + ") as InnerQuery" +
								") as PagedQuery " +
								"WHERE RowNum > " + offset + " AND RowNum <= " + endRow;
					}
					break;
				case Oracle:
				case DM:   //达梦兼容 oracel的情况，如果兼容mysql的话，放到case mysql那里
				case KingBaseR3:
				case KingBaseR6:
				case GBASE8CByOracle:
					// Oracle分页 - 使用ROW_NUMBER()
					if (pageSize > 0) {
						int startRow = (pageIndex - 1) * pageSize + 1;
						int endRow = pageIndex * pageSize;

						// 提取ORDER BY子句（如果有）
						String orderByClause = "";
						String upperSql = updateSql.toUpperCase();
						int orderByIndex = upperSql.lastIndexOf("ORDER BY");

						if (orderByIndex > 0) {
							orderByClause = updateSql.substring(orderByIndex);
							updateSql = updateSql.substring(0, orderByIndex);
						} else {
							// 如果没有ORDER BY，可以按ROWNUM排序或添加默认排序
							orderByClause = "ORDER BY ROWNUM";
						}

						updateSql = "SELECT * FROM (" +
								"    SELECT t.*, ROW_NUMBER() OVER (" + orderByClause + ") as rn" +
								"    FROM (" + updateSql + ") t" +
								") WHERE rn BETWEEN " + startRow + " AND " + endRow;
					}
					break;
				case MySQL:
				case KingBaseR6ForMySQL:
				case GBASE8CByMySQL:
				case GBASE8A:
					// 添加LIMIT分页
					if (pageSize > 0) {
						int offset = (pageIndex - 1) * pageSize;
						updateSql += " LIMIT " + offset + ", " + pageSize;
					}
					break;
				case PostgreSQL:
				case HGDB:
					if (pageSize > 0) {
						int offset = (pageIndex - 1) * pageSize;
						// 瀚高/PostgreSQL: LIMIT pageSize OFFSET offset
						updateSql += " LIMIT " + pageSize + " OFFSET " + offset;
					}
					break;
				default:
					throw new RuntimeException("@未涉及的数据库类型！");
			}
			oratb=DBAccess.RunSQLReturnTable(updateSql, paras);
			int totalCount = DBAccess.RunSQLReturnValInt(countSql, paras);
			oratb.setTotalCount(totalCount);
			oratb.setPageIndex(pageIndex);
			oratb.setPageSize(pageSize);
			oratb.setTotalPages(totalCount % pageSize == 0 ? totalCount / pageSize : totalCount / pageSize + 1);
		} catch (Exception e) {
			Log.DebugWriteError("RunSQLReturnTableByPage Err:" + e.getMessage());
			Log.DebugWriteError("pageIndex:" + pageIndexStr);
			Log.DebugWriteError("pageSize:" + pageSizeStr);
			return DBAccess.RunSQLReturnTable(sql, paras);
		}
		return oratb;
	}
}
