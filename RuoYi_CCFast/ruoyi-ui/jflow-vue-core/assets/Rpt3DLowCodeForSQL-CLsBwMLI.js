import{E as a,U as r,f as u,S as s}from"./entry/index-BMZcAQo7-1760608356090.js";import"./vue-BLfRiYCM.js";import"./antd-cEIZCWN5.js";class i extends a{constructor(e){super("TS.CCFast.Rpt3DLowCodeForSQL"),e&&(this.No=e)}get HisUAC(){const e=new r;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){const e=new u("Sys_Rpt","三维报表");e.AddGroupAttr("基础信息"),e.AddTBStringPK("No",null,"编号",!1,!1,1,90,50),e.AddTBString("Name",null,"报表名称",!0,!1,0,200,200),e.AddTBString("RptType",null,"报表类型",!1,!1,0,200,200),e.AddDDLSysEnum("ListModel",0,"维度显示格式",!0,!0,"RptModel","@0=左边@1=顶部"),e.AddDDLSysEnum("SumPos",0,"合计位置",!0,!0,"Rpt3SumModel","@0=不显示@1=底部@2=头部"),e.AddTBString("RefPKey",null,"一维二维关联字段",!0,!1,0,100,100),e.AddTBString("RowValKey",null,"分析字段",!0,!1,0,100,100),e.AddGroupAttr("数据源-2025-09不在支持"),e.AddDDLEntities("DBSrc","local","数据源",new s,!0),e.AddTBStringDoc("Docs",null,"内容数据源",!0,!1,!0);let t="编写说明";return t+=`	
 1. 该数据源一般是一个分组统计语句, 比如： SELECT D1,D2,D3,SUM(XX) AS Num FROM MyTable WHERE 1=2 GROUP BY D1,D2,D3  `,t+=`	
 2. 对应的数据列分别是 如下数据源的列数据，列的顺序不要改变。 `,t+=`	
 3. 每个维度都是返回的No,Name两个列的数据.`,t+=`	
 3，DEMO `,t+=`	
 数据源：SELECT BanJiNo,XB,ZZMM, COUNT(*) as Num from Demo_Student GROUP BY BanJiNo,XB,ZZMM`,t+=`	
 维度1：SELECT No,Name FROM Demo_BanJi `,t+=`	
 维度2：SELECT IntKey as No, Lab as Name FROM sys_enum WHERE EnumKey='XB' `,t+=`	
 维度3：SELECT IntKey as No, Lab as Name FROM sys_enum WHERE EnumKey='ZZMM'`,e.SetHelperAlert("Docs",t),e.AddTBString("Tag1",null,"维度1名称",!0,!1,0,500,100,!0),e.AddTBStringDoc("Tag2",null,"维度1数据源",!0,!1,!0),e.AddTBString("D1Key",null,"维度1字段名称",!0,!1,0,50,20,!0),e.AddTBString("Tag3",null,"维度2名称",!0,!1,0,500,100,!0),e.AddTBStringDoc("Tag4",null,"维度2数据源",!0,!1,!0),e.AddTBString("D2Key",null,"维度2字段名称",!0,!1,0,50,20,!0),e.AddTBString("Tag5",null,"维度3名称",!0,!1,0,500,100,!0),e.AddTBStringDoc("Tag6",null,"维度3数据源",!0,!1,!0),e.AddTBString("D3Key",null,"维度3字段名称",!0,!1,0,50,20,!0),this._enMap=e,this._enMap}Init_Default(){return this.Name="3维度分析-学生统计分析-Demo",this.Docs=`[
      { BanJiNo: '001',  XB: 1, ZZMM: 1, Num: 32 },
      { BanJiNo: '002',  XB: 0, ZZMM: 2, Num: 2  },
      { BanJiNo: '003',  XB: 1, ZZMM: 1, Num: 23 },
      { BanJiNo: '002',  XB: 0, ZZMM: 2, Num: 5  },
      { BanJiNo: '001',  XB: 1, ZZMM: 3, Num: 3  },
    ]`,this.Tag1="班级",this.Tag2="[{ No: '001', Name: '1年级' },{ No: '002', Name: '2年级' },{ No: '003', Name: '3年级' }]",this.D1Key="BanJiNo",this.Tag3="性别",this.Tag4="[{ No: 0, Name: '女' },{ No: 1, Name: '男' }]",this.D2Key="XB",this.Tag5="政治面貌",this.Tag6="[{ No: 0, Name: '团员' },{ No: 1, Name: '党员' },{ No: 3, Name: '群众' },{ No: 4, Name: '无党派人士' }]",this.D3Key="ZZMM","初始化完成"}}export{i as Rpt3DLowCodeForSQL};
