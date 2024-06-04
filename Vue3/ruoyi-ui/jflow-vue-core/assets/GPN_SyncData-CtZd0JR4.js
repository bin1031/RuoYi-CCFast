var x=Object.defineProperty;var N=(o,s,e)=>s in o?x(o,s,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[s]=e;var l=(o,s,e)=>(N(o,typeof s!="symbol"?s+"":s,e),e);var y=(o,s,e)=>new Promise((a,r)=>{var i=t=>{try{c(e.next(t))}catch(n){r(n)}},D=t=>{try{c(e.throw(t))}catch(n){r(n)}},c=t=>t.done?a(t.value):Promise.resolve(t.value).then(i,D);c((e=e.apply(o,s)).next())});import{SyncData as f}from"./SyncData-CXVxJlg-.js";import{SyncDataField as h}from"./SyncDataField-CEd-MIKA.js";import{aX as w,aB as p,aq as m,ar as B}from"./entry/index-DWGGoYRS-1717460562400.js";import{GloComm as T}from"./GloComm-B8Kshjnl.js";import{Flow as O}from"./Flow-o0ORj8hh.js";import"./DBAccess-Ddd0_14Y.js";import"./antd-CAq2h-hM.js";import"./vue-BELWaG5H.js";import"./FrmTrack-mZPJJXjQ.js";class L extends w{constructor(){super("GPN_SyncData");l(this,"APIOfSystem",`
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

`);this.PageTitle="新建数据同步",this.ForEntityClassID="TS.AttrFlow.SyncData"}Init(){return y(this,null,function*(){this.AddGroup("A","新建数据同步"),this.AddBlank("APIOfSystem","同步到内置的API接口",this.APIOfSystem),this.TextBox1_Name("APIOfSelf","同步到API接口",this.APIOfSelf,"输入API","http://xxx.xxx.xxx.xxx","输入的SQL返回"),this.SelectItemsByList("DBSrc","同步到数据源",this.DBSrc,!1," SELECT No,Name FROM Sys_SFDBSrc "),this.SelectItemsByList("DBSrc.Table","选择同步的表",this.DBSrcTable,!1,this.DBSrc_GenerTables);const a=new O;a.No=this.RefPKVal,yield a.Retrieve();const r=`SELECT KeyOfEn as No, Name FROM Sys_MapAttr WHERE FK_MapData='${a.PTableMapDataNo}' `;this.SelectItemsByList("DBSrc.Table.Fields","选择同步的字段",this.DBSrcTable,!0,r),this.AddGroup("B","数据源管理"),this.AddBlank("AdminDBSrc","数据源维护",""),this.AddBlank("AdminDBSrc.ToUrl","修改","")})}GenerSorts(){return y(this,null,function*(){return Promise.resolve([])})}DBSrc_GenerTables(){return y(this,null,function*(){const e=this.RequestVal("tb1","DBSrc"),a=new p("BP.Sys.SFDBSrc");a.No=e,yield a.Retrieve();const r=yield a.DoMethodReturnJSON("GetTablesJSON");return JSON.stringify(r)})}Save_TextBox_X(e,a,r,i,D){return y(this,null,function*(){if(e=="AdminDBSrc"||e=="AdminDBSrc.ToUrl"){const t="/@/WF/Comm/Search.vue?EnName=TS.Sys.SFDBSrc";return new m(B.GoToUrl,t)}const c=this.RequestVal("RefPKVal");if(r==="APIOfSystem"){const t=new f;t.FlowNo=c,t.SyncType="APIOfSystem",t.SyncTypeT="系统内置的API",t.Note=r+i,t.DBSrc=r,t.SetPara("EnName","TS.AttrFlow.SyncDataByAPI"),yield t.Insert();const n="/@/WF/Comm/En.vue?EnName="+t.GetParaString("EnName","")+"&PKVal="+t.MyPK;return new m(B.GoToUrl,n)}if(e==="APIOfSelf"){const t=new f;t.FlowNo=c,t.SyncType="APIOfSelf",t.SyncTypeT="APIOfSelf",t.Note=r+i,t.DBSrc=r,t.SetPara("EnName","TS.AttrFlow.SyncDataByAPI"),yield t.Insert();const n=T.UrlEnOnly(t.GetParaString("EnName",""),t.MyPK);return new m(B.GoToUrl,n)}if(e!=="DBSrc"){if(e==="DBSrc.Table.Fields"){const t=new f;t.FlowNo=c,t.SyncType="DBSrc",t.SyncTypeT="数据源",t.Note=this.RequestVal("tb1","DBSrc"),t.DBSrc=this.RequestVal("tb2","DBSrc"),t.Src=this.RequestVal("tb1","DBSrc"),t.SetPara("EnName","TS.AttrFlow.SyncDataByDBSrc"),t.PTable=this.RequestVal("tb1","DBSrc.Table"),yield t.Insert();const n=r.split(","),u=i.split(","),S=new h;for(let P=0;P<n.length;P++){const A=n[P];S.MyPK=t.PKVal+"_"+A,(yield S.IsExits())!=!0&&(S.RefPKVal=t.PKVal,S.AttrKey=A,S.AttrName=u[P],S.AttrType=1,S.IsSync=!0,S.FlowNo=this.RefPKVal,yield S.Insert())}const I=T.UrlEnOnly(t.GetParaString("EnName",""),t.MyPK);return new m(B.GoToUrl,I)}alert("没有判断的页面类型:["+e+"]")}})}}export{L as GPN_SyncData};
