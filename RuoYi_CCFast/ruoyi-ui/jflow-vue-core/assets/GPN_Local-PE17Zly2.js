var P=Object.defineProperty;var U=(T,c,r)=>c in T?P(T,c,{enumerable:!0,configurable:!0,writable:!0,value:r}):T[c]=r;var i=(T,c,r)=>U(T,typeof c!="symbol"?c+"":c,r);var f=(T,c,r)=>new Promise((y,E)=>{var m=l=>{try{e(r.next(l))}catch(t){E(t)}},d=l=>{try{e(r.throw(l))}catch(t){E(t)}},e=l=>l.done?y(l.value):Promise.resolve(l.value).then(m,d);e((r=r.apply(T,c)).next())});import{Q as _,cY as x,G as n,k as S,q as D,W as I,C as B,ac as V,o as w,b2 as C,B as R}from"./entry/index-CEUR48pE-1755333736758.js";import{GPN_Enum as L}from"./GPN_Enum-chkYzoDX.js";import{SysEnumMain as G}from"./SysEnumMain-C9qgbv_Z.js";import{SFProc as K}from"./SFProc-C3i_Gx2f.js";import{b as Q}from"./antd-0zMMSKla.js";import"./vue-BCFGkJ-A.js";import"./SysEnum-fHR8HHIN.js";import"./SFParaSln-Df554exu.js";class k extends _{constructor(){super("GPN_Local");i(this,"HelpSearch",`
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
  `);this.PageTitle="新建"}Init(){return f(this,null,function*(){const r=this.RequestVal("PageNo");r=="SFTable"&&(this.AddGroup("A","新建字典","icon-list"),this.TextBox2_NameNo("EnTable","实体字典表",this.SFTable,"En_","字典ID","字典名称",""),this.AddIcon("icon-notebook","EnTable"),this.SelectItemsByList("EnTable.CodeStruct","数据结构",this.SFTable,!1,this.GetCodeStruct()),this.TextBox2_NameNo("SFTable","内置字典表",this.SFTable,"SF_","字典ID","字典名称",""),this.AddIcon("icon-energy","SFTable"),this.SelectItemsByList("SFTable.CodeStruct","数据结构",this.SFTable,!1,this.GetCodeStruct()),this.TextBox2_NameNo("SQL","SQL查询字典表",this.SQL,"SQL_","字典ID","字典名称",""),this.AddIcon("icon-eyeglass","SQL"),this.TextArea("SQL.Doc","填写SQL",this.SQL_Doc,"查询SQL","SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'","查询语句"),this.SelectItemsByList("SQL.Doc.CodeStruct","数据结构",this.SFTable,!1,this.GetCodeStruct()),this.RequestVal("From")=="FrmD"&&this.AddBlank("HelpIt","新增外部数据源字典","请在数据源里维护.")),r=="Search"&&(this.AddGroup("B","新建查询","Search"),this.TextBox3_NameNoNote("Search","创建查询",this.HelpSearch,"Search_","编号","名称","备注","我的查询"),this.SelectItemsByList("Search.ResultNum","查询类型",this.SFTable,!1,yield this.ResultNum()),this.AddIcon("icon-layers","Search")),r=="Proc"&&(this.AddGroup("C","新建过程","Proc"),this.TextBox2_NameNo("Proc","创建过程",this.HelpSearch,"Proc_","编号","名称","我的过程"),this.AddIcon("icon-options","Proc")),r=="Enums"&&(this.AddGroup("D","新建枚举","icon-list"),this.TextBox3_NameNoNote("Enums","新建int类型枚举",L.NewIntEnum,"","枚举ID","枚举名称","请输入内容(比如:男,女)",""))})}ResultNum(){return f(this,null,function*(){return JSON.stringify([{No:"0",Name:"多行记录(集合查询)"},{No:"1",Name:"单行记录(实体查询)"}])})}GetCodeStruct(){return JSON.stringify([{No:"0",Name:"编号名称"},{No:"1",Name:"树结构"}])}GenerSorts(){return f(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(r,y,E,m,d){return f(this,null,function*(){if(r=="HelpIt"){alert("请在数据源里维护,操作手册.https://docs.qq.com/doc/DRG52QmlyeG1kSUJE");return}if(r=="Search"){const t=new x;if(t.No=m,(yield t.IsExits())==!0)return new n(S.Error,"编号["+m+"]已经存在.")}if(r=="Search.ResultNum"){const t=new x;t.No=this.RequestVal("tb2","Search"),t.Name=this.RequestVal("tb1","Search"),t.Remark=this.RequestVal("tb3","Search"),t.FK_SFDBSrc="local",t.ResultNum=E,t.SetPara("EnName","TS.FrmUI.SFSearchSQL"),yield t.Insert();const o=D.UrlEn("TS.FrmUI.SFSearchSQL",t.No);return new n(S.GoToUrl,o)}if(r=="Proc"){const t=new K;if(t.No=m,(yield t.IsExits())==!0)return new n(S.Error,"编号["+m+"]已经存在.");t.Name=E,t.FK_SFDBSrc="local",t.Remark=d,t.SetPara("EnName","TS.FrmUI.SFProcSQL"),yield t.Insert();const o=D.UrlEn("TS.FrmUI.SFProcSQL",t.No);return new n(S.GoToUrl,o)}if(r=="Enums"||r=="NewStrEnum"){const t=E,o=m;let s=d.trim();const a=new G;if(I.CCBPMRunModel==B.Single?a.No=o:a.No=I.OrgNo+"_"+o,a.EnumKey=o,(yield a.IsExits())===!0){Q.warning("枚举值已经存在"+o);return}if(a.Name=t,a.OrgNo=I.OrgNo,s=s.replaceAll("，",","),s=s.replaceAll("＠","@"),s=s.replaceAll("＝","="),r==="Enums"){if(!s.includes(",")&&!s.includes("@"))return new n(S.Error,"多个枚举值使用 , 或 @ 符号分开.");for(let N=0;N<20;N++)a.SetValByKey("Idx"+N,N);s.indexOf("@")==-1?s.split(",").forEach((h,u)=>{a.SetValByKey("Idx"+u,u),a.SetValByKey("Val"+u,h)}):V(s).forEach((h,u)=>{const[b,F]=h.split("=");a.SetValByKey("Idx"+u,b),a.SetValByKey("Val"+u,F)}),a.EnumType=0,a.CfgVal=s,a.SetPara("EnName","TS.FrmUI.SysEnumMainInt");try{yield a.Insert()}catch(N){yield a.Insert()}yield a.SaveDtls();const p=D.UrlEn("TS.FrmUI.SysEnumMainInt",a.No);return new n(S.GoToUrl,p)}if(r==="NewStrEnum"){if(s.indexOf(",")==-1)return new n(S.Error,"多个枚举值使用逗号分开.");if(s.indexOf("@")==-1){const N=s.split(",");let h="",u=-1;N.forEach(b=>{if(u++,b.indexOf("=")==-1)return new n(S.Error,"枚举键和枚举值使用等号连接.");const F=b.split("=");if(w.IsNullOrEmpty(F[0]))return new n(S.Error,"请填写枚举键.");if(w.IsNullOrEmpty(F[1]))return new n(S.Error,"请填写枚举值.");h+="@"+b,a.SetValByKey("Idx"+u,F[0]),a.SetValByKey("Val"+u,F[1])}),s=h}a.EnumType=1,a.EnumKey=o,a.Name=t,a.CfgVal=s,a.SetPara("EnName","TS.FrmUI.SysEnumMainString");try{yield a.Insert()}catch(N){yield a.Insert()}yield a.SaveDtls();const p=D.UrlEn("TS.FrmUI.SysEnumMainString",a.No);return new n(S.GoToUrl,p)}}const e=new C;if(e.Name=E,e.No=m,e.TableDesc=d,e.RDT=w.CurrentDateTime,r.includes(".")==!1&&(yield e.IsExits()))throw new Error("编号:"+e.No+"已存在.");if(r==="SFTable.CodeStruct"){e.Name=this.RequestVal("tb1","SFTable"),e.No=this.RequestVal("tb2","SFTable"),e.FK_SFDBSrc="local",e.DBSrcType="SysDict",e.DBType=0,e.FK_Val=e.No,e.CodeStruct=this.RequestVal("tb1","SFTable.CodeStruct"),e.CodeStruct==0?e.SetPara("EnName","TS.FrmUI.SFTableNoName"):e.SetPara("EnName","TS.FrmUI.SFTableTree"),yield e.Insert();const t=new R("BP.Sys.SFTable",e.No);yield t.Retrieve(),yield t.DoMethodReturnString("GenerDataOfJson");let o="";return o="/@/WF/Comm/En.vue?EnName="+e.GetParaString("EnName","")+"&PKVal="+e.No,new n(S.GoToUrl,o)}if(r==="EnTable.CodeStruct"){e.Name=this.RequestVal("tb1","EnTable"),e.No=this.RequestVal("tb2","EnTable"),e.FK_SFDBSrc="local",e.DBSrcType="EnTable",e.DBType=0,e.FK_Val=e.No,e.CodeStruct=this.RequestVal("tb1","EnTable.CodeStruct"),e.CodeStruct==0?e.SetPara("EnName","TS.FrmUI.EnTableNoName"):e.SetPara("EnName","TS.FrmUI.EnTableTree"),yield e.Insert();const t=new R("BP.Sys.SFTable",e.No);yield t.Retrieve(),yield t.DoMethodReturnString("CheckEnTable"),yield t.DoMethodReturnString("GenerDataOfJson");let o="";return o="/@/WF/Comm/En.vue?EnName="+e.GetParaString("EnName","")+"&PKVal="+e.No,new n(S.GoToUrl,o)}if(r=="SQL.Doc.CodeStruct"){e.Name=this.RequestVal("tb1","SQL"),e.No=this.RequestVal("tb2","SQL"),e.DBSrcType="SQL",e.CodeStruct=this.RequestVal("tb1","SQL.Doc.CodeStruct");let t="TS.FrmUI.SFTableSQLNoName";e.CodeStruct==1&&(t="TS.FrmUI.SFTableSQLTree"),e.SetPara("EnName",t),e.SelectStatement=this.RequestVal("tb1","SQL.Doc"),e.FK_SFDBSrc="local",e.FK_Val=e.No,e.SrcType=3,yield e.Insert();const o=D.UrlEn(t,e.No);return new n(S.GoToUrl,o)}r=="Handler.Doc"&&(e.Name=this.RequestVal("tb1","Handler"),e.No=this.RequestVal("tb2","Handler"),e.DBSrcType="Handler"),r=="JavaScript.Doc"&&(e.Name=this.RequestVal("tb1","JavaScript"),e.No=this.RequestVal("tb2","JavaScript"),e.DBSrcType="JavaScript");let l="";if(r==="Handler.Doc"&&(l="TS.FrmUI.SFTableHandler"),r==="JavaScript.Doc"&&(l="TS.FrmUI.SFTableJS"),e.SelectStatement=m,e.FK_SFDBSrc=E,e.FK_Val=e.No,l!==""){e.SetPara("EnName",l),e.SelectStatement=m,e.FK_SFDBSrc=E,e.FK_Val=e.No,yield e.Insert();const t="/@/WF/Comm/En.vue?EnName="+l+"&PKVal="+e.No;return new n(S.GoToUrl,t)}})}}export{k as GPN_Local};
