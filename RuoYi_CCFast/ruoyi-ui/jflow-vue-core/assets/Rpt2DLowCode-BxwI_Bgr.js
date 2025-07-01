import{E as s,U as r,j as a,m as u}from"./entry/index-Br7ZFFRK-1751329685562.js";import"./vue-BGZ6ssbR.js";import"./antd-rNwP4Z5g.js";class l extends s{constructor(e){super("TS.CCFast.Rpt2DLowCode"),e&&(this.No=e)}get HisUAC(){const e=new r;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new a("Sys_Rpt","二维报表");e.AddTBStringPK("No",null,"编号",!1,!1,1,90,50),e.AddTBString("Icon",null,"Icon",!0,!1,0,50,50),e.AddTBString("Name",null,"菜单名称",!0,!1,0,200,200),e.AddTBString("RptType",null,"报表类型",!0,!1,0,200,200),e.AddTBString("Title",null,"报表标题",!0,!1,0,200,200,!0),e.AddTBString("Tag4",null,"分析项目名称",!0,!1,0,200,200),e.AddDDLSysEnum("ListModel",0,"维度显示格式",!0,!0,"RptModel","@0=左边@1=顶部"),e.AddDDLSysEnum("TagInt1",0,"合计位置?",!0,!0,"Rpt3SumModel","@0=不显示@1=底部@2=头部"),e.AddTBStringDoc("Tag0",null,"数据源SQL",!0,!1,!0);let t="编写说明";return t+=`	
 1. 该数据源一般是一个分组统计语句, 比如： SELECT D1,D2,D3,SUM(XX) AS Num FROM MyTable WHERE 1=2 GROUP BY D1,D2,D3  `,t+=`	
 2. 对应的数据列分别是 如下数据源的列数据，列的顺序不要改变。 `,t+=`	
 3. 每个维度都是返回的No,Name两个列的数据.`,t+=`	
 3，DEMO `,t+=`	
 数据源：SELECT BanJiNo,XB,ZZMM, COUNT(*) as Num from Demo_Student GROUP BY BanJiNo,XB,ZZMM`,t+=`	
 维度1：SELECT No,Name FROM Demo_BanJi `,t+=`	
 维度2：SELECT IntKey as No, Lab as Name FROM sys_enum WHERE EnumKey='XB' `,t+=`	
 维度3：SELECT IntKey as No, Lab as Name FROM sys_enum WHERE EnumKey='ZZMM'`,e.SetHelperAlert("Tag0",t),e.AddTBStringDoc("Tag1",null,"维度1SQL",!0,!1,!0),e.AddTBStringDoc("Tag2",null,"维度2SQL",!0,!1,!0),e.AddTBStringDoc("Tag3",null,"维度3SQL",!0,!1,!0),this._enMap=e,this._enMap}}class i extends u{get GetNewEntity(){return new l}constructor(){super()}}export{l as Rpt2DLowCode,i as Rpt2DLowCodes};
