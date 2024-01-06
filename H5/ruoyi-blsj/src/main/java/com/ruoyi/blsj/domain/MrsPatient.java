package com.ruoyi.blsj.domain;

import org.apache.commons.lang3.builder.ToStringBuilder;
import org.apache.commons.lang3.builder.ToStringStyle;
import com.ruoyi.common.annotation.Excel;
import com.ruoyi.common.core.domain.BaseEntity;

/**
 * 患者信息对象 mrs_patient
 * 
 * @author ruoyi
 * @date 2023-09-28
 */
public class MrsPatient extends BaseEntity
{
    private static final long serialVersionUID = 1L;

    /** ID */
    private Long id;

    /** 姓名 */
    @Excel(name = "姓名")
    private String name;

    /** 住院号 */
    @Excel(name = "住院号")
    private String pno;

    /** 门诊号 */
    @Excel(name = "门诊号")
    private String mno;

    /** 年龄 */
    @Excel(name = "年龄")
    private Long age;

    /** 性别 */
    @Excel(name = "性别")
    private String sex;

    /** 出生日期 */
    @Excel(name = "出生日期")
    private String birday;

    /** 电话 */
    @Excel(name = "电话")
    private String phone;

    /** 患者体重 */
    @Excel(name = "患者体重")
    private String kg;

    /** 民族 */
    @Excel(name = "民族")
    private String mz;

    /** 身份证号 */
    @Excel(name = "身份证号")
    private String cardNo;

    /** 入院时间 */
    @Excel(name = "入院时间")
    private String rdate;

    /** 出院时间 */
    @Excel(name = "出院时间")
    private String cdate;

    /** 所在科室ID */
    @Excel(name = "所在科室ID")
    private String cdeptCode;

    /** 所在科室 */
    @Excel(name = "所在科室")
    private String cdeptName;

    /** 主治医生 */
    @Excel(name = "主治医生")
    private String zzysName;

    /** 诊断 */
    @Excel(name = "诊断")
    private String zd;

    public void setId(Long id) 
    {
        this.id = id;
    }

    public Long getId() 
    {
        return id;
    }
    public void setName(String name) 
    {
        this.name = name;
    }

    public String getName() 
    {
        return name;
    }
    public void setPno(String pno) 
    {
        this.pno = pno;
    }

    public String getPno() 
    {
        return pno;
    }
    public void setMno(String mno) 
    {
        this.mno = mno;
    }

    public String getMno() 
    {
        return mno;
    }
    public void setAge(Long age) 
    {
        this.age = age;
    }

    public Long getAge() 
    {
        return age;
    }
    public void setSex(String sex) 
    {
        this.sex = sex;
    }

    public String getSex() 
    {
        return sex;
    }
    public void setBirday(String birday) 
    {
        this.birday = birday;
    }

    public String getBirday() 
    {
        return birday;
    }
    public void setPhone(String phone) 
    {
        this.phone = phone;
    }

    public String getPhone() 
    {
        return phone;
    }
    public void setKg(String kg) 
    {
        this.kg = kg;
    }

    public String getKg() 
    {
        return kg;
    }
    public void setMz(String mz) 
    {
        this.mz = mz;
    }

    public String getMz() 
    {
        return mz;
    }
    public void setCardNo(String cardNo) 
    {
        this.cardNo = cardNo;
    }

    public String getCardNo() 
    {
        return cardNo;
    }
    public void setRdate(String rdate) 
    {
        this.rdate = rdate;
    }

    public String getRdate() 
    {
        return rdate;
    }
    public void setCdate(String cdate) 
    {
        this.cdate = cdate;
    }

    public String getCdate() 
    {
        return cdate;
    }
    public void setCdeptCode(String cdeptCode) 
    {
        this.cdeptCode = cdeptCode;
    }

    public String getCdeptCode() 
    {
        return cdeptCode;
    }
    public void setCdeptName(String cdeptName) 
    {
        this.cdeptName = cdeptName;
    }

    public String getCdeptName() 
    {
        return cdeptName;
    }
    public void setZzysName(String zzysName) 
    {
        this.zzysName = zzysName;
    }

    public String getZzysName() 
    {
        return zzysName;
    }
    public void setZd(String zd) 
    {
        this.zd = zd;
    }

    public String getZd() 
    {
        return zd;
    }

    @Override
    public String toString() {
        return new ToStringBuilder(this,ToStringStyle.MULTI_LINE_STYLE)
            .append("id", getId())
            .append("name", getName())
            .append("pno", getPno())
            .append("mno", getMno())
            .append("age", getAge())
            .append("sex", getSex())
            .append("birday", getBirday())
            .append("phone", getPhone())
            .append("kg", getKg())
            .append("mz", getMz())
            .append("cardNo", getCardNo())
            .append("rdate", getRdate())
            .append("cdate", getCdate())
            .append("cdeptCode", getCdeptCode())
            .append("cdeptName", getCdeptName())
            .append("zzysName", getZzysName())
            .append("zd", getZd())
            .toString();
    }
}
