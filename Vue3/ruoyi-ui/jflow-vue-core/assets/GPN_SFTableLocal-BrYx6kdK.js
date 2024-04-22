var T=Object.defineProperty;var b=(S,i,t)=>i in S?T(S,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):S[i]=t;var a=(S,i,t)=>(b(S,typeof i!="symbol"?i+"":i,t),t);var N=(S,i,t)=>new Promise((m,s)=>{var c=r=>{try{e(t.next(r))}catch(o){s(o)}},n=r=>{try{e(t.throw(r))}catch(o){s(o)}},e=r=>r.done?m(r.value):Promise.resolve(r.value).then(c,n);e((t=t.apply(S,i)).next())});import{S as F}from"./Map-DTegMGFL.js";import{D as u}from"./entry/index-Cd3mirsX-1713775451301.js";import{PageBaseGroupNew as E,GPNReturnObj as p,GPNReturnType as D}from"./PageBaseGroupNew-C98cbsB7.js";import d from"./BSEntity-CuNDulLz.js";import{GloComm as _}from"./GloComm-DQKIee4q.js";import"./Attrs-DIeNkkQx.js";import"./EnumLab-ouq2Z18k.js";import"./Attr-DaPlIJbU.js";import"./vue-D_JyjWda.js";import"./antd-C_yzycpo.js";import"./Config-DX-PNn_l.js";import"./UAC-Bf0Kp6Qe.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D18E1nqa.js";import"./EnMapExt-BqT6MgMp.js";import"./EntityMyPK-CpIVflHZ.js";import"./Entities-CpXplQzw.js";import"./EntityNoName-VgCDnIhS.js";import"./Events-D9tOL1Ad.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";import"./FrmTrack-Dgf7qntE.js";import"./DBAccess-DA3mfcIE.js";class X extends E{constructor(){super("GPN_SFTableLocal");a(this,"WebApi_Url",`
  #### 帮助
   - 请输入路径参数.
   - 仅仅输入主机端口号后面的部分.
   - 比如: /xxxx.do
  `);a(this,"SrcHelp",`
  #### 帮助
   - 请选择数据源，如果没有，请新建数据源.
   - 
  `);a(this,"SFTable",`
  #### 帮助
   - 内置字典表,比如: 省份，片区、城市、税种，税目
   - 内置字典表，是自己可以维护的表.
   - 存储在 Sys_SFTableDtl 表里. 
   - 用户可以通过ccfrom自己定义，自己维护的基础数据.
  `);a(this,"Handler",`
  #### 帮助
   - 优点:格式灵活,展现效果随心所欲.
   - 适用于:效果
   #### lisdxcx
  `);a(this,"SQL",`
  #### 帮助
   - 设置一个SQL语句从数据源中查询出来.
   - 支持ccbpm的表达式. @WebUser.No 当前用户编号， @WebUser.Name 登录名称， @WebUser.DeptNo 登录人所在部门.
   #### DEMO
   - 本部门的人员.
   - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 我的下级部门
   - SELECT No,Name FROM Port_Dept WHERE PartentNo='@WebUser.DeptNo'
xxx      
  `);a(this,"SQL_Doc",`
  #### 帮助
   - 设置一个SQL语句从数据源中查询出来.
   - 支持ccbpm的表达式. @WebUser.No 当前用户编号， @WebUser.Name 登录名称， @WebUser.DeptNo 登录人所在部门.
   #### DEMO
   - 本部门的人员.
   - SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'
   - 我的下级部门
   - SELECT No,Name FROM Port_Dept WHERE PartentNo='@WebUser.DeptNo'
xxx      
  `);a(this,"JavaScript",`
    #### 帮助
     - 暂无
     #### lisdxcx
     function Xxx()
     {
        
     }
xxx      
    `);a(this,"WebApi",`
  #### 帮助
   - 调用服务获得数据.
    
  `);a(this,"WebApi_Doc",`
  #### 帮助
  - 调用服务获得数据.
    
  `);a(this,"Docs1",`
  #### 帮助 
  - 暂无
  `);a(this,"Docs2",`
  #### 帮助
  - 暂无
    
  `);a(this,"Docs4",`
  #### 帮助
  - 填写格式: 枚举值,枚举标签; 
  - 例如: ty,团员;dy=党员;qz,群众; 
  - 系统解析为: ty是团员, dy是党员, qz是群众.

  #### 数据存储.
  - string类型的枚举也称为标记枚举,字母存储一个列,标签存储一个列.
  - 在表单里字段是abc,那系统就会自动创建一个影子字段 abcT.
  - abc字段存储的是标记, abcT存储的是标签.
  `);this.PageTitle="新建字典"}Init(){this.AddGroup("A","新建本机字典"),this.TextBox2_NameNo("SFTableDict","内置字典表",this.SFTable,"SF_","字典ID","字典名称",""),this.SelectItemsByList("SFTableDict.CodeStruct","数据结构",this.SFTable,!1,this.GetCodeStruct()),this.TextBox2_NameNo("SQL","SQL查询字典表",this.SQL,"SQL_","字典ID","字典名称",""),this.TextArea("SQL.Doc","填写SQL",this.SQL_Doc,"查询SQL","SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'","查询语句"),this.SelectItemsByList("SQL.Doc.CodeStruct","数据结构",this.SFTable,!1,this.GetCodeStruct()),this.TextBox2_NameNo("Handler","微服务Handler字典表",this.Handler,"Handler_","字典ID","字典名称",""),this.TextSQL("Handler.Doc","填写内容",this.SQL_Doc,"查询SQL","SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'","查询语句"),this.TextBox2_NameNo("JavaScript","JavaScript字典表",this.JavaScript,"JS_","字典ID","字典名称",""),this.TextArea("JavaScript.Doc","填写方法名",this.SQL_Doc,"方法名"," MyDict() ","Javascript的方法名")}GetCodeStruct(){return JSON.stringify([{No:"0",Name:"编号名称"},{No:"1",Name:"树结构"}])}GenerSorts(){return N(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,m,s,c,n){return N(this,null,function*(){const e=new F;if(e.Name=s,e.No=c,e.TableDesc=n,e.RDT=u.CurrentDateTime,t.includes(".")==!1&&(yield e.IsExits()))throw new Error("编号:"+e.No+"已存在.");if(t==="SFTableDict.CodeStruct"){e.Name=this.RequestVal("tb1","SFTableDict"),e.No=this.RequestVal("tb2","SFTableDict"),e.FK_SFDBSrc="local",e.DBSrcType="SysDict",e.DBType=0,e.FK_Val=e.No,e.CodeStruct=this.RequestVal("tb1","SFTableDict.CodeStruct"),e.CodeStruct==0?e.SetPara("EnName","TS.FrmUI.SFTableDictNoName"):e.SetPara("EnName","TS.FrmUI.SFTableDictTree"),yield e.Insert();const o=new d("BP.Sys.SFTable",e.No);yield o.Retrieve(),yield o.DoMethodReturnString("GenerDataOfJson");let l="";return l="/@/WF/Comm/En.vue?EnName="+e.GetParaString("EnName","")+"&PKVal="+e.No,new p(D.GoToUrl,l)}if(t=="SQL.Doc.CodeStruct"){e.Name=this.RequestVal("tb1","SQL"),e.No=this.RequestVal("tb2","SQL"),e.DBSrcType="SQL",e.CodeStruct=this.RequestVal("tb1","SQL.Doc.CodeStruct");let o="TS.FrmUI.SFTableSQLNoName";e.CodeStruct==1&&(o="TS.FrmUI.SFTableSQLTree"),e.SetPara("EnName",o),e.SelectStatement=this.RequestVal("tb1","SQL.Doc"),e.FK_SFDBSrc="local",e.FK_Val=e.No,yield e.Insert();const l=_.UrlEn(o,e.No);return new p(D.GoToUrl,l)}t=="Handler.Doc"&&(e.Name=this.RequestVal("tb1","Handler"),e.No=this.RequestVal("tb2","Handler"),e.DBSrcType="Handler"),t=="JavaScript.Doc"&&(e.Name=this.RequestVal("tb1","JavaScript"),e.No=this.RequestVal("tb2","JavaScript"),e.DBSrcType="JavaScript");let r="";if(t==="Handler.Doc"&&(r="TS.FrmUI.SFTableHandler"),t==="JavaScript.Doc"&&(r="TS.FrmUI.SFTableJS"),e.SelectStatement=c,e.FK_SFDBSrc=s,e.FK_Val=e.No,r!==""){e.SetPara("EnName",r),e.SelectStatement=c,e.FK_SFDBSrc=s,e.FK_Val=e.No,yield e.Insert();const o="/@/WF/Comm/En.vue?EnName="+r+"&PKVal="+e.No;return new p(D.GoToUrl,o)}})}}export{X as GPN_SFTableLocal};
