package com.ruoyi.common.core.domain.entity;

import com.ruoyi.common.annotation.Excel;
import com.ruoyi.common.annotation.Excel.ColumnType;
import com.ruoyi.common.annotation.Excel.Type;
import com.ruoyi.common.annotation.Excels;
import com.ruoyi.common.core.domain.BaseEntity;
import com.ruoyi.common.xss.Xss;
import org.apache.commons.lang3.builder.ToStringBuilder;
import org.apache.commons.lang3.builder.ToStringStyle;

import javax.validation.constraints.Email;
import javax.validation.constraints.NotBlank;
import javax.validation.constraints.Size;
import java.util.Date;
import java.util.List;

/**
 * 用户对象 sys_user
 * 
 * @author ruoyi
 */
public class SysGlovar extends BaseEntity
{
    private static final long serialVersionUID = 1L;

    /** 主键 */
    @Excel(name = "主键")
    private String No;

    /** 用户昵称 */
    @Excel(name = "名称")
    private String Name;

    /** 值 */
    @Excel(name = "值")
    private String Val;

    /** 分组值 */
    @Excel(name = "分组值")
    private String GroupKey;

    public SysGlovar()
    {

    }
    public SysGlovar(String No)
    {
        this.No = No;
    }
    public String getNo()
    {
        return No;
    }

    public void setNo(String No)
    {
        this.No = No;
    }

    public String getName()
    {
        return Name;
    }

    public void setName(String Name)
    {
        this.Name = Name;
    }

    public String getVal()
    {
        return Val;
    }

    public void setVal(String Val)
    {
        this.Val = Val;
    }


    public String getGroupKey()
    {
        return GroupKey;
    }

    public void setGroupKey(String GroupKey)
    {
        this.GroupKey = GroupKey;
    }

}
