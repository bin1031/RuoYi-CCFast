var S=Object.defineProperty;var f=(o,s,e)=>s in o?S(o,s,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[s]=e;var u=(o,s,e)=>f(o,typeof s!="symbol"?s+"":s,e);var d=(o,s,e)=>new Promise((a,i)=>{var P=t=>{try{r(e.next(t))}catch(l){i(l)}},m=t=>{try{r(e.throw(t))}catch(l){i(l)}},r=t=>t.done?a(t.value):Promise.resolve(t.value).then(P,m);r((e=e.apply(o,s)).next())});import{P as F,L as T,G as D,i as b}from"./entry/index-BMZcAQo7-1760608356090.js";import{SyncData as w}from"./SyncData-COZM19p5.js";import{SyncDataField as A}from"./SyncDataField-C4pnatRi.js";import"./vue-BLfRiYCM.js";import"./antd-cEIZCWN5.js";class V extends F{constructor(){super("GPN_SelectTableAndFields");u(this,"Docs0",`
  #### 帮助
  - 请在右边的下拉框里选择要同步的数据表.
  - 选择要同步的流程业务字段.
  - 点击创建按钮，系统就会自动把要同步的业务字段信息，写入到从表里.
  - 通过配置流程数据与要同步的字段关系,完成同步内容设置.
`);u(this,"Docs1",`
  #### 帮助
  - 自动抄送给要绑定的人员.
`);this.PageTitle="表与字段",this.ForEntityClassID="TS.AttrFlow.SyncDataField"}Init(){return d(this,null,function*(){this.AddGroup("A","选择流程业务字段,在选择要同步的数据表");const e=this.RequestVal("RefPKVal"),a=new w;a.MyPK=e,yield a.RetrieveFromDBSources();const i=Number.parseInt(a.FlowNo),P=T.SQLOfSelectTableAndFields(i);this.SelectItemsByList("DBSrc","选择要同步的数据",this.Docs0,!0,P)})}GenerSorts(){return d(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,a,i,P,m){return d(this,null,function*(){const r=this.RequestVal("RefPKVal"),t=new w;if(t.MyPK=r,yield t.RetrieveFromDBSources(),!t.PTable&&t.PTable!=a){const c=`您确定要更改同步到的数据表吗？原来的表是[${t.PTable}],现在的表是[${a}]'`;window.confirm(c)==!0&&(t.PTable=a,yield t.Update())}const l=i.split(","),y=P.split(","),n=new A;for(let c=0;c<l.length;c++){const p=l[c];n.MyPK=r+"_"+p,(yield n.IsExits())!=!0&&(n.RefPKVal=r,n.AttrKey=p,n.AttrName=y[c],n.AttrType=1,n.IsSync=!0,n.FlowNo=t.FlowNo,yield n.Insert())}return new D(b.CloseAndReload)})}}export{V as GPN_SelectTableAndFields};
