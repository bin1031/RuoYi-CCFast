var I=Object.defineProperty;var x=(a,s,e)=>s in a?I(a,s,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[s]=e;var l=(a,s,e)=>(x(a,typeof s!="symbol"?s+"":s,e),e);var m=(a,s,e)=>new Promise((o,r)=>{var c=t=>{try{S(e.next(t))}catch(i){r(i)}},f=t=>{try{S(e.throw(t))}catch(i){r(i)}},S=t=>t.done?o(t.value):Promise.resolve(t.value).then(c,f);S((e=e.apply(a,s)).next())});import{SyncData as B}from"./SyncData-DN-omdok.js";import{SyncDataField as N}from"./SyncDataField-DtUgp6sK.js";import{PageBaseGroupNew as h,GPNReturnObj as P,GPNReturnType as p}from"./PageBaseGroupNew-CKe3hy1Y.js";import w from"./BSEntity-BTZV6UXd.js";import{GloComm as A}from"./GloComm-DfQApfOM.js";import{Flow as O}from"./Flow-BepmKY5u.js";import"./UAC-CJnUDkUl.js";import"./entry/index-BPOj_xeY-1710129341684.js";import"./vue-B0MSvQD-.js";import"./antd-VpienqVS.js";import"./Map-CLwG4W0y.js";import"./Attrs-dcm49MEw.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-C5GXGwio.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-8n-EjYlj.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-pupUsr-v.js";import"./RefMethod-CMdZNb9i.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-CR_tcwpR.js";import"./EnMapExt-MUEw1q_z.js";import"./EntityMyPK-BnqUziEV.js";import"./Entities-DavnJT3l.js";import"./DBAccess--t_dwML8.js";import"./Group-D-E0jV6Y.js";import"./Page-VNcEBa-D.js";import"./EnumLab-mdeofZu2.js";import"./FrmTrack-Dr9CQKlX.js";import"./EntityNoName-EBlid65I.js";class at extends h{constructor(){super("GPN_SyncData");l(this,"APIOfSystem",`
  #### 帮助
  - 选择同步模式: ccbpm提供了三种同步模式.
  - 请仔细阅读每种模式.
  #### 同步到数据源
  - 选择一个数据源,如果列表里没有就配置一个数据源.
  - 选择要同步的表
  - 之后流程字段与表字段的同步关系.
  #### 同步到自定义的API
  - 输入一个API 地址.
  - 系统就会把流程运行的数据同步到这个地址里面去.
  #### 同步到内置的API
  - 系统提供一个内置的API接口，按照设置的同步时间点,系统就会数据写入到这个接口里面去.
  - 您可以重写这个接口，把后把数据写入到指定的位置.
  `);l(this,"APIOfSelf",`
  #### 帮助
  - 请输入API地址.
  - 格式为: http://xxx.xxx.xxxx
  #### 写入数据说明.
  - 系统会把流程的主表数据形成一个JSON传入到您的接口里.
  - 您需要接收这个JSON数据实体来处理它.
`);l(this,"DBSrc",`
  #### 帮助
  - 数据源：就是链接数据库的工具.
  - 如果没有您的数据源，需要在系统管理里创建一个数据源.
`);l(this,"DBSrcTable",`
  #### 帮助
  - 选择要同步数据的表.
  - 注意不能选择视图
  - 完成之后就需要设置字段的同步对应关系.

`);this.PageTitle="新建数据同步",this.ForEntityClassID="TS.AttrFlow.SyncData"}Init(){return m(this,null,function*(){this.AddGroup("A","新建数据同步"),this.AddBlank("APIOfSystem","同步到内置的API接口",this.APIOfSystem),this.TextBox1_Name("APIOfSelf","同步到API接口",this.APIOfSelf,"输入API","http://xxx.xxx.xxx.xxx","输入的SQL返回"),this.SelectItemsByList("DBSrc","同步到数据源",this.DBSrc,!1," SELECT No,Name FROM Sys_SFDBSrc "),this.SelectItemsByList("DBSrc.Table","选择同步的表",this.DBSrcTable,!1,this.DBSrc_GenerTables);const o=new O;o.No=this.RefPKVal,yield o.Retrieve();const r=`SELECT KeyOfEn as No, Name FROM Sys_MapAttr WHERE FK_MapData='${o.PTableMapDataNo}' `;this.SelectItemsByList("DBSrc.Table.Fields","选择同步的字段",this.DBSrcTable,!0,r),this.AddGroup("B","数据源管理"),this.AddBlank("AdminDBSrc","数据源维护",""),this.AddBlank("AdminDBSrc.ToUrl","修改","")})}GenerSorts(){return m(this,null,function*(){return Promise.resolve([])})}DBSrc_GenerTables(){return m(this,null,function*(){const e=this.RequestVal("tb1","DBSrc"),o=new w("BP.Sys.SFDBSrc");o.No=e,yield o.Retrieve();const r=yield o.DoMethodReturnJSON("GetTablesJSON");return JSON.stringify(r)})}Save_TextBox_X(e,o,r,c,f){return m(this,null,function*(){if(e=="AdminDBSrc"||e=="AdminDBSrc.ToUrl"){const t="/@/WF/Comm/Search.vue?EnName=TS.Sys.SFDBSrc";return new P(p.GoToUrl,t)}const S=this.RequestVal("RefPKVal");if(r==="APIOfSystem"){const t=new B;t.FlowNo=S,t.SyncType="APIOfSystem",t.SyncTypeT="系统内置的API",t.Note=r+c,t.DBSrc=r,t.SetPara("EnName","TS.AttrFlow.SyncDataByAPI"),yield t.Insert();const i="/@/WF/Comm/En.vue?EnName="+t.GetParaString("EnName","")+"&PKVal="+t.MyPK;return new P(p.GoToUrl,i)}if(e==="APIOfSelf"){const t=new B;t.FlowNo=S,t.SyncType="APIOfSelf",t.SyncTypeT="APIOfSelf",t.Note=r+c,t.DBSrc=r,t.SetPara("EnName","TS.AttrFlow.SyncDataByAPI"),yield t.Insert();const i=A.UrlEnOnly(t.GetParaString("EnName",""),t.MyPK);return new P(p.GoToUrl,i)}if(e!=="DBSrc"){if(e==="DBSrc.Table.Fields"){const t=new B;t.FlowNo=S,t.SyncType="DBSrc",t.SyncTypeT="数据源",t.Note=this.RequestVal("tb1","DBSrc"),t.DBSrc=this.RequestVal("tb2","DBSrc"),t.Src=this.RequestVal("tb1","DBSrc"),t.SetPara("EnName","TS.AttrFlow.SyncDataByDBSrc"),t.PTable=this.RequestVal("tb1","DBSrc.Table"),yield t.Insert();const i=r.split(","),T=c.split(","),n=new N;for(let y=0;y<i.length;y++){const D=i[y];n.MyPK=t.PKVal+"_"+D,(yield n.IsExits())!=!0&&(n.RefPKVal=t.PKVal,n.AttrKey=D,n.AttrName=T[y],n.AttrType=1,n.IsSync=!0,n.FlowNo=this.RefPKVal,yield n.Insert())}const u=A.UrlEnOnly(t.GetParaString("EnName",""),t.MyPK);return new P(p.GoToUrl,u)}alert("没有判断的页面类型:["+e+"]")}})}}export{at as GPN_SyncData};
