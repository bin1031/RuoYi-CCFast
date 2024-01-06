package com.ruoyi.blsj.domain;

import java.io.Serializable;
import java.util.List;

/**
 * 
 * @author ruoyi
 * @date 2023-10-09
 */
public class BlsjYilanReportJson implements Serializable
{
    private static final long serialVersionUID = 1L;


    private String name;
    private String type="line";
    private String stack="Total";
    private List<Integer> data;
	public String getName() {
		return name;
	}
	public void setName(String name) {
		this.name = name;
	}
	public String getType() {
		return type;
	}
	public void setType(String type) {
		this.type = type;
	}
	public String getStack() {
		return stack;
	}
	public void setStack(String stack) {
		this.stack = stack;
	}
	public List<Integer> getData() {
		return data;
	}
	public void setData(List<Integer> data) {
		this.data = data;
	}

 
}
