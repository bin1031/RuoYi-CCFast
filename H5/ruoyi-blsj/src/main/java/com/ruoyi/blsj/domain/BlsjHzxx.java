package com.ruoyi.blsj.domain;

import org.apache.commons.lang3.builder.ToStringBuilder;
import org.apache.commons.lang3.builder.ToStringStyle;
import com.ruoyi.common.annotation.Excel;
import com.ruoyi.common.core.domain.BaseEntity;

/**
 * 患者信息对象 blsj_hzxx
 * 
 * @author ruoyi
 * @date 2023-10-10
 */
public class BlsjHzxx extends BaseEntity
{
    private static final long serialVersionUID = 1L;

    /** ID */
    private Long id;

    /** 报告时间资料ID */
    @Excel(name = "报告时间资料ID")
    private Long bgsjzlId;

    /** 住院号 */
    @Excel(name = "住院号")
    private String zyh;

    /** 门诊号 */
    @Excel(name = "门诊号")
    private String mzh;

    /** 患者姓名 */
    @Excel(name = "患者姓名")
    private String hzxm;

    /** 患者性别 */
    @Excel(name = "患者性别")
    private String hzxb;

    /** 患者出生日期 */
    @Excel(name = "患者出生日期")
    private String hzcsrq;

    /** 患者年龄 */
    @Excel(name = "患者年龄")
    private Long hznl;

    /** 患者电话 */
    @Excel(name = "患者电话")
    private String hzdh;

    /** 患者体重 */
    @Excel(name = "患者体重")
    private String hztz;

    /** 患者民族 */
    @Excel(name = "患者民族")
    private String hzmz;

    /** 患者主诊医生 */
    @Excel(name = "患者主诊医生")
    private String hzzzys;

    /** 患者所在科别 */
    @Excel(name = "患者所在科别")
    private String hzszkb;

    /** 患者就医类别 */
    @Excel(name = "患者就医类别")
    private String hzjylb;

    /** 患者临床诊断 */
    @Excel(name = "患者临床诊断")
    private String hzlczd;

    public void setId(Long id) 
    {
        this.id = id;
    }

    public Long getId() 
    {
        return id;
    }
    public void setBgsjzlId(Long bgsjzlId) 
    {
        this.bgsjzlId = bgsjzlId;
    }

    public Long getBgsjzlId() 
    {
        return bgsjzlId;
    }
    public void setZyh(String zyh) 
    {
        this.zyh = zyh;
    }

    public String getZyh() 
    {
        return zyh;
    }
    public void setMzh(String mzh) 
    {
        this.mzh = mzh;
    }

    public String getMzh() 
    {
        return mzh;
    }
    public void setHzxm(String hzxm) 
    {
        this.hzxm = hzxm;
    }

    public String getHzxm() 
    {
        return hzxm;
    }
    public void setHzxb(String hzxb) 
    {
        this.hzxb = hzxb;
    }

    public String getHzxb() 
    {
        return hzxb;
    }
    public void setHzcsrq(String hzcsrq) 
    {
        this.hzcsrq = hzcsrq;
    }

    public String getHzcsrq() 
    {
        return hzcsrq;
    }
    public void setHznl(Long hznl) 
    {
        this.hznl = hznl;
    }

    public Long getHznl() 
    {
        return hznl;
    }
    public void setHzdh(String hzdh) 
    {
        this.hzdh = hzdh;
    }

    public String getHzdh() 
    {
        return hzdh;
    }
    public void setHztz(String hztz) 
    {
        this.hztz = hztz;
    }

    public String getHztz() 
    {
        return hztz;
    }
    public void setHzmz(String hzmz) 
    {
        this.hzmz = hzmz;
    }

    public String getHzmz() 
    {
        return hzmz;
    }
    public void setHzzzys(String hzzzys) 
    {
        this.hzzzys = hzzzys;
    }

    public String getHzzzys() 
    {
        return hzzzys;
    }
    public void setHzszkb(String hzszkb) 
    {
        this.hzszkb = hzszkb;
    }

    public String getHzszkb() 
    {
        return hzszkb;
    }
    public void setHzjylb(String hzjylb) 
    {
        this.hzjylb = hzjylb;
    }

    public String getHzjylb() 
    {
        return hzjylb;
    }
    public void setHzlczd(String hzlczd) 
    {
        this.hzlczd = hzlczd;
    }

    public String getHzlczd() 
    {
        return hzlczd;
    }

    @Override
    public String toString() {
        return new ToStringBuilder(this,ToStringStyle.MULTI_LINE_STYLE)
            .append("id", getId())
            .append("bgsjzlId", getBgsjzlId())
            .append("zyh", getZyh())
            .append("mzh", getMzh())
            .append("hzxm", getHzxm())
            .append("hzxb", getHzxb())
            .append("hzcsrq", getHzcsrq())
            .append("hznl", getHznl())
            .append("hzdh", getHzdh())
            .append("hztz", getHztz())
            .append("hzmz", getHzmz())
            .append("hzzzys", getHzzzys())
            .append("hzszkb", getHzszkb())
            .append("hzjylb", getHzjylb())
            .append("hzlczd", getHzlczd())
            .append("createTime", getCreateTime())
            .append("createBy", getCreateBy())
            .toString();
    }
}
