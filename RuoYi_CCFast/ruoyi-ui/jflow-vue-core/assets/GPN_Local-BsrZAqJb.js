var R=Object.defineProperty;var P=(T,c,r)=>c in T?R(T,c,{enumerable:!0,configurable:!0,writable:!0,value:r}):T[c]=r;var n=(T,c,r)=>P(T,typeof c!="symbol"?c+"":c,r);var d=(T,c,r)=>new Promise((D,E)=>{var m=l=>{try{e(r.next(l))}catch(t){E(t)}},f=l=>{try{e(r.throw(l))}catch(t){E(t)}},e=l=>l.done?D(l.value):Promise.resolve(l.value).then(m,f);e((r=r.apply(T,c)).next())});import{P as U,c$ as x,G as S,k as i,p as y,W as I,C as _,a9 as V,o as w,aV as B,B as L}from"./entry/index-UGeOqSxJ-1753747838344.js";import{GPN_Enum as C}from"./GPN_Enum-D5wd8T_G.js";import{SysEnumMain as G}from"./SysEnumMain-DcaCsGN1.js";import{SFProc as Q}from"./SFProc-CgRHSTXL.js";import{b as K}from"./antd-BDYKjsnJ.js";import"./vue-Csu46N3s.js";import"./SysEnum-BKJd5NVW.js";import"./SFParaSln-Dc9ksC00.js";class k extends U{constructor(){super("GPN_Local");n(this,"HelpSearch",`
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
  `);this.PageTitle="新建"}Init(){return d(this,null,function*(){const r=this.RequestVal("PageNo");r=="SFTable"&&(this.AddGroup("A","新建字典","icon-list"),this.TextBox2_NameNo("SFTable","内置字典表",this.SFTable,"SF_","字典ID","字典名称",""),this.SelectItemsByList("SFTable.CodeStruct","数据结构",this.SFTable,!1,this.GetCodeStruct()),this.TextBox2_NameNo("SQL","SQL查询字典表",this.SQL,"SQL_","字典ID","字典名称",""),this.TextArea("SQL.Doc","填写SQL",this.SQL_Doc,"查询SQL","SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'","查询语句"),this.SelectItemsByList("SQL.Doc.CodeStruct","数据结构",this.SFTable,!1,this.GetCodeStruct()),this.RequestVal("From")=="FrmD"&&this.AddBlank("HelpIt","新增外部数据源字典","请在数据源里维护.")),r=="Search"&&(this.AddGroup("B","新建查询","Search"),this.TextBox3_NameNoNote("Search","创建查询",this.HelpSearch,"Search_","编号","名称","备注","我的查询"),this.SelectItemsByList("Search.ResultNum","查询类型",this.SFTable,!1,yield this.ResultNum()),this.AddIcon("icon-layers","Search")),r=="Proc"&&(this.AddGroup("C","新建过程","Proc"),this.TextBox2_NameNo("Proc","创建过程",this.HelpSearch,"Proc_","编号","名称","我的过程"),this.AddIcon("icon-options","Proc")),r=="Enums"&&(this.AddGroup("D","新建枚举","icon-list"),this.TextBox3_NameNoNote("Enums","新建int类型枚举",C.NewIntEnum,"","枚举ID","枚举名称","请输入内容(比如:男,女)",""))})}ResultNum(){return d(this,null,function*(){return JSON.stringify([{No:"0",Name:"多行记录(集合查询)"},{No:"1",Name:"单行记录(实体查询)"}])})}GetCodeStruct(){return JSON.stringify([{No:"0",Name:"编号名称"},{No:"1",Name:"树结构"}])}GenerSorts(){return d(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(r,D,E,m,f){return d(this,null,function*(){if(r=="HelpIt"){alert("请在数据源里维护,操作手册.https://docs.qq.com/doc/DRG52QmlyeG1kSUJE");return}if(r=="Search"){const t=new x;if(t.No=m,(yield t.IsExits())==!0)return new S(i.Error,"编号["+m+"]已经存在.")}if(r=="Search.ResultNum"){const t=new x;t.No=this.RequestVal("tb2","Search"),t.Name=this.RequestVal("tb1","Search"),t.Remark=this.RequestVal("tb3","Search"),t.FK_SFDBSrc="local",t.ResultNum=E,t.SetPara("EnName","TS.FrmUI.SFSearchSQL"),yield t.Insert();const o=y.UrlEn("TS.FrmUI.SFSearchSQL",t.No);return new S(i.GoToUrl,o)}if(r=="Proc"){const t=new Q;if(t.No=m,(yield t.IsExits())==!0)return new S(i.Error,"编号["+m+"]已经存在.");t.Name=E,t.FK_SFDBSrc="local",t.Remark=f,t.SetPara("EnName","TS.FrmUI.SFProcSQL"),yield t.Insert();const o=y.UrlEn("TS.FrmUI.SFProcSQL",t.No);return new S(i.GoToUrl,o)}if(r=="Enums"||r=="NewStrEnum"){const t=E,o=m;let s=f.trim();const a=new G;if(I.CCBPMRunModel==_.Single?a.No=o:a.No=I.OrgNo+"_"+o,a.EnumKey=o,(yield a.IsExits())===!0){K.warning("枚举值已经存在"+o);return}if(a.Name=t,a.OrgNo=I.OrgNo,s=s.replaceAll("，",","),s=s.replaceAll("＠","@"),s=s.replaceAll("＝","="),r==="Enums"){if(!s.includes(",")&&!s.includes("@"))return new S(i.Error,"多个枚举值使用 , 或 @ 符号分开.");for(let u=0;u<20;u++)a.SetValByKey("Idx"+u,u);s.indexOf("@")==-1?s.split(",").forEach((F,N)=>{a.SetValByKey("Idx"+N,N),a.SetValByKey("Val"+N,F)}):V(s).forEach((F,N)=>{const[p,h]=F.split("=");a.SetValByKey("Idx"+N,p),a.SetValByKey("Val"+N,h)}),a.EnumType=0,a.CfgVal=s,a.SetPara("EnName","TS.FrmUI.SysEnumMainInt");try{yield a.Insert()}catch(u){yield a.Insert()}yield a.SaveDtls();const b=y.UrlEn("TS.FrmUI.SysEnumMainInt",a.No);return new S(i.GoToUrl,b)}if(r==="NewStrEnum"){if(s.indexOf(",")==-1)return new S(i.Error,"多个枚举值使用逗号分开.");if(s.indexOf("@")==-1){const u=s.split(",");let F="",N=-1;u.forEach(p=>{if(N++,p.indexOf("=")==-1)return new S(i.Error,"枚举键和枚举值使用等号连接.");const h=p.split("=");if(w.IsNullOrEmpty(h[0]))return new S(i.Error,"请填写枚举键.");if(w.IsNullOrEmpty(h[1]))return new S(i.Error,"请填写枚举值.");F+="@"+p,a.SetValByKey("Idx"+N,h[0]),a.SetValByKey("Val"+N,h[1])}),s=F}a.EnumType=1,a.EnumKey=o,a.Name=t,a.CfgVal=s,a.SetPara("EnName","TS.FrmUI.SysEnumMainString");try{yield a.Insert()}catch(u){yield a.Insert()}yield a.SaveDtls();const b=y.UrlEn("TS.FrmUI.SysEnumMainString",a.No);return new S(i.GoToUrl,b)}}const e=new B;if(e.Name=E,e.No=m,e.TableDesc=f,e.RDT=w.CurrentDateTime,r.includes(".")==!1&&(yield e.IsExits()))throw new Error("编号:"+e.No+"已存在.");if(r==="SFTable.CodeStruct"){e.Name=this.RequestVal("tb1","SFTable"),e.No=this.RequestVal("tb2","SFTable"),e.FK_SFDBSrc="local",e.DBSrcType="SysDict",e.DBType=0,e.FK_Val=e.No,e.CodeStruct=this.RequestVal("tb1","SFTable.CodeStruct"),e.CodeStruct==0?e.SetPara("EnName","TS.FrmUI.SFTableNoName"):e.SetPara("EnName","TS.FrmUI.SFTableTree"),yield e.Insert();const t=new L("BP.Sys.SFTable",e.No);yield t.Retrieve(),yield t.DoMethodReturnString("GenerDataOfJson");let o="";return o="/@/WF/Comm/En.vue?EnName="+e.GetParaString("EnName","")+"&PKVal="+e.No,new S(i.GoToUrl,o)}if(r=="SQL.Doc.CodeStruct"){e.Name=this.RequestVal("tb1","SQL"),e.No=this.RequestVal("tb2","SQL"),e.DBSrcType="SQL",e.CodeStruct=this.RequestVal("tb1","SQL.Doc.CodeStruct");let t="TS.FrmUI.SFTableSQLNoName";e.CodeStruct==1&&(t="TS.FrmUI.SFTableSQLTree"),e.SetPara("EnName",t),e.SelectStatement=this.RequestVal("tb1","SQL.Doc"),e.FK_SFDBSrc="local",e.FK_Val=e.No,e.SrcType=3,yield e.Insert();const o=y.UrlEn(t,e.No);return new S(i.GoToUrl,o)}r=="Handler.Doc"&&(e.Name=this.RequestVal("tb1","Handler"),e.No=this.RequestVal("tb2","Handler"),e.DBSrcType="Handler"),r=="JavaScript.Doc"&&(e.Name=this.RequestVal("tb1","JavaScript"),e.No=this.RequestVal("tb2","JavaScript"),e.DBSrcType="JavaScript");let l="";if(r==="Handler.Doc"&&(l="TS.FrmUI.SFTableHandler"),r==="JavaScript.Doc"&&(l="TS.FrmUI.SFTableJS"),e.SelectStatement=m,e.FK_SFDBSrc=E,e.FK_Val=e.No,l!==""){e.SetPara("EnName",l),e.SelectStatement=m,e.FK_SFDBSrc=E,e.FK_Val=e.No,yield e.Insert();const t="/@/WF/Comm/En.vue?EnName="+l+"&PKVal="+e.No;return new S(i.GoToUrl,t)}})}}export{k as GPN_Local};
