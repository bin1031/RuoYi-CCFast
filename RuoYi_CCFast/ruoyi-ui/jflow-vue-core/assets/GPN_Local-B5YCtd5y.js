var P=Object.defineProperty;var R=(T,c,r)=>c in T?P(T,c,{enumerable:!0,configurable:!0,writable:!0,value:r}):T[c]=r;var n=(T,c,r)=>R(T,typeof c!="symbol"?c+"":c,r);var y=(T,c,r)=>new Promise((d,E)=>{var m=l=>{try{e(r.next(l))}catch(t){E(t)}},h=l=>{try{e(r.throw(l))}catch(t){E(t)}},e=l=>l.done?d(l.value):Promise.resolve(l.value).then(m,h);e((r=r.apply(T,c)).next())});import{a as I}from"./DBAccess-rs0SUkLF.js";import{SFTable as U}from"./SFTable-Tn99I9ym.js";import{GPN_Enum as _}from"./GPN_Enum-xzec65x0.js";import{SysEnumMain as L}from"./SysEnumMain-CaG595nr.js";import{P as V,G as i,o as S,W as w,C as B,a5 as C,D as x,B as G}from"./entry/index-BYomc_Fl-1749084528906.js";import{GloComm as D}from"./GloComm-Ba8SqtSr.js";import{SFProc as K}from"./SFProc-CG5WbGA2.js";import{b as Q}from"./antd-KleDYVtK.js";import"./SFDBSrc-W835P7Ex.js";import"./vue-DEq9IAYv.js";import"./SFPara-fwfsBtAu.js";import"./SFColumn-BJFOoRkU.js";import"./DataBankBase-Cb4k_geI.js";import"./MapAttr-D8CQNjNz.js";import"./Events-D9tOL1Ad.js";import"./form-pA-UwV0J.js";import"./GloDBSrcHelper-By3LKfe3.js";import"./SysEnum-CqWmQMah.js";import"./FrmTrack-OJeS0aCs.js";import"./SFParaSln-R2ksCi3M.js";class se extends V{constructor(){super("GPN_Local");n(this,"HelpSearch",`
  #### 帮助
  - 查询与字典表不同，他需要参数据才能执行.
  #### 用到场景
  - 文本框自动完成, 级联下拉框、自动填充.
  `);n(this,"WebApi_Url",`
  #### 帮助
   - 请输入路径参数.
   - 仅仅输入主机端口号后面的部分.
   - 比如: /xxxx.do
  `);n(this,"SrcHelp",`
  #### 帮助
   - 请选择数据源，如果没有，请新建数据源.
   - 
  `);n(this,"SFTable",`
  #### 帮助
   - 内置字典表,比如: 省份，片区、城市、税种，税目
   - 内置字典表，是自己可以维护的表.
   - 存储在 Sys_SFTableDtl 表里. 
   - 用户可以通过ccfrom自己定义，自己维护的基础数据.
  `);n(this,"Handler",`
  #### 帮助
   - 优点:格式灵活,展现效果随心所欲.
   - 适用于:效果
   #### lisdxcx
  `);n(this,"SQL",`
  #### 帮助
   - 设置一个SQL语句从数据源中查询出来.
   - 支持ccbpm的表达式. @WebUser.No 当前用户编号， @WebUser.Name 登录名称， @WebUser.DeptNo 登录人所在部门.
   #### DEMO
   - 本部门的人员.
   - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 我的下级部门
   - SELECT No,Name FROM Port_Dept WHERE PartentNo='@WebUser.DeptNo'
xxx      
  `);n(this,"SQL_Doc",`
  #### 帮助
   - 设置一个SQL语句从数据源中查询出来.
   - 支持ccbpm的表达式. @WebUser.No 当前用户编号， @WebUser.Name 登录名称， @WebUser.DeptNo 登录人所在部门.
   #### DEMO
   - 本部门的人员.
   - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 我的下级部门
   - SELECT No,Name FROM Port_Dept WHERE PartentNo='@WebUser.DeptNo'
xxx      
  `);n(this,"JavaScript",`
    #### 帮助
     - 暂无
     #### lisdxcx
     function Xxx()
     {
        
     }
xxx      
    `);n(this,"WebApi",`
  #### 帮助
   - 调用服务获得数据.
    
  `);n(this,"WebApi_Doc",`
  #### 帮助
  - 调用服务获得数据.
    
  `);n(this,"Docs1",`
  #### 帮助 
  - 暂无
  `);n(this,"Docs2",`
  #### 帮助
  - 暂无
    
  `);n(this,"Docs4",`
  #### 帮助
  - 填写格式: 枚举值,枚举标签; 
  - 例如: ty,团员;dy=党员;qz,群众; 
  - 系统解析为: ty是团员, dy是党员, qz是群众.

  #### 数据存储.
  - string类型的枚举也称为标记枚举,字母存储一个列,标签存储一个列.
  - 在表单里字段是abc,那系统就会自动创建一个影子字段 abcT.
  - abc字段存储的是标记, abcT存储的是标签.
  `);this.PageTitle="新建"}Init(){return y(this,null,function*(){const r=this.RequestVal("PageNo");r=="SFTable"&&(this.AddGroup("A","新建字典","icon-list"),this.TextBox2_NameNo("SFTable","内置字典表",this.SFTable,"SF_","字典ID","字典名称",""),this.SelectItemsByList("SFTable.CodeStruct","数据结构",this.SFTable,!1,this.GetCodeStruct()),this.TextBox2_NameNo("SQL","SQL查询字典表",this.SQL,"SQL_","字典ID","字典名称",""),this.TextArea("SQL.Doc","填写SQL",this.SQL_Doc,"查询SQL","SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'","查询语句"),this.SelectItemsByList("SQL.Doc.CodeStruct","数据结构",this.SFTable,!1,this.GetCodeStruct())),r=="Search"&&(this.AddGroup("B","新建查询","Search"),this.TextBox3_NameNoNote("Search","创建查询",this.HelpSearch,"Search_","编号","名称","备注","我的查询"),this.SelectItemsByList("Search.ResultNum","查询类型",this.SFTable,!1,yield this.ResultNum()),this.AddIcon("icon-layers","Search")),r=="Proc"&&(this.AddGroup("C","新建过程","Proc"),this.TextBox2_NameNo("Proc","创建过程",this.HelpSearch,"Proc_","编号","名称","我的过程"),this.AddIcon("icon-options","Proc")),r=="Enums"&&(this.AddGroup("D","新建枚举","icon-list"),this.TextBox3_NameNoNote("Enums","新建int类型枚举",_.NewIntEnum,"","枚举ID","枚举名称","请输入内容(比如:男,女)",""))})}ResultNum(){return y(this,null,function*(){return JSON.stringify([{No:"0",Name:"多行记录(集合查询)"},{No:"1",Name:"单行记录(实体查询)"}])})}GetCodeStruct(){return JSON.stringify([{No:"0",Name:"编号名称"},{No:"1",Name:"树结构"}])}GenerSorts(){return y(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(r,d,E,m,h){return y(this,null,function*(){if(r=="Search"){const t=new I;if(t.No=m,(yield t.IsExits())==!0)return new i(S.Error,"编号["+m+"]已经存在.")}if(r=="Search.ResultNum"){const t=new I;t.No=this.RequestVal("tb2","Search"),t.Name=this.RequestVal("tb1","Search"),t.Remark=this.RequestVal("tb3","Search"),t.FK_SFDBSrc="local",t.ResultNum=E,t.SetPara("EnName","TS.FrmUI.SFSearchSQL"),yield t.Insert();const s=D.UrlEn("TS.FrmUI.SFSearchSQL",t.No);return new i(S.GoToUrl,s)}if(r=="Proc"){const t=new K;if(t.No=m,(yield t.IsExits())==!0)return new i(S.Error,"编号["+m+"]已经存在.");t.Name=E,t.FK_SFDBSrc="local",t.Remark=h,t.SetPara("EnName","TS.FrmUI.SFProcSQL"),yield t.Insert();const s=D.UrlEn("TS.FrmUI.SFProcSQL",t.No);return new i(S.GoToUrl,s)}if(r=="Enums"||r=="NewStrEnum"){const t=E,s=m;let o=h.trim();const a=new L;if(w.CCBPMRunModel==B.Single?a.No=s:a.No=w.OrgNo+"_"+s,a.EnumKey=s,(yield a.IsExits())===!0){Q.warning("枚举值已经存在"+s);return}if(a.Name=t,a.OrgNo=w.OrgNo,o=o.replaceAll("，",","),o=o.replaceAll("＠","@"),o=o.replaceAll("＝","="),r==="Enums"){if(!o.includes(",")&&!o.includes("@"))return new i(S.Error,"多个枚举值使用 , 或 @ 符号分开.");for(let u=0;u<20;u++)a.SetValByKey("Idx"+u,u);o.indexOf("@")==-1?o.split(",").forEach((p,N)=>{a.SetValByKey("Idx"+N,N),a.SetValByKey("Val"+N,p)}):C(o).forEach((p,N)=>{const[f,F]=p.split("=");a.SetValByKey("Idx"+N,f),a.SetValByKey("Val"+N,F)}),a.EnumType=0,a.CfgVal=o,a.SetPara("EnName","TS.FrmUI.SysEnumMainInt");try{yield a.Insert()}catch(u){yield a.Insert()}yield a.SaveDtls();const b=D.UrlEn("TS.FrmUI.SysEnumMainInt",a.No);return new i(S.GoToUrl,b)}if(r==="NewStrEnum"){if(o.indexOf(",")==-1)return new i(S.Error,"多个枚举值使用逗号分开.");if(o.indexOf("@")==-1){const u=o.split(",");let p="",N=-1;u.forEach(f=>{if(N++,f.indexOf("=")==-1)return new i(S.Error,"枚举键和枚举值使用等号连接.");const F=f.split("=");if(x.IsNullOrEmpty(F[0]))return new i(S.Error,"请填写枚举键.");if(x.IsNullOrEmpty(F[1]))return new i(S.Error,"请填写枚举值.");p+="@"+f,a.SetValByKey("Idx"+N,F[0]),a.SetValByKey("Val"+N,F[1])}),o=p}a.EnumType=1,a.EnumKey=s,a.Name=t,a.CfgVal=o,a.SetPara("EnName","TS.FrmUI.SysEnumMainString");try{yield a.Insert()}catch(u){yield a.Insert()}yield a.SaveDtls();const b=D.UrlEn("TS.FrmUI.SysEnumMainString",a.No);return new i(S.GoToUrl,b)}}const e=new U;if(e.Name=E,e.No=m,e.TableDesc=h,e.RDT=x.CurrentDateTime,r.includes(".")==!1&&(yield e.IsExits()))throw new Error("编号:"+e.No+"已存在.");if(r==="SFTable.CodeStruct"){e.Name=this.RequestVal("tb1","SFTable"),e.No=this.RequestVal("tb2","SFTable"),e.FK_SFDBSrc="local",e.DBSrcType="SysDict",e.DBType=0,e.FK_Val=e.No,e.CodeStruct=this.RequestVal("tb1","SFTable.CodeStruct"),e.CodeStruct==0?e.SetPara("EnName","TS.FrmUI.SFTableNoName"):e.SetPara("EnName","TS.FrmUI.SFTableTree"),yield e.Insert();const t=new G("BP.Sys.SFTable",e.No);yield t.Retrieve(),yield t.DoMethodReturnString("GenerDataOfJson");let s="";return s="/@/WF/Comm/En.vue?EnName="+e.GetParaString("EnName","")+"&PKVal="+e.No,new i(S.GoToUrl,s)}if(r=="SQL.Doc.CodeStruct"){e.Name=this.RequestVal("tb1","SQL"),e.No=this.RequestVal("tb2","SQL"),e.DBSrcType="SQL",e.CodeStruct=this.RequestVal("tb1","SQL.Doc.CodeStruct");let t="TS.FrmUI.SFTableSQLNoName";e.CodeStruct==1&&(t="TS.FrmUI.SFTableSQLTree"),e.SetPara("EnName",t),e.SelectStatement=this.RequestVal("tb1","SQL.Doc"),e.FK_SFDBSrc="local",e.FK_Val=e.No,e.SrcType=3,yield e.Insert();const s=D.UrlEn(t,e.No);return new i(S.GoToUrl,s)}r=="Handler.Doc"&&(e.Name=this.RequestVal("tb1","Handler"),e.No=this.RequestVal("tb2","Handler"),e.DBSrcType="Handler"),r=="JavaScript.Doc"&&(e.Name=this.RequestVal("tb1","JavaScript"),e.No=this.RequestVal("tb2","JavaScript"),e.DBSrcType="JavaScript");let l="";if(r==="Handler.Doc"&&(l="TS.FrmUI.SFTableHandler"),r==="JavaScript.Doc"&&(l="TS.FrmUI.SFTableJS"),e.SelectStatement=m,e.FK_SFDBSrc=E,e.FK_Val=e.No,l!==""){e.SetPara("EnName",l),e.SelectStatement=m,e.FK_SFDBSrc=E,e.FK_Val=e.No,yield e.Insert();const t="/@/WF/Comm/En.vue?EnName="+l+"&PKVal="+e.No;return new i(S.GoToUrl,t)}})}}export{se as GPN_Local};
