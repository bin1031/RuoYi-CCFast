import{Zc as e}from"./wf-app-CAdl_I1Q.js";import{Ka as t,VN as n,YP as r,dP as i,fP as a,rF as o}from"./mobile-app-CtoiDAbU.js";var s=class extends a{async Init(){this.AddGroup(`A`,`选择流程业务字段,在选择要同步的数据表`),this.SelectItemsByList(`DBSrc`,`要同步的字段`,this.Docs0,!0,this.DBSrc_GenerTable_PKField,!0,!0)}constructor(){super(`GPN_SelectTableAndFields`),this.PageTitle=`表与字段`,this.ForEntityClassID=`TS.AttrFlow.SyncDataField`}async DBSrc_GenerTable_PKField(){let e=this.RequestVal(`RefPKVal`),r=new t;r.MyPK=e,await r.RetrieveFromDBSources();let i=new n(`BP.Sys.SFDBSrc`,r.DBSrc);await i.Retrieve();let a=await i.DoMethodReturnJSON(`GetTableFieldsJson`,r.PTable);return JSON.stringify(a)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(n,a,s,c,l){let u=this.RequestVal(`RefPKVal`),d=new t;if(d.MyPK=u,await d.RetrieveFromDBSources(),!d.PTable&&d.PTable!=a){let e=`您确定要更改同步到的数据表吗？原来的表是[${d.PTable}],现在的表是[${a}]'`;window.confirm(e)==1&&(d.PTable=a,await d.Update())}let f=s.split(`,`),p=c.split(`,`),m=new e;for(let e=0;e<f.length;e++){let t=f[e],n=t.split(`=`)[0],i=t.split(`=`)[1].toLowerCase();m.MyPK=u+`_`+n,await m.IsExits()!=1&&(m.RefPKVal=u,m.AttrKey=n,m.AttrName=p[e],(i.includes(`float`)==1||i.includes(`decimal`)||i.includes(`float`))&&(m.AttrType=r.AppFloat,m.AttrTypeT=`数值`),(i.includes(`char`)==1||i.includes(`text`)==1)&&(m.AttrType=r.AppString,m.AttrTypeT=`文本`),i.includes(`int`)==1&&(m.AttrType=r.AppInt,m.AttrTypeT=`整形`),m.FrmID=d.FrmID,m.IsSync=!0,m.FlowNo=d.FlowNo,await m.Insert())}return new i(o.CloseAndReload)}Docs0=`
  #### 帮助
  - 请在右边的下拉框里选择要同步的数据表.
  - 选择要同步的流程业务字段.
  - 点击创建按钮，系统就会自动把要同步的业务字段信息，写入到从表里.
  - 通过配置流程数据与要同步的字段关系,完成同步内容设置.
`;Docs1=`
  #### 帮助
  - 自动抄送给要绑定的人员.
`};export{s as GPN_SelectTableAndFields};