import{Ik as e,Sj as t,aM as n,nR as r,xj as i}from"./mobile-app-B7PGQM-Z.js";var a=class extends t{constructor(){super(`GPN_GenerNo`),this.PageTitle=`导出`}async Init(){this.TextBox2_NameNo(`String`,`文本字段`,this.Desc0,``,`字段名`,`中文名`,``)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(t,a,o,s,c){try{let t=new e(`BP.CCBill.WF_CCBill`);t.AddPara(`FrmID`,this.RequestVal(`FrmID`)),t.AddPara(`Name`,o),t.AddPara(`No`,s);let a=await t.DoMethodReturnString(`MyDict_CreateBlankEntityNoName`);if(a.includes(`err@`)==1)return r.error(a.replace(`err@`,``)),new i(n.Reload)}catch(e){return r.error(e),new i(n.Error,e)}return new i(n.Replace,`/@/CCFast/CCBill/MyEntityNoName.vue?FrmID=${this.RequestVal(`FrmID`)}&No=${s}&RefNo=${s}`)}Desc0=`  
#### 帮助  
  

`};export{a as GPN_GenerNo};