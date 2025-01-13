var D=Object.defineProperty;var M=(P,T,o)=>T in P?D(P,T,{enumerable:!0,configurable:!0,writable:!0,value:o}):P[T]=o;var E=(P,T,o)=>M(P,typeof T!="symbol"?T+"":T,o);var i=(P,T,o)=>new Promise((r,n)=>{var s=a=>{try{p(o.next(a))}catch(e){n(e)}},t=a=>{try{p(o.throw(a))}catch(e){n(e)}},p=a=>a.done?r(a.value):Promise.resolve(a.value).then(s,t);p((o=o.apply(P,T)).next())});import{bb as I,G as m,l as S}from"./entry/index-C_RM7np7-1736749489674.js";import{GloComm as N}from"./GloComm-CLviCZho.js";import{b as c}from"./MapExt-CWPuAlLF.js";import{MapAttr as y}from"./MapAttr-DpxWWG8_.js";import{useDesignerStore as O}from"./form-0zswyZ4i.js";import"./vue-CFLg8W-6.js";import"./antd-Bx0gJLvA.js";import"./FrmTrack-Drld-fOL.js";import"./DBAccess-09yUeO86.js";import"./SFTable-CVRf2lVj.js";import"./SFDBSrc-EUpGZjhG.js";import"./SFPara-BpQKt-U1.js";import"./SFColumn-379yQWjj.js";import"./GloDBSrcHelper-BTToeB0W.js";import"./Events-D9tOL1Ad.js";class H extends I{constructor(){super("GPN_CtrlPop");E(this,"HelpSearch",`
  #### 帮助
  - 查询与字典表不同，他需要参数据才能执行.
  #### 用到场景
  - 文本框自动完成, 级联下拉框、自动填充.
  `);E(this,"WebApi_Url",`
  #### 帮助
   - 请输入路径参数.
   - 仅仅输入主机端口号后面的部分.
   - 比如: /xxxx.do
  `);E(this,"SrcHelp",`
  #### 帮助
   - 请选择数据源，如果没有，请新建数据源.
   - 
  `);E(this,"SFTable",`
  #### 帮助
   - 内置字典表,比如: 省份，片区、城市、税种，税目
   - 内置字典表，是自己可以维护的表.
   - 存储在 Sys_SFTableDtl 表里. 
   - 用户可以通过ccfrom自己定义，自己维护的基础数据.
  `);E(this,"Handler",`
  #### 帮助
   - 优点:格式灵活,展现效果随心所欲.
   - 适用于:效果
   #### lisdxcx
  `);E(this,"SQL",`
  #### 帮助
   - 设置一个SQL语句从数据源中查询出来.
   - 支持ccbpm的表达式. @WebUser.No 当前用户编号， @WebUser.Name 登录名称， @WebUser.DeptNo 登录人所在部门.
   #### DEMO
   - 本部门的人员.
   - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 我的下级部门
   - SELECT No,Name FROM Port_Dept WHERE PartentNo='@WebUser.DeptNo'
xxx      
  `);E(this,"SQL_Doc",`
  #### 帮助
   - 设置一个SQL语句从数据源中查询出来.
   - 支持ccbpm的表达式. @WebUser.No 当前用户编号， @WebUser.Name 登录名称， @WebUser.DeptNo 登录人所在部门.
   #### DEMO
   - 本部门的人员.
   - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 我的下级部门
   - SELECT No,Name FROM Port_Dept WHERE PartentNo='@WebUser.DeptNo'
xxx      
  `);E(this,"JavaScript",`
    #### 帮助
     - 暂无
     #### lisdxcx
     function Xxx()
     {
        
     }
xxx      
    `);E(this,"WebApi",`
  #### 帮助
   - 调用服务获得数据.
    
  `);E(this,"WebApi_Doc",`
  #### 帮助
  - 调用服务获得数据.
    
  `);E(this,"Docs1",`
  #### 帮助 
  - 暂无
  `);E(this,"Docs2",`
  #### 帮助
  - 暂无
    
  `);E(this,"Docs4",`
  #### 帮助
  - 填写格式: 枚举值,枚举标签; 
  - 例如: ty,团员;dy=党员;qz,群众; 
  - 系统解析为: ty是团员, dy是党员, qz是群众.

  #### 数据存储.
  - string类型的枚举也称为标记枚举,字母存储一个列,标签存储一个列.
  - 在表单里字段是abc,那系统就会自动创建一个影子字段 abcT.
  - abc字段存储的是标记, abcT存储的是标签.
  `);this.PageTitle="Pop弹窗"}Init(){return i(this,null,function*(){this.AddGroup("A","自定义","icon-list"),this.TextBox2_NameNo("SFTableDict","Pop返回值",this.SFTable,"pop","字典ID","字段名称",""),this.SelectItemsByList("Search.Model","数据源",this.SFTable,!1,yield this.ResultNum()),this.SelectItemsByList("Search.Model.ResultNum","数据源",this.SFTable,!1,this.GetCodeStruct()),this.AddGroup("B","内置Pop窗体","icon-list"),this.TextBox2_NameNo("Pop_TreeEns_Dept2Emp","左树(部门)右表-人员选择器",this.HelpUn,"Str","字段ID","字段名称","选择人员"),this.AddIcon("icon-user","Pop_TreeEns_Dept2Emp"),this.TextBox2_NameNo("Pop_TreeEns_Station2Emp","左树(岗位)右表-人员选择器",this.HelpUn,"Str","字段ID","字段名称","选择人员"),this.AddIcon("icon-user","Pop_TreeEns_Station2Emp"),this.TextBox2_NameNo("Pop_TreeEns_DeptStation2Emp","左树(部门+岗位)右表-人员选择器",this.HelpUn,"Str","字段ID","字段名称","选择人员"),this.AddIcon("icon-user","Pop_TreeEns_DeptStation2Emp"),this.TextBox2_NameNo("Pop_Group_Stas","选择岗位",this.HelpUn,"Str","字段ID","字段名称","选择岗位"),this.AddIcon("icon-people","Pop_Group_Stas"),this.TextBox2_NameNo("Pop_Tree_Depts","选择部门",this.HelpUn,"Str","字段ID","字段名称","选择部门"),this.AddIcon("icon-people","Pop_Tree_Depts"),this.TextBox2_NameNo("Pop_Table_Emps","表格选择人",this.HelpUn,"PopTable","字段ID","字段名称","选择人员"),this.AddIcon("icon-drop","Pop_Table_Emps")})}ResultNum(){return i(this,null,function*(){return JSON.stringify([{No:"0",Name:"自定义数据源"},{No:"1",Name:"查询"}])})}GetCodeStruct(){return JSON.stringify([{No:"0",Name:"左树有表模式"},{No:"1",Name:"树结构"},{No:"2",Name:"表格结构"}])}GenerSorts(){return i(this,null,function*(){const o=O();return Promise.resolve(o.widgetsList.map(r=>({No:r.id,Name:r.title})))})}Save_TextBox_X(o,r,n,s,t){return i(this,null,function*(){const p=this.RequestVal("FrmID");if(o==="Pop_TreeEns_Station2Emp")return yield this.Pop_TreeEns_Station2Emp(p,r,n,s);if(o==="Pop_TreeEns_Dept2Emp")return yield this.Pop_TreeEns_Dept2Emp(p,r,n,s);if(o==="Pop_TreeEns_DeptStation2Emp")return yield this.Pop_TreeEns_DeptStation2Emp(p,r,n,s);if(o==="Pop_Table_Emps")return yield this.Pop_Table_Emps(p,r,n,s);if(o==="Pop_Group_Stas")return yield this.Pop_Group_Stas(p,r,n,s);if(o==="Pop_Tree_Depts")return yield this.Pop_Tree_Depts(p,r,n,s)})}Pop_Tree_Depts(o,r,n,s){return i(this,null,function*(){const t=new y,p=s,a=o+"_"+p;if(t.MyPK=a,yield t.IsExits()){alert("改控件ID已经存在");return}t.KeyOfEn=p,t.Name=n,t.GroupID=r,t.FK_MapData=o,yield t.Insert(),t.setPKVal(a+"T"),(yield t.RetrieveFromDBSources())==0&&(t.MyPK=t.MyPK+"T",t.KeyOfEn=t.KeyOfEn+"T",t.Name=t.Name+"T",t.UIVisible=!1,t.UIIsEnable=!1,yield t.Insert());const e=new c;e.MyPK=o+"_"+p+"_Pop",e.FK_MapData=o,e.ExtModel="Pop",e.ExtType="Pop",e.DoWay="PopBranches",e.AttrOfOper=p,e.Doc="0",e.Tag="No=编号,Name=名称,Addr=地址,Tel=电话,Email=邮件",e.Tag1='SELECT No,Name FROM Port_Emp WHERE No like "%@Key%" OR Name like "%@Key%"',e.Tag2="SELECT No,Name, ParentNo FROM Port_Dept",e.H="500",e.W="600",e.DBType="0",e.FK_DBSrc="local",e.AtPara="@ShowModel=1@OpenPopType=1@PopSelectType=1@SearchTip=@BtnLab=查找@Title=",e.ShowModel="1",e.PopSelectType="1",e.OpenPopType="1",e.BtnLab="查找",yield e.Insert();const l=N.UrlEn("TS.FrmUI.MapAttrString",a);return new m(S.GoToUrl,l)})}Pop_Group_Stas(o,r,n,s){return i(this,null,function*(){const t=new y,p=s,a=o+"_"+p;if(t.MyPK=a,yield t.IsExits()){alert("改控件ID已经存在");return}t.KeyOfEn=p,t.Name=n,t.GroupID=r,t.FK_MapData=o,yield t.Insert(),t.setPKVal(a+"T"),(yield t.RetrieveFromDBSources())==0&&(t.MyPK=t.MyPK+"T",t.KeyOfEn=t.KeyOfEn+"T",t.Name=t.Name+"T",t.UIVisible=!1,t.UIIsEnable=!1,yield t.Insert());const e=new c;e.MyPK=o+"_"+p+"_Pop",e.FK_MapData=o,e.ExtModel="Pop",e.ExtType="Pop",e.DoWay="PopGroupList",e.AttrOfOper=p,e.Doc="0",e.Tag="No=编号,Name=名称,Addr=地址,Tel=电话,Email=邮件",e.Tag1="SELECT No,Name FROM Port_StationType ORDER BY Idx",e.Tag2="SELECT No,Name,FK_StationType FROM Port_Station ORDER BY Idx",e.Tag3="SELECT No,Name FROM Port_Emp WHERE FK_Dept=~@Key~",e.H="500",e.W="600",e.DBType="0",e.FK_DBSrc="local",e.AtPara="@BtnLab=查找@OpenPopType=1@PopSelectType=1@IsEnter=0@ShowModel=1@Title=@ShowCol=3",e.ShowModel="1",e.PopSelectType="1",e.OpenPopType="1",e.BtnLab="查找",yield e.Insert();const l=N.UrlEn("TS.FrmUI.MapAttrString",a);return new m(S.GoToUrl,l)})}Pop_Table_Emps(o,r,n,s){return i(this,null,function*(){const t=new y,p=s,a=o+"_"+p;if(t.MyPK=a,yield t.IsExits()){alert("改控件ID["+p+"]已经存在");return}t.KeyOfEn=p,t.Name=n,t.GroupID=r,t.FK_MapData=o,t.UIContralType=0,t.Icon="icon-people",yield t.Insert(),t.setPKVal(a+"T"),(yield t.RetrieveFromDBSources())==0&&(t.MyPK=t.MyPK+"T",t.KeyOfEn=t.KeyOfEn+"T",t.Name=t.Name+"T",t.UIVisible=!1,t.UIIsEnable=!1,yield t.Insert());const e=new c;e.MyPK=o+"_"+p+"_Pop",e.FK_MapData=o,e.ExtModel="Pop",e.ExtType="Pop",e.DoWay="PopTable",e.AttrOfOper=p,e.Doc="0",e.Tag="No=编号,Name=名称,Addr=地址,Tel=电话,Email=邮件",e.Tag1="$Para=FK_Dept#Label=部门#ListSQL=Select No,Name FROM Port_Dept",e.Tag2="SELECT No,Name,Email,Tel FROM Port_Emp WHERE (Name LIKE '%@Key%' OR No LIKE '%@Key%' or Email LIKE  '%@Key%' or Tel like  '%@Key%' )",e.Tag3="SELECT COUNT(no) FROM Port_Emp WHERE (Name LIKE '%@Key%' OR No LIKE '%@Key%' or Email LIKE  '%@Key%' or Tel like  '%@Key%' )",e.H="500",e.W="900",e.DBType="0",e.FK_DBSrc="local",e.AtPara="@ShowModel=0@OpenPopType=1@PopSelectType=1@SearchTip=请输入人员ID,名称@BtnLab=查找@Title=选择人员",e.ShowModel="1",e.PopSelectType="1",e.OpenPopType="1",e.BtnLab="查找",yield e.Insert(),t.SetPara("ExtEnName","TS.MapExt.PopTableSearch"),t.SetPara("ExtEnPKVal",e.MyPK),t.SetPara("ExtType","Pop");const l=N.UrlEn("TS.FrmUI.MapAttrString",a);return new m(S.GoToUrl,l)})}Pop_TreeEns_Station2Emp(o,r,n,s){return i(this,null,function*(){const t=new y,p=s,a=o+"_"+p;if(t.MyPK=a,yield t.IsExits()){alert("改控件ID已经存在");return}t.KeyOfEn=p,t.Name=n,t.GroupID=r,t.FK_MapData=o,t.UIContralType=0,t.Icon="icon-people",yield t.Insert(),t.setPKVal(a+"T"),(yield t.RetrieveFromDBSources())==0&&(t.MyPK=t.MyPK+"T",t.KeyOfEn=t.KeyOfEn+"T",t.Name=t.Name+"T",t.UIVisible=!1,t.UIIsEnable=!1,yield t.Insert());const e=new c;e.MyPK=o+"_"+p+"_Pop",e.FK_MapData=o,e.ExtModel="Pop",e.ExtType="Pop",e.DoWay="PopBranchesAndLeaf",e.AttrOfOper=p,e.Doc="0",e.Tag="No=编号,Name=名称,Addr=地址,Tel=电话,Email=邮件",e.Tag1="SELECT No,Name FROM Port_Emp WHERE No like ~%@Key%~ OR Name like ~%@Key%~";const l=`
    SELECT   No, Name, '0' as ParentNo FROM Port_StationType
       UNION
    SELECT  No,Name, FK_StationType as  ParentNo FROM Port_Station 
    `;e.Tag2=l;const _=`
    SELECT A.No,A.Name FROM Port_Emp A, Port_DeptEmpStation B  WHERE A.No=b.FK_Emp and B.FK_Station='@Key'
    `;e.Tag3=_,e.H="500",e.W="600",e.DBType="0",e.FK_DBSrc="local",e.AtPara="@ShowModel=0@OpenPopType=1@PopSelectType=1@SearchTip=请输入人员ID,名称@BtnLab=查找@Title=选择人员",e.ShowModel="1",e.PopSelectType="1",e.OpenPopType="1",e.BtnLab="查找",yield e.Insert(),t.SetPara("ExtEnName","TS.MapExt.PopTreeEns"),t.SetPara("ExtEnPKVal",e.MyPK),t.SetPara("ExtType","Pop");const K=N.UrlEn("TS.FrmUI.MapAttrString",a);return new m(S.GoToUrl,K)})}Pop_TreeEns_DeptStation2Emp(o,r,n,s){return i(this,null,function*(){const t=new y,p=s,a=o+"_"+p;if(t.MyPK=a,yield t.IsExits()){alert("改控件ID已经存在");return}t.KeyOfEn=p,t.Name=n,t.GroupID=r,t.FK_MapData=o,t.UIContralType=0,t.Icon="icon-people",yield t.Insert(),t.setPKVal(a+"T"),(yield t.RetrieveFromDBSources())==0&&(t.MyPK=t.MyPK+"T",t.KeyOfEn=t.KeyOfEn+"T",t.Name=t.Name+"T",t.UIVisible=!1,t.UIIsEnable=!1,yield t.Insert());const e=new c;e.MyPK=o+"_"+p+"_Pop",e.FK_MapData=o,e.ExtModel="Pop",e.ExtType="Pop",e.DoWay="PopBranchesAndLeaf",e.AttrOfOper=p,e.Doc="0",e.Tag="No=编号,Name=名称,Addr=地址,Tel=电话,Email=邮件",e.Tag1="SELECT No,Name FROM Port_Emp WHERE No like ~%@Key%~ OR Name like ~%@Key%~";const l=`
    SELECT No,Name,ParentNo from Port_Dept
     UNION 
    SELECT 'Station' No,'岗位' Name, '0' as ParentNo FROM Port_Emp WHERE No='admin'
     UNION
    SELECT   No, Name, 'Station' as ParentNo FROM Port_StationType
   UNION
     SELECT  No,Name, FK_StationType as  ParentNo FROM Port_Station 
    `;e.Tag2=l;const _=`
    SELECT No,Name FROM Port_Emp WHERE FK_Dept='@Key' 
      UNION
    SELECT A.No,A.Name FROM Port_Emp A, Port_DeptEmpStation B  WHERE A.No=b.FK_Emp and B.FK_Station='@Key'
    `;e.Tag3=_,e.H="500",e.W="600",e.DBType="0",e.FK_DBSrc="local",e.AtPara="@ShowModel=0@OpenPopType=1@PopSelectType=1@SearchTip=请输入人员ID,名称@BtnLab=查找@Title=选择人员",e.ShowModel="1",e.PopSelectType="1",e.OpenPopType="1",e.BtnLab="查找",yield e.Insert(),t.SetPara("ExtEnName","TS.MapExt.PopTreeEns"),t.SetPara("ExtEnPKVal",e.MyPK),t.SetPara("ExtType","Pop"),yield e.Update();const K=N.UrlEn("TS.FrmUI.MapAttrString",a);return new m(S.GoToUrl,K)})}Pop_TreeEns_Dept2Emp(o,r,n,s){return i(this,null,function*(){const t=s,p=o+"_"+t,a=new c;a.MyPK=o+"_"+t+"_Pop",a.FK_MapData=o,a.ExtModel="Pop",a.ExtType="Pop",a.DoWay="PopBranchesAndLeaf",a.AttrOfOper=t,a.Doc="0",a.Tag="No=编号,Name=名称,Addr=地址,Tel=电话,Email=邮件",a.Tag1="SELECT No,Name FROM Port_Emp WHERE No like ~%@Key%~ OR Name like ~%@Key%~",a.Tag2="SELECT No,Name, ParentNo FROM Port_Dept",a.Tag3="SELECT No,Name FROM Port_Emp WHERE FK_Dept=~@Key~",a.H="500",a.W="600",a.DBType="0",a.FK_DBSrc="local",a.AtPara="@ShowModel=0@OpenPopType=1@PopSelectType=1@SearchTip=请输入人员ID,名称@BtnLab=查找@Title=选择人员",a.ShowModel="1",a.PopSelectType="1",a.OpenPopType="1",a.BtnLab="查找",yield a.Insert();const e=new y;if(e.MyPK=p,yield e.IsExits()){alert("此控件ID已经存在,请重新输入");return}return e.KeyOfEn=t,e.Name=n,e.GroupID=r,e.FK_MapData=o,e.UIContralType=0,e.Icon="icon-people",e.SetPara("ExtEnName","TS.MapExt.PopTreeEns"),e.SetPara("ExtEnPKVal",a.MyPK),e.SetPara("ExtType","Pop"),yield e.Insert(),e.setPKVal(p+"T"),(yield e.RetrieveFromDBSources())==0&&(e.MyPK=e.MyPK+"T",e.KeyOfEn=e.KeyOfEn+"T",e.Name=e.Name+"T",e.UIVisible=!1,e.UIIsEnable=!1,e.SetPara("EnName","TS.FrmUI.MapAttrString"),yield e.Insert()),new m(S.GoToUrl,N.UrlEn("TS.FrmUI.MapAttrString",p))})}}export{H as GPN_CtrlPop};
