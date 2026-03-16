import{tl as e}from"./wf-app-BffwM3uj.js";import{La as t,Sj as n,aM as r,rj as i,tM as a,xj as o}from"./mobile-app-B7PGQM-Z.js";var s=class extends n{async Init(){this.AddGroup(`A`,`选择流程业务字段,在选择要同步的数据表`),this.SelectItemsByList(`DBSrc`,`要同步的字段`,this.Docs0,!0,this.DBSrc_GenerTable_PKField,!0,!0)}constructor(){super(`GPN_SelectTableAndFields`),this.PageTitle=`表与字段`,this.ForEntityClassID=`TS.AttrFlow.SyncDataField`}async DBSrc_GenerTable_PKField(){let e=this.RequestVal(`RefPKVal`),n=new t;n.MyPK=e,await n.RetrieveFromDBSources();let r=new i(`BP.Sys.SFDBSrc`,n.DBSrc);await r.Retrieve();let a=await r.DoMethodReturnJSON(`GetTableFieldsJson`,n.PTable);return JSON.stringify(a)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(n,i,s,c,l){let u=this.RequestVal(`RefPKVal`),d=new t;if(d.MyPK=u,await d.RetrieveFromDBSources(),!d.PTable&&d.PTable!=i){let e=`您确定要更改同步到的数据表吗？原来的表是[${d.PTable}],现在的表是[${i}]'`;window.confirm(e)==1&&(d.PTable=i,await d.Update())}let f=s.split(`,`),p=c.split(`,`),m=new e;for(let e=0;e<f.length;e++){let t=f[e],n=t.split(`=`)[0],r=t.split(`=`)[1].toLowerCase();m.MyPK=u+`_`+n,await m.IsExits()!=1&&(m.RefPKVal=u,m.AttrKey=n,m.AttrName=p[e],(r.includes(`float`)==1||r.includes(`decimal`)||r.includes(`float`))&&(m.AttrType=a.AppFloat,m.AttrTypeT=`数值`),(r.includes(`char`)==1||r.includes(`text`)==1)&&(m.AttrType=a.AppString,m.AttrTypeT=`文本`),r.includes(`int`)==1&&(m.AttrType=a.AppInt,m.AttrTypeT=`整形`),m.FrmID=d.FrmID,m.IsSync=!0,m.FlowNo=d.FlowNo,await m.Insert())}return new o(r.CloseAndReload)}Docs0=`
  #### 帮助
  - 请在右边的下拉框里选择要同步的数据表.
  - 选择要同步的流程业务字段.
  - 点击创建按钮，系统就会自动把要同步的业务字段信息，写入到从表里.
  - 通过配置流程数据与要同步的字段关系,完成同步内容设置.
`;Docs1=`
  #### 帮助
  - 自动抄送给要绑定的人员.
`};export{s as GPN_SelectTableAndFields};