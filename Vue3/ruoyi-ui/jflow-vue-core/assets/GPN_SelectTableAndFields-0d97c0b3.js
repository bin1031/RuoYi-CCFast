var f=Object.defineProperty;var D=(o,s,e)=>s in o?f(o,s,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[s]=e;var d=(o,s,e)=>(D(o,typeof s!="symbol"?s+"":s,e),e);var P=(o,s,e)=>new Promise((a,l)=>{var u=t=>{try{r(e.next(t))}catch(i){l(i)}},p=t=>{try{r(e.throw(t))}catch(i){l(i)}},r=t=>t.done?a(t.value):Promise.resolve(t.value).then(u,p);r((e=e.apply(o,s)).next())});import{SyncData as m}from"./SyncData-88180741.js";import{SyncDataField as R}from"./SyncDataField-fbdb8ba1.js";import{fc as S,eZ as F,ad as N}from"./index-68beeb37.js";class b extends S{constructor(){super("GPN_SelectTableAndFields");d(this,"Docs0",`
  #### 帮助
  - 请在右边的下拉框里选择要同步的数据表.
  - 选择要同步的流程业务字段.
  - 点击创建按钮，系统就会自动把要同步的业务字段信息，写入到从表里.
  - 通过配置流程数据与要同步的字段关系,完成同步内容设置.
`);d(this,"Docs1",`
  #### 帮助
  - 自动抄送给要绑定的人员.
`);this.PageTitle="表与字段",this.ForEntityClassID="TS.AttrFlow.SyncDataField"}Init(){return P(this,null,function*(){this.AddGroup("A","选择流程业务字段,在选择要同步的数据表");const e=this.RequestVal("RefPKVal"),a=new m;a.MyPK=e,yield a.RetrieveFromDBSources();const u=`SELECT KeyOfEn as No, Name FROM Sys_MapAttr WHERE FK_MapData='ND${Number.parseInt(a.FlowNo)}Rpt'  ORDER BY GroupID,Idx`;this.SelectItemsByList("DBSrc","选择要同步的数据",this.Docs0,!0,u)})}GenerSorts(){return P(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,a,l,u,p){return P(this,null,function*(){const r=this.RequestVal("RefPKVal"),t=new m;if(t.MyPK=r,yield t.RetrieveFromDBSources(),!t.PTable&&t.PTable!=a){const c=`您确定要更改同步到的数据表吗？原来的表是[${t.PTable}],现在的表是[${a}]'`;window.confirm(c)==!0&&(t.PTable=a,yield t.Update())}const i=l.split(","),w=u.split(","),n=new R;for(let c=0;c<i.length;c++){const y=i[c];n.MyPK=r+"_"+y,(yield n.IsExits())!=!0&&(n.RefPKVal=r,n.AttrKey=y,n.AttrName=w[c],n.AttrType=1,n.IsSync=!0,n.FlowNo=t.FlowNo,yield n.Insert())}return new F(N.CloseAndReload)})}}export{b as GPN_SelectTableAndFields};
