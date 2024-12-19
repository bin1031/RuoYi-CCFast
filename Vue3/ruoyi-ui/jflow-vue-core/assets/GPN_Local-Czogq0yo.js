var L=Object.defineProperty;var R=(T,m,a)=>m in T?L(T,m,{enumerable:!0,configurable:!0,writable:!0,value:a}):T[m]=a;var i=(T,m,a)=>R(T,typeof m!="symbol"?m+"":m,a);var d=(T,m,a)=>new Promise((f,N)=>{var c=l=>{try{e(a.next(l))}catch(t){N(t)}},D=l=>{try{e(a.throw(l))}catch(t){N(t)}},e=l=>l.done?f(l.value):Promise.resolve(l.value).then(c,D);e((a=a.apply(T,m)).next())});import{SFProcedure as P}from"./SFProcedure-BNI_n_Xy.js";import{S as _}from"./DBAccess-DrIh8LQs.js";import{SFTable as U}from"./SFTable-zVhdtbbM.js";import{GPN_Enum as b}from"./GPN_Enum-DYxhXlvl.js";import{SysEnumMain as B}from"./SysEnumMain-CBRSjXNh.js";import{bb as V,G as n,l as S,W as x,C,aM as Q,D as I,B as K}from"./entry/index-Bd4KPsjM-1734602840581.js";import{GloComm as w}from"./GloComm-DoqtT3fh.js";import{b as W}from"./antd-CqfG1Rgm.js";import"./SFDBSrc-CRJ9ALeC.js";import"./vue-CFLg8W-6.js";import"./SFPara-Ch4bj9lq.js";import"./MapAttr-CN-wlggi.js";import"./Events-D9tOL1Ad.js";import"./SFParaSln-ICs6jZvA.js";import"./SFColumn-DTWk1klX.js";import"./SysEnum-rScEBOcL.js";import"./FrmTrack-Ch93Yoqo.js";class re extends V{constructor(){super("GPN_Local");i(this,"HelpSearch",`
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
  `);this.PageTitle="新建"}Init(){return d(this,null,function*(){this.AddGroup("A","新建字典","icon-list"),this.TextBox2_NameNo("SFTableDict","内置字典表",this.SFTable,"SF_","字典ID","字典名称",""),this.SelectItemsByList("SFTableDict.CodeStruct","数据结构",this.SFTable,!1,this.GetCodeStruct()),this.TextBox2_NameNo("SQL","SQL查询字典表",this.SQL,"SQL_","字典ID","字典名称",""),this.TextArea("SQL.Doc","填写SQL",this.SQL_Doc,"查询SQL","SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'","查询语句"),this.SelectItemsByList("SQL.Doc.CodeStruct","数据结构",this.SFTable,!1,this.GetCodeStruct()),this.TextBox2_NameNo("Handler","微服务Handler字典表",this.Handler,"Handler_","字典ID","字典名称",""),this.TextSQL("Handler.Doc","填写内容",this.SQL_Doc,"查询SQL","SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'","查询语句"),this.TextBox2_NameNo("JavaScript","JavaScript字典表",this.JavaScript,"JS_","字典ID","字典名称",""),this.TextArea("JavaScript.Doc","填写方法名",this.SQL_Doc,"方法名"," MyDict() ","Javascript的方法名"),this.AddGroup("B","新建查询","Search"),this.TextBox3_NameNoNote("Search","创建查询",this.HelpSearch,"S","编号","名称","备注","我的查询"),this.SelectItemsByList("Search.ResultNum","记录行数",this.SFTable,!1,yield this.ResultNum()),this.AddIcon("icon-layers","Search"),this.AddGroup("C","新建过程","Procedure"),this.TextBox3_NameNoNote("Procedure","创建过程",this.HelpSearch,"S","编号","名称","备注","我的过程"),this.AddIcon("icon-options","Procedure"),this.AddGroup("D","新建枚举","icon-list"),this.TextBox3_NameNoNote("NewIntEnum","新建int类型枚举",b.NewIntEnum,"","枚举ID","枚举名称","请输入枚举值",""),this.TextBox3_NameNoNote("NewStrEnum","新建String类型枚举",b.NewStrEnum,"","枚举ID","枚举名称","请输入枚举值","")})}ResultNum(){return d(this,null,function*(){return JSON.stringify([{No:"0",Name:"单行记录"},{No:"1",Name:"多行记录"}])})}GetCodeStruct(){return JSON.stringify([{No:"0",Name:"编号名称"},{No:"1",Name:"树结构"}])}GenerSorts(){return d(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(a,f,N,c,D){return d(this,null,function*(){if(a=="Search"){const t=new _;if(t.No=c,(yield t.IsExits())==!0)return new n(S.Error,"编号["+c+"]已经存在.")}if(a=="Search.ResultNum"){const t=new _;t.No=this.RequestVal(c,"Search"),t.Name=this.RequestVal(N,"Search"),t.Remark=this.RequestVal(D,"Search"),t.FK_SFDBSrc="local",t.ResultNum=N,t.SetPara("EnName","TS.FrmUI.SFSearchSQL"),yield t.Insert();const s=w.UrlEn("TS.FrmUI.SFSearchSQL",t.No);return new n(S.GoToUrl,s)}if(a=="Procedure"){const t=new P;if(t.No=c,(yield t.IsExits())==!0)return new n(S.Error,"编号["+c+"]已经存在.");t.Name=N,t.FK_SFDBSrc="local",t.Remark=D,t.SetPara("EnName","TS.FrmUI.SFProcedureSQL"),yield t.Insert();const s=w.UrlEn("TS.FrmUI.SFProcedureSQL",t.No);return new n(S.GoToUrl,s)}if(a=="NewIntEnum"||a=="NewStrEnum"){const t=N,s=c;let o=D.trim();const r=new B;if(x.CCBPMRunModel==C.Single?r.No=s:r.No=x.OrgNo+"_"+s,r.EnumKey=s,(yield r.IsExits())===!0){W.warning("枚举值已经存在"+s);return}if(r.Name=t,r.OrgNo=x.OrgNo,o=o.replaceAll("，",","),o=o.replaceAll("＠","@"),o=o.replaceAll("＝","="),a==="NewIntEnum"){if(!o.includes(",")&&!o.includes("@"))return new n(S.Error,"多个枚举值使用 , 或 @ 符号分开.");for(let u=0;u<20;u++)r.SetValByKey("Idx"+u,u);o.indexOf("@")==-1?o.split(",").forEach((h,E)=>{r.SetValByKey("Idx"+E,E),r.SetValByKey("Val"+E,h)}):Q(o).forEach((h,E)=>{const[F,p]=h.split("=");r.SetValByKey("Idx"+E,F),r.SetValByKey("Val"+E,p)}),r.EnumType=0,r.CfgVal=o,r.SetPara("EnName","TS.FrmUI.SysEnumMainInt");try{yield r.Insert()}catch(u){yield r.Insert()}yield r.SaveDtls();const y="/@/WF/Comm/En.vue?EnName=TS.FrmUI.SysEnumMainInt&PKVal="+r.No;return new n(S.GoToUrl,y)}if(a==="NewStrEnum"){if(o.indexOf(",")==-1)return new n(S.Error,"多个枚举值使用逗号分开.");if(o.indexOf("@")==-1){const u=o.split(",");let h="",E=-1;u.forEach(F=>{if(E++,F.indexOf("=")==-1)return new n(S.Error,"枚举键和枚举值使用等号连接.");const p=F.split("=");if(I.IsNullOrEmpty(p[0]))return new n(S.Error,"请填写枚举键.");if(I.IsNullOrEmpty(p[1]))return new n(S.Error,"请填写枚举值.");h+="@"+F,r.SetValByKey("Idx"+E,p[0]),r.SetValByKey("Val"+E,p[1])}),o=h}r.EnumType=1,r.EnumKey=s,r.Name=t,r.CfgVal=o,r.SetPara("EnName","TS.FrmUI.SysEnumMainString");try{yield r.Insert()}catch(u){yield r.Insert()}yield r.SaveDtls();const y="/@/WF/Comm/En.vue?EnName=TS.FrmUI.SysEnumMainString&PKVal="+r.No;return new n(S.GoToUrl,y)}}const e=new U;if(e.Name=N,e.No=c,e.TableDesc=D,e.RDT=I.CurrentDateTime,a.includes(".")==!1&&(yield e.IsExits()))throw new Error("编号:"+e.No+"已存在.");if(a==="SFTableDict.CodeStruct"){e.Name=this.RequestVal("tb1","SFTableDict"),e.No=this.RequestVal("tb2","SFTableDict"),e.FK_SFDBSrc="local",e.DBSrcType="SysDict",e.DBType=0,e.FK_Val=e.No,e.CodeStruct=this.RequestVal("tb1","SFTableDict.CodeStruct"),e.CodeStruct==0?e.SetPara("EnName","TS.FrmUI.SFTableDictNoName"):e.SetPara("EnName","TS.FrmUI.SFTableDictTree"),yield e.Insert();const t=new K("BP.Sys.SFTable",e.No);yield t.Retrieve(),yield t.DoMethodReturnString("GenerDataOfJson");let s="";return s="/@/WF/Comm/En.vue?EnName="+e.GetParaString("EnName","")+"&PKVal="+e.No,new n(S.GoToUrl,s)}if(a=="SQL.Doc.CodeStruct"){e.Name=this.RequestVal("tb1","SQL"),e.No=this.RequestVal("tb2","SQL"),e.DBSrcType="SQL",e.CodeStruct=this.RequestVal("tb1","SQL.Doc.CodeStruct");let t="TS.FrmUI.SFTableSQLNoName";e.CodeStruct==1&&(t="TS.FrmUI.SFTableSQLTree"),e.SetPara("EnName",t),e.SelectStatement=this.RequestVal("tb1","SQL.Doc"),e.FK_SFDBSrc="local",e.FK_Val=e.No,e.SrcType=3,yield e.Insert();const s=w.UrlEn(t,e.No);return new n(S.GoToUrl,s)}a=="Handler.Doc"&&(e.Name=this.RequestVal("tb1","Handler"),e.No=this.RequestVal("tb2","Handler"),e.DBSrcType="Handler"),a=="JavaScript.Doc"&&(e.Name=this.RequestVal("tb1","JavaScript"),e.No=this.RequestVal("tb2","JavaScript"),e.DBSrcType="JavaScript");let l="";if(a==="Handler.Doc"&&(l="TS.FrmUI.SFTableHandler"),a==="JavaScript.Doc"&&(l="TS.FrmUI.SFTableJS"),e.SelectStatement=c,e.FK_SFDBSrc=N,e.FK_Val=e.No,l!==""){e.SetPara("EnName",l),e.SelectStatement=c,e.FK_SFDBSrc=N,e.FK_Val=e.No,yield e.Insert();const t="/@/WF/Comm/En.vue?EnName="+l+"&PKVal="+e.No;return new n(S.GoToUrl,t)}})}}export{re as GPN_Local};
