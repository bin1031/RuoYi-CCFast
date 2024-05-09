var D=Object.defineProperty;var T=(S,i,r)=>i in S?D(S,i,{enumerable:!0,configurable:!0,writable:!0,value:r}):S[i]=r;var o=(S,i,r)=>(T(S,typeof i!="symbol"?i+"":i,r),r);var p=(S,i,r)=>new Promise((l,c)=>{var s=t=>{try{e(r.next(t))}catch(a){c(a)}},N=t=>{try{e(r.throw(t))}catch(a){c(a)}},e=t=>t.done?l(t.value):Promise.resolve(t.value).then(s,N);e((r=r.apply(S,i)).next())});import{SFProcedure as F}from"./SFProcedure-37XhymkU.js";import{SFSearch as E}from"./SFSearch-B3za_xxe.js";import{g as d}from"./Map-DaJJGl-W.js";import{D as h}from"./entry/index-BSHCvnYS-1715227668914.js";import{PageBaseGroupNew as b,GPNReturnObj as m,GPNReturnType as n}from"./PageBaseGroupNew-C1f2Dqas.js";import x from"./BSEntity-BjZ0MsOq.js";import{GloComm as u}from"./GloComm-DbmZApo7.js";import"./UAC-BLq0l7mQ.js";import"./vue-BELWaG5H.js";import"./antd-CNeq-Lum.js";import"./EntityNoName-0NWMTgM7.js";import"./Entities-CcpKESzn.js";import"./SFPara-gtHbdi19.js";import"./EntityMyPK-CjrjYcEL.js";import"./Attrs-B3EJItRE.js";import"./EnumLab-ouq2Z18k.js";import"./Attr-5-n6SgZE.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-BCt6vpgE.js";import"./EnMapExt-DiN_7kQJ.js";import"./Events-D9tOL1Ad.js";import"./SFParaSln-GrqYPSxw.js";import"./SFColumn-DbsTLkRt.js";import"./SFColumnSln-JBRE6UDP.js";import"./DBAccess-Doz6vvk5.js";import"./Group-D-E0jV6Y.js";import"./Page-BJaEdL3h.js";import"./EnumLab-mdeofZu2.js";import"./FrmTrack-BN2ze9dg.js";class te extends b{constructor(){super("GPN_DBSrcSQL");o(this,"HelpSearch",`
  #### 帮助
  - 查询与字典表不同，他需要参数据才能执行.
  #### 用到场景
  - 文本框自动完成, 级联下拉框、自动填充.
  `);o(this,"WebApi_Url",`
  #### 帮助
   - 请输入路径参数.
   - 仅仅输入主机端口号后面的部分.
   - 比如: /xxxx.do
  `);o(this,"SrcHelp",`
  #### 帮助
   - 请选择数据源，如果没有，请新建数据源.
   - 
  `);o(this,"SFTable",`
  #### 帮助
   - 内置字典表,比如: 省份，片区、城市、税种，税目
   - 内置字典表，是自己可以维护的表.
   - 存储在 Sys_SFTableDtl 表里. 
   - 用户可以通过ccfrom自己定义，自己维护的基础数据.
  `);o(this,"Handler",`
  #### 帮助
   - 优点:格式灵活,展现效果随心所欲.
   - 适用于:效果
   #### lisdxcx
  `);o(this,"SQL",`
  #### 帮助
   - 设置一个SQL语句从数据源中查询出来.
   - 支持ccbpm的表达式. @WebUser.No 当前用户编号， @WebUser.Name 登录名称， @WebUser.DeptNo 登录人所在部门.
   #### DEMO
   - 本部门的人员.
   - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 我的下级部门
   - SELECT No,Name FROM Port_Dept WHERE PartentNo='@WebUser.DeptNo'
xxx      
  `);o(this,"SQL_Doc",`
  #### 帮助
   - 设置一个SQL语句从数据源中查询出来.
   - 支持ccbpm的表达式. @WebUser.No 当前用户编号， @WebUser.Name 登录名称， @WebUser.DeptNo 登录人所在部门.
   #### DEMO
   - 本部门的人员.
   - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 我的下级部门
   - SELECT No,Name FROM Port_Dept WHERE PartentNo='@WebUser.DeptNo'
xxx      
  `);o(this,"JavaScript",`
    #### 帮助
     - 暂无
     #### lisdxcx
     function Xxx()
     {
        
     }
xxx      
    `);o(this,"WebApi",`
  #### 帮助
   - 调用服务获得数据.
    
  `);o(this,"WebApi_Doc",`
  #### 帮助
  - 调用服务获得数据.
    
  `);o(this,"Docs1",`
  #### 帮助 
  - 暂无
  `);o(this,"Docs2",`
  #### 帮助
  - 暂无
    
  `);o(this,"Docs4",`
  #### 帮助
  - 填写格式: 枚举值,枚举标签; 
  - 例如: ty,团员;dy=党员;qz,群众; 
  - 系统解析为: ty是团员, dy是党员, qz是群众.

  #### 数据存储.
  - string类型的枚举也称为标记枚举,字母存储一个列,标签存储一个列.
  - 在表单里字段是abc,那系统就会自动创建一个影子字段 abcT.
  - abc字段存储的是标记, abcT存储的是标签.
  `);this.PageTitle="新建"}Init(){this.AddGroup("A","新建字典","icon-list"),this.TextBox2_NameNo("SQL","SQL查询字典表",this.SQL,"SQL_","字典ID","字典名称",""),this.TextArea("SQL.Doc","填写SQL",this.SQL_Doc,"查询SQL","SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'","查询语句"),this.SelectItemsByList("SQL.Doc.CodeStruct","数据结构",this.SFTable,!1,this.GetCodeStruct()),this.AddGroup("B","新建查询","icon-layers"),this.TextBox3_NameNoNote("Search","创建查询",this.HelpSearch,"S","编号","名称","备注","我的查询"),this.AddIcon("icon-layers","Search"),this.AddGroup("C","新建过程","icon-options"),this.TextBox3_NameNoNote("Procedure","创建过程",this.HelpSearch,"S","编号","名称","备注","我的过程"),this.AddIcon("icon-options","Procedure")}GetCodeStruct(){return JSON.stringify([{No:"0",Name:"编号名称"},{No:"1",Name:"树结构"}])}GenerSorts(){return p(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(r,l,c,s,N){return p(this,null,function*(){if(r=="Search"){const t=new E;if(t.No=s,(yield t.IsExits())==!0)return new m(n.Error,"编号["+s+"]已经存在.");t.Name=c,t.FK_SFDBSrc=this.RefPKVal,t.Remark=N,t.SetPara("EnName","TS.FrmUI.SFSearchSQL"),yield t.Insert();const a=u.UrlEn("TS.FrmUI.SFSearchSQL",t.No);return new m(n.GoToUrl,a)}if(r=="Procedure"){const t=new F;if(t.No=s,(yield t.IsExits())==!0)return new m(n.Error,"编号["+s+"]已经存在.");t.Name=c,t.FK_SFDBSrc=this.RefPKVal,t.Remark=N,t.SetPara("EnName","TS.FrmUI.SFProcedureSQL"),yield t.Insert();const a=u.UrlEn("TS.FrmUI.SFProcedureSQL",t.No);return new m(n.GoToUrl,a)}const e=new d;if(e.Name=c,e.No=s,e.TableDesc=N,e.RDT=h.CurrentDateTime,r.includes(".")==!1&&(yield e.IsExits()))throw new Error("编号:"+e.No+"已存在.");if(r==="SFTableDict.CodeStruct"){e.Name=this.RequestVal("tb1","SFTableDict"),e.No=this.RequestVal("tb2","SFTableDict"),e.FK_SFDBSrc="local",e.DBSrcType="SysDict",e.DBType=0,e.FK_Val=e.No,e.CodeStruct=this.RequestVal("tb1","SFTableDict.CodeStruct"),e.CodeStruct==0?e.SetPara("EnName","TS.FrmUI.SFTableDictNoName"):e.SetPara("EnName","TS.FrmUI.SFTableDictTree"),yield e.Insert();const t=new x("BP.Sys.SFTable",e.No);yield t.Retrieve(),yield t.DoMethodReturnString("GenerDataOfJson");let a="";return a="/@/WF/Comm/En.vue?EnName="+e.GetParaString("EnName","")+"&PKVal="+e.No,new m(n.GoToUrl,a)}if(r=="SQL.Doc.CodeStruct"){e.Name=this.RequestVal("tb1","SQL"),e.No=this.RequestVal("tb2","SQL"),e.DBSrcType="SQL",e.CodeStruct=this.RequestVal("tb1","SQL.Doc.CodeStruct");let t="TS.FrmUI.SFTableSQLNoName";e.CodeStruct==1&&(t="TS.FrmUI.SFTableSQLTree"),e.SetPara("EnName",t),e.SelectStatement=this.RequestVal("tb1","SQL.Doc"),e.FK_SFDBSrc="local",e.FK_Val=e.No,yield e.Insert();const a=u.UrlEn(t,e.No);return new m(n.GoToUrl,a)}})}}export{te as GPN_DBSrcSQL};
