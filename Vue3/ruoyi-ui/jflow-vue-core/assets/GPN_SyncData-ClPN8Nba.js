var I=Object.defineProperty;var x=(i,s,e)=>s in i?I(i,s,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[s]=e;var l=(i,s,e)=>(x(i,typeof s!="symbol"?s+"":s,e),e);var m=(i,s,e)=>new Promise((n,r)=>{var c=t=>{try{S(e.next(t))}catch(o){r(o)}},f=t=>{try{S(e.throw(t))}catch(o){r(o)}},S=t=>t.done?n(t.value):Promise.resolve(t.value).then(c,f);S((e=e.apply(i,s)).next())});import{SyncData as p}from"./SyncData-CJpsTKWN.js";import{SyncDataField as N}from"./SyncDataField-CxghpaQA.js";import{PageBaseGroupNew as h,GPNReturnObj as P,GPNReturnType as B}from"./PageBaseGroupNew-C1f2Dqas.js";import w from"./BSEntity-BjZ0MsOq.js";import{GloComm as A}from"./GloComm-DbmZApo7.js";import{Flow as O}from"./Flow-BNdN0sVk.js";import"./UAC-BLq0l7mQ.js";import"./entry/index-BSHCvnYS-1715227668914.js";import"./vue-BELWaG5H.js";import"./antd-CNeq-Lum.js";import"./Map-DaJJGl-W.js";import"./Attrs-B3EJItRE.js";import"./EnumLab-ouq2Z18k.js";import"./Attr-5-n6SgZE.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-BCt6vpgE.js";import"./EnMapExt-DiN_7kQJ.js";import"./EntityMyPK-CjrjYcEL.js";import"./Entities-CcpKESzn.js";import"./EntityNoName-0NWMTgM7.js";import"./Events-D9tOL1Ad.js";import"./DBAccess-Doz6vvk5.js";import"./Group-D-E0jV6Y.js";import"./Page-BJaEdL3h.js";import"./EnumLab-mdeofZu2.js";import"./FrmTrack-BN2ze9dg.js";class st extends h{constructor(){super("GPN_SyncData");l(this,"APIOfSystem",`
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

`);this.PageTitle="新建数据同步",this.ForEntityClassID="TS.AttrFlow.SyncData"}Init(){return m(this,null,function*(){this.AddGroup("A","新建数据同步"),this.AddBlank("APIOfSystem","同步到内置的API接口",this.APIOfSystem),this.TextBox1_Name("APIOfSelf","同步到API接口",this.APIOfSelf,"输入API","http://xxx.xxx.xxx.xxx","输入的SQL返回"),this.SelectItemsByList("DBSrc","同步到数据源",this.DBSrc,!1," SELECT No,Name FROM Sys_SFDBSrc "),this.SelectItemsByList("DBSrc.Table","选择同步的表",this.DBSrcTable,!1,this.DBSrc_GenerTables);const n=new O;n.No=this.RefPKVal,yield n.Retrieve();const r=`SELECT KeyOfEn as No, Name FROM Sys_MapAttr WHERE FK_MapData='${n.PTableMapDataNo}' `;this.SelectItemsByList("DBSrc.Table.Fields","选择同步的字段",this.DBSrcTable,!0,r),this.AddGroup("B","数据源管理"),this.AddBlank("AdminDBSrc","数据源维护",""),this.AddBlank("AdminDBSrc.ToUrl","修改","")})}GenerSorts(){return m(this,null,function*(){return Promise.resolve([])})}DBSrc_GenerTables(){return m(this,null,function*(){const e=this.RequestVal("tb1","DBSrc"),n=new w("BP.Sys.SFDBSrc");n.No=e,yield n.Retrieve();const r=yield n.DoMethodReturnJSON("GetTablesJSON");return JSON.stringify(r)})}Save_TextBox_X(e,n,r,c,f){return m(this,null,function*(){if(e=="AdminDBSrc"||e=="AdminDBSrc.ToUrl"){const t="/@/WF/Comm/Search.vue?EnName=TS.Sys.SFDBSrc";return new P(B.GoToUrl,t)}const S=this.RequestVal("RefPKVal");if(r==="APIOfSystem"){const t=new p;t.FlowNo=S,t.SyncType="APIOfSystem",t.SyncTypeT="系统内置的API",t.Note=r+c,t.DBSrc=r,t.SetPara("EnName","TS.AttrFlow.SyncDataByAPI"),yield t.Insert();const o="/@/WF/Comm/En.vue?EnName="+t.GetParaString("EnName","")+"&PKVal="+t.MyPK;return new P(B.GoToUrl,o)}if(e==="APIOfSelf"){const t=new p;t.FlowNo=S,t.SyncType="APIOfSelf",t.SyncTypeT="APIOfSelf",t.Note=r+c,t.DBSrc=r,t.SetPara("EnName","TS.AttrFlow.SyncDataByAPI"),yield t.Insert();const o=A.UrlEnOnly(t.GetParaString("EnName",""),t.MyPK);return new P(B.GoToUrl,o)}if(e!=="DBSrc"){if(e==="DBSrc.Table.Fields"){const t=new p;t.FlowNo=S,t.SyncType="DBSrc",t.SyncTypeT="数据源",t.Note=this.RequestVal("tb1","DBSrc"),t.DBSrc=this.RequestVal("tb2","DBSrc"),t.Src=this.RequestVal("tb1","DBSrc"),t.SetPara("EnName","TS.AttrFlow.SyncDataByDBSrc"),t.PTable=this.RequestVal("tb1","DBSrc.Table"),yield t.Insert();const o=r.split(","),T=c.split(","),a=new N;for(let y=0;y<o.length;y++){const D=o[y];a.MyPK=t.PKVal+"_"+D,(yield a.IsExits())!=!0&&(a.RefPKVal=t.PKVal,a.AttrKey=D,a.AttrName=T[y],a.AttrType=1,a.IsSync=!0,a.FlowNo=this.RefPKVal,yield a.Insert())}const u=A.UrlEnOnly(t.GetParaString("EnName",""),t.MyPK);return new P(B.GoToUrl,u)}alert("没有判断的页面类型:["+e+"]")}})}}export{st as GPN_SyncData};
