var w=Object.defineProperty;var B=(u,l,a)=>l in u?w(u,l,{enumerable:!0,configurable:!0,writable:!0,value:a}):u[l]=a;var s=(u,l,a)=>B(u,typeof l!="symbol"?l+"":l,a);var F=(u,l,a)=>new Promise((D,N)=>{var i=n=>{try{e(a.next(n))}catch(t){N(t)}},h=n=>{try{e(a.throw(n))}catch(t){N(t)}},e=n=>n.done?D(n.value):Promise.resolve(n.value).then(i,h);e((a=a.apply(u,l)).next())});import{V as U,c_ as R,G as c,k as m,t as d,W as f,l as C,af as L,av as V,q as G,B as P}from"./entry/index-BxABNOAN-1767487484436.js";import{GPN_Enum as Q}from"./GPN_Enum-B5QieMwU.js";import{SysEnumMain as K}from"./SysEnumMain-L7HeXNcD.js";import{SFProc as q}from"./SFProc-CkLqnsAV.js";import{isConvertibleToNumber as W}from"./stringUtils-C_M_odsx.js";import{b as A}from"./antd-D6ttgieH.js";import"./vue-3QyFLXOr.js";import"./SysEnum-yGUKCJ5j.js";import"./SFParaSln-BQX4KRU9.js";class Y extends U{constructor(){super("GPN_Local");s(this,"HelpSearch",`
  #### 帮助
  - 查询与字典表不同，他需要参数据才能执行.
  #### 用到场景
  - 文本框自动完成, 级联下拉框、自动填充.
  `);s(this,"WebApi_Url",`
  #### 帮助
   - 请输入路径参数.
   - 仅仅输入主机端口号后面的部分.
   - 比如: /xxxx.do
  `);s(this,"SrcHelp",`
  #### 帮助
   - 请选择数据源，如果没有，请新建数据源.
   - 
  `);s(this,"SFTable",`
  #### 字典表
  - 字典表也叫元数据表，具有编号,名称数据类型, 比如: 省份，片区、城市、税种，税目.
  - 字典表的内容可以让业务人员维护的表.
  - 有两种类型: 编码结构的字典表No,Name, 树结构的字典表No,Name,ParentNo.
  #### 内置字典表
   - 存储在 Sys_SFTableDtl 表里. 
   - 用户可以通过ccfrom自己定义，自己维护的基础数据.
   - 这种方式，不需要创建新的表.
   - 局限性:只有No,Name类型编码表，或者No,Name,ParentNo的树结构的表.不允许扩展其他的属性.
  #### 实体字典表
   - 创建指定的表的外键表，字典的ID对应的是一个当前数据库存在的表,如果没有就自动创建这个表.
   - 用户可以定义定义其他的属性，比实体简单，是实体的一种.
   - 比如: 班级字典表，可以增加班主任、班级学生数量字段.
  `);s(this,"Handler",`
  #### 帮助
   - 优点:格式灵活,展现效果随心所欲.
   - 适用于:效果
   #### lisdxcx
  `);s(this,"SQL",`
  #### 帮助
   - 设置一个SQL语句从数据源中查询出来.
   - 支持ccbpm的表达式. @WebUser.No 当前用户编号， @WebUser.Name 登录名称， @WebUser.DeptNo 登录人所在部门.
   #### DEMO
   - 本部门的人员.
   - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 我的下级部门
   - SELECT No,Name FROM Port_Dept WHERE PartentNo='@WebUser.DeptNo'
xxx      
  `);s(this,"SQL_Doc",`
  #### 帮助
   - 设置一个SQL语句从数据源中查询出来.
   - 支持ccbpm的表达式. @WebUser.No 当前用户编号， @WebUser.Name 登录名称， @WebUser.DeptNo 登录人所在部门.
   #### DEMO
   - 本部门的人员.
   - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 我的下级部门
   - SELECT No,Name FROM Port_Dept WHERE PartentNo='@WebUser.DeptNo'
xxx      
  `);s(this,"JavaScript",`
    #### 帮助
     - 暂无
     #### lisdxcx
     function Xxx()
     {
        
     }
xxx      
    `);s(this,"WebApi",`
  #### 帮助
   - 调用服务获得数据.
    
  `);s(this,"WebApi_Doc",`
  #### 帮助
  - 调用服务获得数据.
    
  `);s(this,"Docs1",`
  #### 帮助 
  - 暂无
  `);s(this,"Docs2",`
  #### 帮助
  - 暂无
    
  `);s(this,"Docs4",`
  #### 帮助
  - 填写格式: 枚举值,枚举标签; 
  - 例如: ty,团员;dy=党员;qz,群众; 
  - 系统解析为: ty是团员, dy是党员, qz是群众.

  #### 数据存储.
  - string类型的枚举也称为标记枚举,字母存储一个列,标签存储一个列.
  - 在表单里字段是abc,那系统就会自动创建一个影子字段 abcT.
  - abc字段存储的是标记, abcT存储的是标签.
  `);this.PageTitle="新建"}Init(){return F(this,null,function*(){const a=this.RequestVal("PageNo");a=="SFTable"&&(this.AddGroup("A","新建字典","icon-list"),this.TextBox2_NameNo("EnTable","实体字典表",this.SFTable,"En_","字典ID","字典名称",""),this.AddIcon("icon-notebook","EnTable"),this.SelectItemsByList("EnTable.CodeStruct","数据结构",this.SFTable,!1,this.GetCodeStruct()),this.TextBox2_NameNo("SFTable","内置字典表",this.SFTable,"SF_","字典ID","字典名称",""),this.AddIcon("icon-energy","SFTable"),this.SelectItemsByList("SFTable.CodeStruct","数据结构",this.SFTable,!1,this.GetCodeStruct()),this.TextBox2_NameNo("SQL","SQL查询字典表",this.SQL,"SQL_","字典ID","字典名称",""),this.AddIcon("icon-eyeglass","SQL"),this.TextArea("SQL.Doc","填写SQL",this.SQL_Doc,"查询SQL","SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'","查询语句"),this.SelectItemsByList("SQL.Doc.CodeStruct","数据结构",this.SFTable,!1,this.GetCodeStruct()),this.RequestVal("From")=="FrmD"&&this.AddBlank("HelpIt","新增外部数据源字典","请在数据源里维护.")),a=="Search"&&(this.AddGroup("B","新建查询","Search"),this.TextBox3_NameNoNote("Search","创建查询",this.HelpSearch,"Search_","编号","名称","备注","我的查询"),this.SelectItemsByList("Search.ResultNum","查询类型",this.SFTable,!1,yield this.ResultNum()),this.AddIcon("icon-layers","Search")),a=="Proc"&&(this.AddGroup("C","新建过程","Proc"),this.TextBox2_NameNo("Proc","创建过程",this.HelpSearch,"Proc_","编号","名称","我的过程"),this.AddIcon("icon-options","Proc")),a=="Enums"&&(this.AddGroup("D","新建枚举","icon-list"),this.TextBox3_NameNoNote("Enums","新建枚举",Q.NewIntEnum,"","枚举ID","枚举名称","请输入内容(比如:男,女 或 @0=男@1=女 或 @ty=团员@dy=党员)",""))})}ResultNum(){return F(this,null,function*(){return JSON.stringify([{No:"0",Name:"多行记录(集合查询)"},{No:"1",Name:"单行记录(实体查询)"}])})}GetCodeStruct(){return JSON.stringify([{No:"0",Name:"编号名称"},{No:"1",Name:"树结构"}])}GenerSorts(){return F(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(a,D,N,i,h){return F(this,null,function*(){if(a=="HelpIt"){alert("请在数据源里维护,操作手册.https://docs.qq.com/doc/DRG52QmlyeG1kSUJE");return}if(a=="Search"){const t=new R;if(t.No=i,(yield t.IsExits())==!0)return new c(m.Error,"编号["+i+"]已经存在.")}if(a=="Search.ResultNum"){const t=new R;t.No=this.RequestVal("tb2","Search"),t.Name=this.RequestVal("tb1","Search"),t.Remark=this.RequestVal("tb3","Search"),t.FK_SFDBSrc="local",t.ResultNum=N,t.SetPara("EnName","TS.FrmUI.SFSearchSQL"),yield t.Insert();const o=d.UrlEn("TS.FrmUI.SFSearchSQL",t.No);return new c(m.GoToUrl,o)}if(a=="Proc"){const t=new q;if(t.No=i,(yield t.IsExits())==!0)return new c(m.Error,"编号["+i+"]已经存在.");t.Name=N,t.FK_SFDBSrc="local",t.Remark=h,t.SetPara("EnName","TS.FrmUI.SFProcSQL"),yield t.Insert();const o=d.UrlEn("TS.FrmUI.SFProcSQL",t.No);return new c(m.GoToUrl,o)}if(a=="Enums"){const t=N,o=i;let S=h.trim();const r=new K;if(f.CCBPMRunModel==C.Single?r.No=o:r.No=f.OrgNo+"_"+o,r.EnumKey=o,(yield r.IsExits())===!0){A.warning("枚举值已经存在"+o);return}if(r.Name=t,r.OrgNo=f.OrgNo,S=S.replaceAll("，",","),S=S.replaceAll("＠","@"),S=S.replaceAll("＝","="),!S.includes(",")&&!S.includes("@"))return new c(m.Error,"多个枚举值使用 , 或 @ 符号分开.");for(let T=0;T<20;T++)r.SetValByKey("Idx"+T,T);let b=0;S.indexOf("@")==-1?(S.split(",").forEach((p,E)=>{r.SetValByKey("Idx"+E,E),r.SetValByKey("Val"+E,p)}),b=0):L(S).forEach((p,E)=>{const[I,x]=p.split("=");W(I)==!1&&(b=1),r.SetValByKey("Idx"+E,I),r.SetValByKey("Val"+E,x)}),r.EnumType=b;const y=b===0?"TS.FrmUI.SysEnumMainInt":"TS.FrmUI.SysEnumMainString";r.CfgVal=S,r.SetPara("EnName",y);try{yield r.Insert()}catch(T){yield r.Insert()}yield r.SaveDtls();const _=d.UrlEn(y,r.No);return new c(m.GoToUrl,_)}const e=new V;if(e.Name=N,e.No=i,e.TableDesc=h,e.RDT=G.CurrentDateTime,a.includes(".")==!1&&(yield e.IsExits()))throw new Error("编号:"+e.No+"已存在.");if(a==="SFTable.CodeStruct"){e.Name=this.RequestVal("tb1","SFTable"),e.No=this.RequestVal("tb2","SFTable"),e.FK_SFDBSrc="local",e.DBSrcType="SysDict",e.DBType=0,e.FK_Val=e.No,e.CodeStruct=this.RequestVal("tb1","SFTable.CodeStruct"),e.CodeStruct==0?e.SetPara("EnName","TS.FrmUI.SFTableNoName"):e.SetPara("EnName","TS.FrmUI.SFTableTree"),yield e.Insert();const t=new P("BP.Sys.SFTable",e.No);yield t.Retrieve(),yield t.DoMethodReturnString("GenerDataOfJson");let o="";return o="/@/WF/Comm/En.vue?EnName="+e.GetParaString("EnName","")+"&PKVal="+e.No,new c(m.GoToUrl,o)}if(a==="EnTable.CodeStruct"){e.Name=this.RequestVal("tb1","EnTable"),e.No=this.RequestVal("tb2","EnTable"),e.FK_SFDBSrc="local",e.DBSrcType="EnTable",e.DBType=0,e.FK_Val=e.No,e.CodeStruct=this.RequestVal("tb1","EnTable.CodeStruct"),e.CodeStruct==0?e.SetPara("EnName","TS.FrmUI.EnTableNoName"):e.SetPara("EnName","TS.FrmUI.EnTableTree"),yield e.Insert();const t=new P("BP.Sys.SFTable",e.No);yield t.Retrieve(),yield t.DoMethodReturnString("CheckEnTable"),yield t.DoMethodReturnString("GenerDataOfJson");let o="";return o="/@/WF/Comm/En.vue?EnName="+e.GetParaString("EnName","")+"&PKVal="+e.No,new c(m.GoToUrl,o)}if(a=="SQL.Doc.CodeStruct"){e.Name=this.RequestVal("tb1","SQL"),e.No=this.RequestVal("tb2","SQL"),e.DBSrcType="SQL",e.CodeStruct=this.RequestVal("tb1","SQL.Doc.CodeStruct");let t="TS.FrmUI.SFTableSQLNoName";e.CodeStruct==1&&(t="TS.FrmUI.SFTableSQLTree"),e.SetPara("EnName",t),e.SelectStatement=this.RequestVal("tb1","SQL.Doc"),e.FK_SFDBSrc="local",e.FK_Val=e.No,e.SrcType=3,yield e.Insert();const o=d.UrlEn(t,e.No);return new c(m.GoToUrl,o)}a=="Handler.Doc"&&(e.Name=this.RequestVal("tb1","Handler"),e.No=this.RequestVal("tb2","Handler"),e.DBSrcType="Handler"),a=="JavaScript.Doc"&&(e.Name=this.RequestVal("tb1","JavaScript"),e.No=this.RequestVal("tb2","JavaScript"),e.DBSrcType="JavaScript");let n="";if(a==="Handler.Doc"&&(n="TS.FrmUI.SFTableHandler"),a==="JavaScript.Doc"&&(n="TS.FrmUI.SFTableJS"),e.SelectStatement=i,e.FK_SFDBSrc=N,e.FK_Val=e.No,n!==""){e.SetPara("EnName",n),e.SelectStatement=i,e.FK_SFDBSrc=N,e.FK_Val=e.No,yield e.Insert();const t="/@/WF/Comm/En.vue?EnName="+n+"&PKVal="+e.No;return new c(m.GoToUrl,t)}})}}export{Y as GPN_Local};
