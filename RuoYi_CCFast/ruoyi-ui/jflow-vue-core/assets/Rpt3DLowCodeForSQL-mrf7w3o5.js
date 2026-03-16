import{GA as e,SM as t,dj as n,yj as r}from"./mobile-app-B7PGQM-Z.js";var i=class extends n{constructor(e){super(`TS.CCFast.Rpt3DLowCodeForSQL`),e&&(this.No=e)}get HisUAC(){let e=new t;return e.IsDelete=!0,e.IsUpdate=!0,e.IsInsert=!1,e}get EnMap(){let t=new r(`Sys_Rpt`,`三维报表`);t.AddGroupAttr(`基础信息`),t.AddTBStringPK(`No`,null,`编号`,!1,!1,1,90,50),t.AddTBString(`Name`,null,`报表名称`,!0,!1,0,200,200),t.AddTBString(`RptType`,null,`报表类型`,!1,!1,0,200,200),t.AddDDLSysEnum(`ListModel`,0,`维度显示格式`,!0,!0,`RptModel`,`@0=左边@1=顶部`),t.AddDDLSysEnum(`SumPos`,0,`合计位置`,!0,!0,`Rpt3SumModel`,`@0=不显示@1=底部@2=头部`),t.AddTBString(`RefPKey`,null,`一维二维关联字段`,!0,!1,0,100,100),t.AddTBString(`RowValKey`,null,`分析字段`,!0,!1,0,100,100),t.AddGroupAttr(`数据源-2025-09不在支持`),t.AddDDLEntities(`DBSrc`,`local`,`数据源`,new e,!0),t.AddTBStringDoc(`Docs`,null,`内容数据源`,!0,!1,!0);let n=`编写说明`;return n+=`	
 1. 该数据源一般是一个分组统计语句, 比如： SELECT D1,D2,D3,SUM(XX) AS Num FROM MyTable WHERE 1=2 GROUP BY D1,D2,D3  `,n+=`	
 2. 对应的数据列分别是 如下数据源的列数据，列的顺序不要改变。 `,n+=`	
 3. 每个维度都是返回的No,Name两个列的数据.`,n+=`	
 3，DEMO `,n+=`	
 数据源：SELECT BanJiNo,XB,ZZMM, COUNT(*) as Num from Demo_Student GROUP BY BanJiNo,XB,ZZMM`,n+=`	
 维度1：SELECT No,Name FROM Demo_BanJi `,n+=`	
 维度2：SELECT IntKey as No, Lab as Name FROM sys_enum WHERE EnumKey='XB' `,n+=`	
 维度3：SELECT IntKey as No, Lab as Name FROM sys_enum WHERE EnumKey='ZZMM'`,t.SetHelperAlert(`Docs`,n),t.AddTBString(`Tag1`,null,`维度1名称`,!0,!1,0,500,100,!0),t.AddTBStringDoc(`Tag2`,null,`维度1数据源`,!0,!1,!0),t.AddTBString(`D1Key`,null,`维度1字段名称`,!0,!1,0,50,20,!0),t.AddTBString(`Tag3`,null,`维度2名称`,!0,!1,0,500,100,!0),t.AddTBStringDoc(`Tag4`,null,`维度2数据源`,!0,!1,!0),t.AddTBString(`D2Key`,null,`维度2字段名称`,!0,!1,0,50,20,!0),t.AddTBString(`Tag5`,null,`维度3名称`,!0,!1,0,500,100,!0),t.AddTBStringDoc(`Tag6`,null,`维度3数据源`,!0,!1,!0),t.AddTBString(`D3Key`,null,`维度3字段名称`,!0,!1,0,50,20,!0),this._enMap=t,this._enMap}Init_Default(){return this.Name=`3维度分析-学生统计分析-Demo`,this.Docs=`[
      { BanJiNo: '001',  XB: 1, ZZMM: 1, Num: 32 },
      { BanJiNo: '002',  XB: 0, ZZMM: 2, Num: 2  },
      { BanJiNo: '003',  XB: 1, ZZMM: 1, Num: 23 },
      { BanJiNo: '002',  XB: 0, ZZMM: 2, Num: 5  },
      { BanJiNo: '001',  XB: 1, ZZMM: 3, Num: 3  },
    ]`,this.Tag1=`班级`,this.Tag2=`[{ No: '001', Name: '1年级' },{ No: '002', Name: '2年级' },{ No: '003', Name: '3年级' }]`,this.D1Key=`BanJiNo`,this.Tag3=`性别`,this.Tag4=`[{ No: 0, Name: '女' },{ No: 1, Name: '男' }]`,this.D2Key=`XB`,this.Tag5=`政治面貌`,this.Tag6=`[{ No: 0, Name: '团员' },{ No: 1, Name: '党员' },{ No: 3, Name: '群众' },{ No: 4, Name: '无党派人士' }]`,this.D3Key=`ZZMM`,`初始化完成`}};export{i as Rpt3DLowCodeForSQL};