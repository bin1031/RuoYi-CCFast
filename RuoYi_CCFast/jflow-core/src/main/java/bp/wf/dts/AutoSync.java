package bp.wf.dts;

import bp.da.*;
import bp.en.*;
import bp.sys.*;
import bp.web.WebUser;

import java.time.DayOfWeek;
import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.time.format.DateTimeFormatter;
import java.time.format.DateTimeParseException;

public class AutoSync extends Method
{
    /**
     不带有参数的方法

     */
    public AutoSync()
    {
        this.Title = "自动同步数据";
        this.Help = "在数据源数据同步中配置数据同步,按照时间规则自动同步....";
        this.GroupName = "数据同步自动执行定时任务";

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

    // HH:mm、H:mm、HH:mm:ss、H:mm:ss、MM-dd HH:mm、M-d H:m、MM-dd HH:mm:ss、M-d H:m:s、
    // yyyy-MM-dd HH:mm、yyyy-M-d H:m、yyyy-MM-dd HH:mm:ss、yyyy-M-d H:m:s
    private LocalDateTime parseFlexibleDateTime(String timeStr) {
        String s = timeStr.trim();

        // 1) 带年份
        String[] yearPatterns = new String[]{
                "yyyy-MM-dd HH:mm:ss",
                "yyyy-M-d H:m:s",
                "yyyy-MM-dd HH:mm",
                "yyyy-M-d H:m"
        };
        for (String p : yearPatterns) {
            try {
                DateTimeFormatter f = DateTimeFormatter.ofPattern(p);
                return LocalDateTime.parse(s, f);
            } catch (DateTimeParseException ignored) { }
        }

        // 2) 月-日 + 时间（补全年份）
        String[] mdPatterns = new String[]{
                "MM-dd HH:mm:ss",
                "M-d H:m:s",
                "MM-dd HH:mm",
                "M-d H:m"
        };
        for (String p : mdPatterns) {
            try {
                String withYear = LocalDate.now().getYear() + "-" + s;
                DateTimeFormatter f = DateTimeFormatter.ofPattern("yyyy-" + p);
                return LocalDateTime.parse(withYear, f);
            } catch (DateTimeParseException ignored) { }
        }

        // 3) 仅时间（补齐今天日期）
        String[] timePatterns = new String[]{
                "HH:mm:ss",
                "H:m:s",
                "HH:mm",
                "H:m"
        };
        for (String p : timePatterns) {
            try {
                DateTimeFormatter f = DateTimeFormatter.ofPattern(p);
                LocalTime t = LocalTime.parse(s, f);
                return LocalDateTime.of(LocalDate.now(), t);
            } catch (DateTimeParseException ignored) { }
        }

        throw new DateTimeParseException("无法解析时间格式: " + timeStr, timeStr, 0);
    }
    /**
     执行

     @return 返回执行结果
     */
    @Override
    public Object Do() throws Exception {
        Syncs syncs = new Syncs();
        syncs.RetrieveAll();

        String msg = "开始执行自动数据同步 :" + DataType.getCurrentDateTimess();

        LocalDateTime dt = LocalDateTime.now();

        ///#region 自动数据同步
        for (Sync sync : syncs.ToJavaList())
        {
            if (sync.getTaskRuleModel()== 0)
            {
                continue;
            }
            if (DataType.IsNullOrEmpty(sync.getTaskRule()))
            {
                continue;
            }

            msg += "<br>扫描：" + sync.getName();

            ///#region 是否达到启动的时间点？

            String currTime = DataType.getCurrentDateTime(); //2022-09-01 09:10
            String[] strs = sync.getTaskRule().split("[@]", -1);
            boolean isHave = false; //是否可以执行.
            for (String s : strs)
            {
                if (DataType.IsNullOrEmpty(s) == true)
                {
                    continue;
                }
                // 去除首尾空格
                Object tempVar = s.trim();
                String str = (String)((tempVar instanceof String) ? tempVar : null);

                //如果有周.
                if (str.contains("Week.") == true)
                {
                    if (str.contains("Week.1") == true && dt.getDayOfWeek() != DayOfWeek.MONDAY)
                    {
                        continue;
                    }
                    if (str.contains("Week.2") == true && dt.getDayOfWeek() != DayOfWeek.TUESDAY)
                    {
                        continue;
                    }
                    if (str.contains("Week.3") == true && dt.getDayOfWeek() != DayOfWeek.WEDNESDAY)
                    {
                        continue;
                    }
                    if (str.contains("Week.4") == true && dt.getDayOfWeek() != DayOfWeek.THURSDAY)
                    {
                        continue;
                    }
                    if (str.contains("Week.5") == true && dt.getDayOfWeek() != DayOfWeek.FRIDAY)
                    {
                        continue;
                    }
                    if (str.contains("Week.6") == true && dt.getDayOfWeek() != DayOfWeek.SATURDAY)
                    {
                        continue;
                    }
                    if (str.contains("Week.7") == true && dt.getDayOfWeek() != DayOfWeek.SUNDAY)
                    {
                        continue;
                    }

                    str = str.replace("Week.1", "");
                    str = str.replace("Week.2", "");
                    str = str.replace("Week.3", "");
                    str = str.replace("Week.4", "");
                    str = str.replace("Week.5", "");
                    str = str.replace("Week.6", "");
                    str = str.replace("Week.7", "");
                    str = str.trim();
                }


                //是否每月的最后一天？
                if (str.contains("LastDayOfMonth") == true)
                {
                    //获得当前月份有多少天.
                    int days = LocalDate.now().lengthOfMonth();
                    if (dt.getDayOfMonth() != days)
                    {
                        continue;
                    }
                    str = str.replace("LastDayOfMonth", "").trim();
                }

                //如果同步的数据过多，会延迟判断时间点，要补偿自动发起
                if (!str.contains(":"))
                {
                    continue;
                }
                int i = str.length();
                String currTime01 = currTime.substring(currTime.length() - i);

                // 使用灵活解析，统一支持多种格式
                LocalDateTime dt1;
                LocalDateTime dt2;
                try {
                    dt1 = parseFlexibleDateTime(str);
                    dt2 = parseFlexibleDateTime(currTime01);
                } catch (Exception parseEx) {
                    Log.DebugWriteError("解析时间点失败: " + str + ", 错误: " + parseEx.getMessage());
                    continue;
                }

                if (dt1.compareTo(dt2) > 0)
                {
                    continue;
                }

                //记录执行过的时间点，如果有该时间点，就不要在执行了。
                // 这里的时间点是有问题的，之前是根据当前时刻计算，其实是不对的。
                // 应该根据设定的时间保存时刻。
                String pkval = "";
                //是按照一天的时间点计算的.
                if (s.contains("LastDayOfMonth")) // 月度任务
                {
                    pkval = "AutoSync_" + sync.getNo() + "_" + dt1.format(DateTimeFormatter.ofPattern("yyyyMM")) + str;
                }
                else if (s.contains("Week.")) //按周计算.
                {
                    pkval = "AutoSync_" + sync.getNo() + "_" + dt1.format(DateTimeFormatter.ofPattern("yyyyMMdd")) + dt.getDayOfWeek() + str;
                }
                else if (str.contains(":"))
                {
                    pkval = "AutoSync_" + sync.getNo() + "_" + dt1.format(DateTimeFormatter.ofPattern("yyyyMMdd")) + str;
                }
                else
                {
                    Log.DebugWriteError("不合法的发起规则: " + s);
                }


                bp.sys.GloVar gv = new bp.sys.GloVar();
                gv.setNo(pkval);

                if (gv.RetrieveFromDBSources() == 0)
                {
                    gv.setName(sync.getName() + "数据同步.");
                    gv.setGroupKey("AutoSync");
                    gv.Insert();
                    Log.DebugWriteInfo("任务发起：" + gv.getName() + ", No: " + gv.getNo());
                    isHave = true; //可以执行.
                    break;
                }
            }
            if (isHave == false)
            {
                continue;
            }
            SyncData(sync);
            ///#endregion 是否达到启动的时间点？
        }
        if ( !WebUser.getNo().equals("admin"))
        {
            bp.port.Emp empadmin = new bp.port.Emp("admin");
            WebUser.SignInOfGener(empadmin);
        }
        ///#endregion 发送消息

        return msg;
    }

    public final String SyncData(Sync sync) throws Exception {
        String msg = "";
        //执行数据同步
        SFSearch sfSearch = new SFSearch();
        sfSearch.setNo(sync.getSFSearchNo());
        if (sfSearch.RetrieveFromDBSources() == 0)
        {
            return "err@数据源中的查询[" + sfSearch.getNo() + "-" + sfSearch.getName() + "]已不存在,请联系管理员检查数据同步是否重新配置";
        }
        DataTable dt = sfSearch.GenerHisDataTable();
        if (dt.Rows.size() == 0)
        {
            return "info@没有检测到需要同步的数据";
        }
        SFDBSrc sfDBSrc = new SFDBSrc(sync.getDBSrcNo());
        SyncType syncType = sync.getSyncType();
        SyncModel syncModel = sync.getSyncModel();
        Entities ens = null;
        if (syncModel == SyncModel.ToBackendEntity || syncModel == SyncModel.ToFrontendEntity)
        {
            ens = ClassFactory.GetEns(sync.getEnName());
            if (ens == null)
            {
                throw new RuntimeException("err@没有获取到实体[" + sync.getEnName() + "]");
            }
        }

        //获取表的字段
        String tableFields = "";
        if(syncModel == SyncModel.ToDBTable)
        {
            String json = sfDBSrc.GetTableFieldsJson(sync.getEnName());
            DataTable dtt = bp.tools.Json.ToDataTable(json);
            if (dtt.Rows.size() == 0)
            {
                throw new RuntimeException("err@同步到的表[" + sync.getEnName() + "]不存在字段,请先创建字段再同步");
            }
            for(DataRow drr : dtt.Rows)
            {
                tableFields += drr.getValue("No").toString().split(java.util.regex.Pattern.quote("="), -1)[0] + ",";
            }

        }
        String pkName = sync.GetValStringByKey(SyncAttr.PKName); //主键
        //清空模式
        if (syncType == SyncType.Clear)
        {
            switch(syncModel)
            {
                case ToDBTable: //同步到表
                    sfDBSrc.RunSQL("DELETE From " + sync.getEnName());
                    break;
                case ToBackendEntity: //同步到后台中的类
                case ToFrontendEntity: //同步到前端中的类
                    if(ens!=null)
                    {
                        ens.Delete();
                    }
                    break;
                default:
                    throw new RuntimeException("err@同步模式" + sync.getSyncModel() + "还没有解析");

            }
            //开始执行数据同步
            for (DataRow dr : dt.Rows)
            {
                switch (syncModel)
                {
                    case ToDBTable: //同步到表
                        StringBuilder sql = new StringBuilder();
                        sql.append("INSERT INTO ").append(sync.getEnName());

                        // 构建列名和值的列表
                        StringBuilder columns = new StringBuilder();
                        StringBuilder values = new StringBuilder();
                        boolean isFirst = true;

                        for (DataColumn column : dt.Columns)
                        {
                            //判断tableFields中是否存在column.ColumnName,存在就插入
                            if (tableFields.contains(column.ColumnName + ","))
                            {
                                if (!isFirst)
                                {
                                    columns.append(",");
                                    values.append(",");
                                }
                                columns.append(column.ColumnName);

                                // 处理值，需要转义单引号并处理NULL值
                                Object colValue = dr.getValue(column.ColumnName);
                                if (colValue == null)
                                {
                                    values.append("");
                                }
                                else
                                {
                                    String strValue = colValue.toString();
                                    // 转义单引号
                                    strValue = strValue.replace("'", "''");
                                    // 根据数据类型决定是否加引号
                                    if (column.DataType == String.class || column.DataType == java.util.Date.class)
                                    {
                                        values.append("'").append(strValue).append("'");
                                    }
                                    else
                                    {
                                        values.append(strValue);
                                    }
                                }
                                isFirst = false;
                            }
                        }

                        if (columns.length() > 0)
                        {
                            sql.append(" (").append(columns).append(") VALUES (").append(values).append(")");
                            sfDBSrc.RunSQL(sql.toString());
                        }
                        break;
                    case ToBackendEntity: //同步到后台中的类
                    case ToFrontendEntity: //同步到前端中的类
                        Entity en = ens.getNewEntity();
                        for(DataColumn column : dt.Columns)
                        {
                            en.SetValByKey(column.ColumnName, dr.getValue(column.ColumnName));
                        }
                        //获取主键值是否存在
                        if (pkName.equals("OID"))
                        {
                            if (en.getPKVal().toString().equals("0") == false)
                            {
                                ((EntityOID)en).InsertAsOID(Long.parseLong(en.getPKVal().toString()));
                            }
                            else
                            {
                                en.Insert();
                            }
                            break;
                        }
                        break;
                    default:
                        throw new RuntimeException("err@同步模式" + sync.getSyncModel() + "还没有解析");

                }
            }
            return "数据同步成功";
        }
        //开始执行数据同步

        for (DataRow dr : dt.Rows)
        {
            switch (syncModel)
            {
                case ToDBTable: //同步到表
                    // 获取主键字段名
                    if (DataType.IsNullOrEmpty(pkName))
                    {
                        pkName = "No"; // 默认主键为No
                    }

                    // 判断是否已经插入，插入过就Update，没有插入就Insert
                    Object pkValue = null;
                    if (dt.Columns.contains(pkName))
                    {
                        pkValue = dr.getValue(pkName);
                    }

                    boolean recordExists = false;
                    if (pkValue != null )
                    {
                        // 查询记录是否存在
                        String checkSql = "SELECT COUNT(*) FROM " + sync.getEnName() + " WHERE " + pkName + " = ";
                        if (pkValue instanceof String || pkValue instanceof java.util.Date)
                        {
                            checkSql += "'" + pkValue.toString().replace("'", "''") + "'";
                        }
                        else
                        {
                            checkSql += pkValue.toString();
                        }

                        int count = Integer.parseInt(sfDBSrc.RunSQLReturnString(checkSql));
                        recordExists = (count > 0);
                    }

                    if (recordExists)
                    {
                        // 构建UPDATE语句
                        StringBuilder updateSql = new StringBuilder();
                        updateSql.append("UPDATE ").append(sync.getEnName()).append(" SET ");
                        boolean isFirst = true;

                        for (DataColumn column : dt.Columns)
                        {
                            //判断tableFields中是否存在column.ColumnName,存在就更新
                            if (tableFields.contains(column.ColumnName + ",") && !pkName.equals(column.ColumnName))
                            {
                                if (!isFirst)
                                {
                                    updateSql.append(",");
                                }

                                updateSql.append(column.ColumnName).append(" = ");

                                // 处理值
                                Object colValue = dr.getValue(column.ColumnName);
                                if (colValue == null)
                                {
                                    updateSql.append("");
                                }
                                else
                                {
                                    String strValue = colValue.toString();
                                    strValue = strValue.replace("'", "''");
                                    if (column.DataType == String.class || column.DataType == java.util.Date.class)
                                    {
                                        updateSql.append("'").append(strValue).append("'");
                                    }
                                    else
                                    {
                                        updateSql.append(strValue);
                                    }
                                }
                                isFirst = false;
                            }
                        }

                        // 添加WHERE条件
                        updateSql.append(" WHERE ").append(pkName).append(" = ");
                        if (pkValue instanceof String || pkValue instanceof java.util.Date)
                        {
                            updateSql.append("'").append(pkValue.toString().replace("'", "''")).append("'");
                        }
                        else
                        {
                            updateSql.append(pkValue.toString());
                        }

                        sfDBSrc.RunSQL(updateSql.toString());
                    }
                    else
                    {
                        // 构建INSERT语句
                        StringBuilder insertSql = new StringBuilder();
                        insertSql.append("INSERT INTO ").append(sync.getEnName());

                        // 构建列名和值的列表
                        StringBuilder columns = new StringBuilder();
                        StringBuilder values = new StringBuilder();
                        boolean isFirst = true;

                        for (DataColumn column : dt.Columns)
                        {
                            //判断tableFields中是否存在column.ColumnName,存在就插入
                            if (tableFields.contains(column.ColumnName + ","))
                            {
                                if (!isFirst)
                                {
                                    columns.append(",");
                                    values.append(",");
                                }
                                columns.append(column.ColumnName);

                                // 处理值
                                Object colValue = dr.getValue(column.ColumnName);
                                if (colValue == null)
                                {
                                    values.append("NULL");
                                }
                                else
                                {
                                    String strValue = colValue.toString();
                                    strValue = strValue.replace("'", "''");
                                    if (column.DataType == String.class || column.DataType == java.util.Date.class)
                                    {
                                        values.append("'").append(strValue).append("'");
                                    }
                                    else
                                    {
                                        values.append(strValue);
                                    }
                                }
                                isFirst = false;
                            }
                        }

                        if (columns.length() > 0)
                        {
                            insertSql.append(" (").append(columns).append(") VALUES (").append(values).append(")");
                            sfDBSrc.RunSQL(insertSql.toString());
                        }
                    }
                    break;
                case ToBackendEntity: //同步到后台中的类
                case ToFrontendEntity: //同步到前端中的类
                    Entity en = ens.getNewEntity();
                    for (DataColumn column : dt.Columns)
                    {
                        en.SetValByKey(column.ColumnName, dr.getValue(column.ColumnName));
                    }
                    if (en.getIsExits())
                    {
                        en.Update();
                    }
                    else
                    {
                        if (pkName.equals("OID"))
                        {
                            if (en.getPKVal().toString().equals("0") == false)
                            {
                                ((EntityOID)en).InsertAsOID(Long.parseLong(en.getPKVal().toString()));
                            }
                            else
                            {
                                en.Insert();
                            }
                            break;
                        }
                        en.Insert();
                    }
                    break;
                default:
                    throw new RuntimeException("err@同步模式" + sync.getSyncModel() + "还没有解析");

            }
        }
        return msg;
    }
}
