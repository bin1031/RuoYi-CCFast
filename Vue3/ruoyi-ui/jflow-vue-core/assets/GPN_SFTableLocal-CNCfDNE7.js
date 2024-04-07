var T=Object.defineProperty;var b=(S,i,e)=>i in S?T(S,i,{enumerable:!0,configurable:!0,writable:!0,value:e}):S[i]=e;var o=(S,i,e)=>(b(S,typeof i!="symbol"?i+"":i,e),e);var p=(S,i,e)=>new Promise((l,s)=>{var c=r=>{try{t(e.next(r))}catch(a){s(a)}},n=r=>{try{t(e.throw(r))}catch(a){s(a)}},t=r=>r.done?l(r.value):Promise.resolve(r.value).then(c,n);t((e=e.apply(S,i)).next())});import{SFTable as F}from"./SFTable-CgYldYQk.js";import{D as u}from"./DataType-DpTs4Ny-.js";import{PageBaseGroupNew as E,GPNReturnObj as N,GPNReturnType as D}from"./PageBaseGroupNew-_TgO8CbL.js";import d from"./BSEntity-Bv1K2Onq.js";import{GloComm as _}from"./GloComm-CJkZNLHr.js";import"./UAC-DLBlKWjS.js";import"./entry/index-BvRMAq0p-1712492094059.js";import"./vue-D_JyjWda.js";import"./antd-DOCjsV4W.js";import"./Map-BkyVcPMS.js";import"./Attrs-W9NDTQLV.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-DYBneIdb.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-N-n8JtmH.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./RefMethod-D-Xns3Pa.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Dka5PQlu.js";import"./EnMapExt-BT0shwX0.js";import"./EntityNoName-C09S8NE-.js";import"./Entities-4-e8iIgz.js";import"./SFDBSrc-CKRtQrV8.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";import"./FrmTrack-JKCjHXSu.js";import"./DBAccess-D5vxlfsn.js";import"./EntityMyPK-D0wMUuTS.js";class et extends E{constructor(){super("GPN_SFTableLocal");o(this,"WebApi_Url",`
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
  `);this.PageTitle="新建字典"}Init(){this.AddGroup("A","数据源类型"),this.TextBox2_NameNo("SFTableDict","内置字典表",this.SFTable,"SF_","字典ID","字典名称",""),this.SelectItemsByList("SFTableDict.CodeStruct","数据结构",this.SFTable,!1,this.GetCodeStruct()),this.TextBox2_NameNo("SQL","SQL查询字典表",this.SQL,"SQL_","字典ID","字典名称",""),this.TextArea("SQL.Doc","填写SQL",this.SQL_Doc,"查询SQL","SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'","查询语句"),this.SelectItemsByList("SQL.Doc.CodeStruct","数据结构",this.SFTable,!1,this.GetCodeStruct()),this.TextBox2_NameNo("Handler","微服务Handler字典表",this.Handler,"Handler_","字典ID","字典名称",""),this.TextSQL("Handler.Doc","填写内容",this.SQL_Doc,"查询SQL","SELECT No,Name FROM Port_Emp WHERE FK_Dept='@WebUser.DeptNo'","查询语句"),this.TextBox2_NameNo("JavaScript","JavaScript字典表",this.JavaScript,"JS_","字典ID","字典名称",""),this.TextArea("JavaScript.Doc","填写方法名",this.SQL_Doc,"方法名"," MyDict() ","Javascript的方法名")}GetCodeStruct(){return JSON.stringify([{No:"0",Name:"编号名称"},{No:"1",Name:"树结构"}])}GenerSorts(){return p(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,l,s,c,n){return p(this,null,function*(){const t=new F;if(t.Name=s,t.No=c,t.TableDesc=n,t.RDT=u.CurrentDateTime,e.includes(".")==!1&&(yield t.IsExits()))throw new Error("编号:"+t.No+"已存在.");if(e==="SFTableDict.CodeStruct"){t.Name=this.RequestVal("tb1","SFTableDict"),t.No=this.RequestVal("tb2","SFTableDict"),t.FK_SFDBSrc="local",t.DBSrcType="SysDict",t.DBType=0,t.FK_Val=t.No,t.CodeStruct=this.RequestVal("tb1","SFTableDict.CodeStruct"),t.CodeStruct==0?t.SetPara("EnName","TS.FrmUI.SFTableDictNoName"):t.SetPara("EnName","TS.FrmUI.SFTableDictTree"),yield t.Insert();const a=new d("BP.Sys.SFTable",t.No);yield a.Retrieve(),yield a.DoMethodReturnString("GenerDataOfJson");let m="";return m="/@/WF/Comm/En.vue?EnName="+t.GetParaString("EnName","")+"&PKVal="+t.No,new N(D.GoToUrl,m)}if(e=="SQL.Doc.CodeStruct"){t.Name=this.RequestVal("tb1","SQL"),t.No=this.RequestVal("tb2","SQL"),t.DBSrcType="SQL",t.CodeStruct=this.RequestVal("tb1","SQL.Doc.CodeStruct");let a="TS.FrmUI.SFTableSQLNoName";t.CodeStruct==1&&(a="TS.FrmUI.SFTableSQLTree"),t.SetPara("EnName",a),t.SelectStatement=this.RequestVal("tb1","SQL.Doc"),t.FK_SFDBSrc="local",t.FK_Val=t.No,yield t.Insert();const m=_.UrlEn(a,t.No);return new N(D.GoToUrl,m)}e=="Handler.Doc"&&(t.Name=this.RequestVal("tb1","Handler"),t.No=this.RequestVal("tb2","Handler"),t.DBSrcType="Handler"),e=="JavaScript.Doc"&&(t.Name=this.RequestVal("tb1","JavaScript"),t.No=this.RequestVal("tb2","JavaScript"),t.DBSrcType="JavaScript");let r="";if(e==="Handler.Doc"&&(r="TS.FrmUI.SFTableHandler"),e==="JavaScript.Doc"&&(r="TS.FrmUI.SFTableJS"),t.SelectStatement=c,t.FK_SFDBSrc=s,t.FK_Val=t.No,r!==""){t.SetPara("EnName",r),t.SelectStatement=c,t.FK_SFDBSrc=s,t.FK_Val=t.No,yield t.Insert();const a="/@/WF/Comm/En.vue?EnName="+r+"&PKVal="+t.No;return new N(D.GoToUrl,a)}})}}export{et as GPN_SFTableLocal};
