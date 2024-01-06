package com.ruoyi.blsj.domain;

import java.io.Serializable;

/**
 * 
 * @author ruoyi
 * @date 2023-10-09
 */
public class BlsjYilanItem implements Serializable
{
    private static final long serialVersionUID = 1L;


    private String name;

    private int jd1;
    private int jd2;
    private int jd3;
    private int jd4;
    private int count;
	public String getName() {
		return name;
	}
	public void setName(String name) {
		this.name = name;
	}
	public int getJd1() {
		return jd1;
	}
	public void setJd1(int jd1) {
		this.jd1 = jd1;
	}
	public int getJd2() {
		return jd2;
	}
	public void setJd2(int jd2) {
		this.jd2 = jd2;
	}
	public int getJd3() {
		return jd3;
	}
	public void setJd3(int jd3) {
		this.jd3 = jd3;
	}
	public int getJd4() {
		return jd4;
	}
	public void setJd4(int jd4) {
		this.jd4 = jd4;
	}
	public int getCount() {
		return count;
	}
	public void setCount() {
		this.count = this.jd1+this.jd2+this.jd3+this.jd4;
	}
    
}
