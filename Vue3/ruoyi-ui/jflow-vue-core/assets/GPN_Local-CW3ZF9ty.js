var b=Object.defineProperty;var L=(T,c,a)=>c in T?b(T,c,{enumerable:!0,configurable:!0,writable:!0,value:a}):T[c]=a;var i=(T,c,a)=>L(T,typeof c!="symbol"?c+"":c,a);var x=(T,c,a)=>new Promise((h,E)=>{var m=l=>{try{e(a.next(l))}catch(t){E(t)}},p=l=>{try{e(a.throw(l))}catch(t){E(t)}},e=l=>l.done?h(l.value):Promise.resolve(l.value).then(m,p);e((a=a.apply(T,c)).next())});import{SFProcedure as P}from"./SFProcedure-Bgxvfnup.js";import{S as U}from"./DBAccess-BYQiVbrx.js";import{SFTable as B}from"./SFTable-COmcC0cy.js";import{GPN_Enum as _}from"./GPN_Enum-BO-85c0j.js";import{SysEnumMain as C}from"./SysEnumMain-CT8W4VEB.js";import{b5 as V,G as s,l as S,W as y,C as R,aH as Q,D as I,B as K}from"./entry/index-Co3Crwx_-1732159866005.js";import{GloComm as w}from"./GloComm-CxMwVIUD.js";import{b as W}from"./antd-BwNFthHA.js";import"./SFDBSrc-CL2hqgw9.js";import"./vue-DzcqfZyh.js";import"./SFPara-BwiKBZ7n.js";import"./MapAttr-xkXMPCpA.js";import"./Events-D9tOL1Ad.js";import"./SFParaSln-CzTeQjmq.js";import"./SFColumn-ChpkkAqP.js";import"./SysEnum-CG5RThs9.js";import"./FrmTrack-CyXBcRLr.js";class re extends V{constructor(){super("GPN_Local");i(this,"HelpSearch",`
  #### 帮助
  - 查询与字典表不同，他需要参数据才能执行.
  #### 用到场景
  - 文本框自动完成, 级联下拉框、自动填充.
  `);i(this,"WebApi_Url",`
  #### 帮助
   - 请输入路径参数.
   - 仅仅输入主机端口号后面的部分.
   - 比如: /xxxx.do
  `);i(this,"SrcHelp",`
  #### 帮助
   - 请选择数据源，如果没有，请新建数据源.
   - 
  `);i(this,"SFTable",`
  #### 帮助
   - 内置字典表,比如: 省份，片区、城市、税种，税目
   - 内置字典表，是自己可以维护的表.
   - 存储在 Sys_SFTableDtl 表里. 
   - 用户可以通过ccfrom自己定义，自己维护的基础数据.
  `);i(this,"Handler",`
  #### 帮助
   - 优点:格式灵活,展现效果随心所欲.
   - 适用于:效果
   #### lisdxcx
  `);i(this,"SQL",`
  #### 帮助
   - 设置一个SQL语句从数据源中查询出来.
   - 支持ccbpm的表达式. @WebUser.No 当前用户编号， @WebUser.Name 登录名称， @WebUser.DeptNo 登录人所在部门.
   #### DEMO
   - 本部门的人员.
   - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 我的下级部门
   - SELECT No,Name FROM Port_Dept WHERE PartentNo='@WebUser.DeptNo'
xxx      
  `);i(this,"SQL_Doc",`
  #### 帮助
   - 设置一个SQL语句从数据源中查询出来.
   - 支持ccbpm的表达式. @WebUser.No 当前用户编号， @WebUser.Name 登录名称， @WebUser.DeptNo 登录人所在部门.
   #### DEMO
   - 本部门的人员.
   - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 我的下级部门
   - SELECT No,Name FROM Port_Dept WHERE PartentNo='@WebUser.DeptNo'
xxx      
  `);i(this,"JavaScript",`
    #### 帮助
     - 暂无
     #### lisdxcx
     function Xxx()
     {
        
     }
xxx      
    `);i(this,"WebApi",`
  #### 帮助
   - 调用服务获得数据.
    
  `);i(this,"WebApi_Doc",`
  #### 帮助
  - 调用服务获得数据.
    
  `);i(this,"Docs1",`
  #### 帮助 
  - 暂无
  `);i(this,"Docs2",`
  #### 帮助
  - 暂无
    
  `);i(this,"Docs4",`
  #### 帮助
  - 填写格式: 枚举值,枚举标签; 
  - 例如: ty,团员;dy=党员;qz,群众; 
  - 系统解析为: ty是团员, dy是党员, qz是群众.

  #### 数据存储.
  - string类型的枚举也称为标记枚举,字母存储一个列,标签存储一个列.
  - 在表单里字段是abc,那系统就会自动创建一个影子字段 abcT.
  - abc字段存储的是标记, abcT存储的是标签.
  `);this.PageTitle="新建"}Init(){this.AddGroup("A","新建字典","icon-list"),this.TextBox2_NameNo("SFTableDict","内置字典表",this.SFTable,"SF_","字典ID","字典名称",""),this.SelectItemsByList("SFTableDict.CodeStruct","数据结构",this.SFTable,!1,this.GetCodeStruct()),this.TextBox2_NameNo("SQL","SQL查询字典表",this.SQL,"SQL_","字典ID","字典名称",""),this.TextArea("SQL.Doc","填写SQL",this.SQL_Doc,"查询SQL","SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'","查询语句"),this.SelectItemsByList("SQL.Doc.CodeStruct","数据结构",this.SFTable,!1,this.GetCodeStruct()),this.TextBox2_NameNo("Handler","微服务Handler字典表",this.Handler,"Handler_","字典ID","字典名称",""),this.TextSQL("Handler.Doc","填写内容",this.SQL_Doc,"查询SQL","SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'","查询语句"),this.TextBox2_NameNo("JavaScript","JavaScript字典表",this.JavaScript,"JS_","字典ID","字典名称",""),this.TextArea("JavaScript.Doc","填写方法名",this.SQL_Doc,"方法名"," MyDict() ","Javascript的方法名"),this.AddGroup("B","新建查询","Search"),this.TextBox3_NameNoNote("Search","创建查询",this.HelpSearch,"S","编号","名称","备注","我的查询"),this.AddIcon("icon-layers","Search"),this.AddGroup("C","新建过程","Procedure"),this.TextBox3_NameNoNote("Procedure","创建过程",this.HelpSearch,"S","编号","名称","备注","我的过程"),this.AddIcon("icon-options","Procedure"),this.AddGroup("D","新建枚举","icon-list"),this.TextBox3_NameNoNote("NewIntEnum","新建int类型枚举",_.NewIntEnum,"","枚举ID","枚举名称","请输入枚举值",""),this.TextBox3_NameNoNote("NewStrEnum","新建String类型枚举",_.NewStrEnum,"","枚举ID","枚举名称","请输入枚举值","")}GetCodeStruct(){return JSON.stringify([{No:"0",Name:"编号名称"},{No:"1",Name:"树结构"}])}GenerSorts(){return x(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(a,h,E,m,p){return x(this,null,function*(){if(a=="Search"){const t=new U;if(t.No=m,(yield t.IsExits())==!0)return new s(S.Error,"编号["+m+"]已经存在.");t.Name=E,t.FK_SFDBSrc="local",t.Remark=p,t.SetPara("EnName","TS.FrmUI.SFSearchSQL"),yield t.Insert();const n=w.UrlEn("TS.FrmUI.SFSearchSQL",t.No);return new s(S.GoToUrl,n)}if(a=="Procedure"){const t=new P;if(t.No=m,(yield t.IsExits())==!0)return new s(S.Error,"编号["+m+"]已经存在.");t.Name=E,t.FK_SFDBSrc="local",t.Remark=p,t.SetPara("EnName","TS.FrmUI.SFProcedureSQL"),yield t.Insert();const n=w.UrlEn("TS.FrmUI.SFProcedureSQL",t.No);return new s(S.GoToUrl,n)}if(a=="NewIntEnum"||a=="NewStrEnum"){const t=E,n=m;let o=p.trim();const r=new C;if(y.CCBPMRunModel==R.Single?r.No=n:r.No=y.OrgNo+"_"+n,r.EnumKey=n,(yield r.IsExits())===!0){W.warning("枚举值已经存在"+n);return}if(r.Name=t,r.OrgNo=y.OrgNo,o=o.replaceAll("，",","),o=o.replaceAll("＠","@"),o=o.replaceAll("＝","="),a==="NewIntEnum"){if(!o.includes(",")&&!o.includes("@"))return new s(S.Error,"多个枚举值使用 , 或 @ 符号分开.");for(let N=0;N<20;N++)r.SetValByKey("Idx"+N,N);o.indexOf("@")==-1?o.split(",").forEach((D,u)=>{r.SetValByKey("Idx"+u,u),r.SetValByKey("Val"+u,D)}):Q(o).forEach((D,u)=>{const[d,F]=D.split("=");r.SetValByKey("Idx"+u,d),r.SetValByKey("Val"+u,F)}),r.EnumType=0,r.CfgVal=o,r.SetPara("EnName","TS.FrmUI.SysEnumMainInt");try{yield r.Insert()}catch(N){yield r.Insert()}yield r.SaveDtls();const f="/@/WF/Comm/En.vue?EnName=TS.FrmUI.SysEnumMainInt&PKVal="+r.No;return new s(S.GoToUrl,f)}if(a==="NewStrEnum"){if(o.indexOf(",")==-1)return new s(S.Error,"多个枚举值使用逗号分开.");if(o.indexOf("@")==-1){const N=o.split(",");let D="",u=-1;N.forEach(d=>{if(u++,d.indexOf("=")==-1)return new s(S.Error,"枚举键和枚举值使用等号连接.");const F=d.split("=");if(I.IsNullOrEmpty(F[0]))return new s(S.Error,"请填写枚举键.");if(I.IsNullOrEmpty(F[1]))return new s(S.Error,"请填写枚举值.");D+="@"+d,r.SetValByKey("Idx"+u,F[0]),r.SetValByKey("Val"+u,F[1])}),o=D}r.EnumType=1,r.EnumKey=n,r.Name=t,r.CfgVal=o,r.SetPara("EnName","TS.FrmUI.SysEnumMainString");try{yield r.Insert()}catch(N){yield r.Insert()}yield r.SaveDtls();const f="/@/WF/Comm/En.vue?EnName=TS.FrmUI.SysEnumMainString&PKVal="+r.No;return new s(S.GoToUrl,f)}}const e=new B;if(e.Name=E,e.No=m,e.TableDesc=p,e.RDT=I.CurrentDateTime,a.includes(".")==!1&&(yield e.IsExits()))throw new Error("编号:"+e.No+"已存在.");if(a==="SFTableDict.CodeStruct"){e.Name=this.RequestVal("tb1","SFTableDict"),e.No=this.RequestVal("tb2","SFTableDict"),e.FK_SFDBSrc="local",e.DBSrcType="SysDict",e.DBType=0,e.FK_Val=e.No,e.CodeStruct=this.RequestVal("tb1","SFTableDict.CodeStruct"),e.CodeStruct==0?e.SetPara("EnName","TS.FrmUI.SFTableDictNoName"):e.SetPara("EnName","TS.FrmUI.SFTableDictTree"),yield e.Insert();const t=new K("BP.Sys.SFTable",e.No);yield t.Retrieve(),yield t.DoMethodReturnString("GenerDataOfJson");let n="";return n="/@/WF/Comm/En.vue?EnName="+e.GetParaString("EnName","")+"&PKVal="+e.No,new s(S.GoToUrl,n)}if(a=="SQL.Doc.CodeStruct"){e.Name=this.RequestVal("tb1","SQL"),e.No=this.RequestVal("tb2","SQL"),e.DBSrcType="SQL",e.CodeStruct=this.RequestVal("tb1","SQL.Doc.CodeStruct");let t="TS.FrmUI.SFTableSQLNoName";e.CodeStruct==1&&(t="TS.FrmUI.SFTableSQLTree"),e.SetPara("EnName",t),e.SelectStatement=this.RequestVal("tb1","SQL.Doc"),e.FK_SFDBSrc="local",e.FK_Val=e.No,e.SrcType=3,yield e.Insert();const n=w.UrlEn(t,e.No);return new s(S.GoToUrl,n)}a=="Handler.Doc"&&(e.Name=this.RequestVal("tb1","Handler"),e.No=this.RequestVal("tb2","Handler"),e.DBSrcType="Handler"),a=="JavaScript.Doc"&&(e.Name=this.RequestVal("tb1","JavaScript"),e.No=this.RequestVal("tb2","JavaScript"),e.DBSrcType="JavaScript");let l="";if(a==="Handler.Doc"&&(l="TS.FrmUI.SFTableHandler"),a==="JavaScript.Doc"&&(l="TS.FrmUI.SFTableJS"),e.SelectStatement=m,e.FK_SFDBSrc=E,e.FK_Val=e.No,l!==""){e.SetPara("EnName",l),e.SelectStatement=m,e.FK_SFDBSrc=E,e.FK_Val=e.No,yield e.Insert();const t="/@/WF/Comm/En.vue?EnName="+l+"&PKVal="+e.No;return new s(S.GoToUrl,t)}})}}export{re as GPN_Local};
