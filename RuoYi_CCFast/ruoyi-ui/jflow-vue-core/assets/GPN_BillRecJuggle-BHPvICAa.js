import{Rv as e,Sj as t,aM as n,jA as r,nM as i,nR as a,xj as o}from"./mobile-app-B7PGQM-Z.js";var s=class s extends t{constructor(){super(`GPN_BillRecJuggle`),this.PageTitle=`数据篡改`}async Init(){let e=this.RequestVal(`FrmID`),t=this.RequestVal(`WorkID`);this.AddGroup(`A`,`数据纂改`);let n=i.SQLOfGpnBillRecJuggle(t);this.AddTableByOptions({no:`History`,name:`修改记录`,columns:[{title:`修改人`,key:`RecName`,width:120},{title:`修改日期`,key:`RDT`,width:100},{title:`修改信息`,key:`Msg`,width:240},{title:`修改原因`,key:`AtPara`,width:240}],helpDocs:`历史修改记录`,IsMultiSelect:!1,srcOfList:n});let r=i.srcFrmFields;r=r+`@FrmID=`+e,this.SelectItemsByList(`Table`,`修改主表字段`,`请选择要修改的主表字段`,!1,r,!0,!0),this.TextBox2_NameNo(`Table.Val`,`修改值`,`输入要修改的值`,null,`修改原因`,`修改值`,`abc`);let a=i.SQLOfDtls(e);this.SelectItemsByList(`Dtl`,`修改从表字段`,this.Dtl_Help,!1,a,!0,!0),this.AddTableByOptions({no:`Dtl.Table`,name:`选择修改行`,columns:async()=>await s.GenerColumns(this.RequestVal(`tb1`,`Dtl`)),helpDocs:`选择修改行`,IsMultiSelect:!1,srcOfList:async()=>await s.GetDtlInfo(this.RequestVal(`tb1`,`Dtl`),e,t)}),this.SelectItemsByList(`Dtl.Table.Attr`,`选择字段`,this.Dtl_Attr_Help,!1,()=>{let e=this.RequestVal(`tb1`,`Dtl`);return i.srcFrmFields_M(e)},!0,!0),this.TextBox2_NameNo(`Dtl.Table.Attr.Val`,`修改值`,`输入要修改的值`,null,`修改原因`,`修改值`,`abc`)}async Save_TextBox_X(t,r,i,s,c){let l=this.RequestVal(`FrmID`),u=this.RequestVal(`WorkID`);if(t==`Table.Val`)try{let t=this.RequestVal(`tb1`,`Table`),r=this.RequestVal(`tb2`,`Table`),a=await e.UpdateMainInfo(u,l,t,r,i,s);return new o(n.Message,a+`更新成功`)}catch(e){a.error(e)}if(t==`Dtl.Table.Attr.Val`){let t=this.RequestVal(`tb1`,`Dtl`),r=this.RequestVal(`tb2`,`Dtl`),a=this.RequestVal(`tb1`,`Dtl.Table`),c=this.RequestVal(`tb1`,`Dtl.Table.Attr`),l=this.RequestVal(`tb2`,`Dtl.Table.Attr`),d=await e.UpdateDtlInfo(t,r,a,c,l,i,u,s);return new o(n.Message,d+`更新成功`)}}static async GenerColumns(e){let t=[],n=new r;return await n.Retrieve(`FK_MapData`,e,`UIVisible`,1),t.push({title:`序号`,key:`No`,width:50,render:(e,t)=>`${t+1}`}),n.forEach(e=>{t.push({title:e.Name,key:e.KeyOfEn,width:e.UIWidth})}),t}static async GetDtlInfo(t,n,r){return await e.GetDtlInfo(r,n,t)}GenerSorts(e){return Promise.resolve([])}Dtl_Help=`
#### 修改从表字段
- **功能说明**: 选择要修改的从表
- **操作步骤**:
  1. 选择从表
  2. 选择要修改的行
  3. 选择要修改的字段
  4. 输入修改值和修改原因
- **注意事项**: 
  - 只能选择已存在的从表
  - 修改操作会记录到修改历史中
  - 修改原因必须填写
`;Dtl_Attr_Help=`
#### 选择字段
- **功能说明**: 选择要从表中要修改的字段
- **操作说明**: 
  - 从字段列表中选择要修改的字段
  - 选择字段后，输入新的值和修改原因
- **注意事项**: 
  - 只能选择可见的字段
  - 修改值必须符合字段的数据类型
  - 修改原因会记录到修改历史中
`};export{s as GPN_BillRecJuggle};