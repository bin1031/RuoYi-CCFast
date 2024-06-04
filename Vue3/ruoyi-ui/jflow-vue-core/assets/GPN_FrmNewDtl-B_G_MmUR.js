var f=Object.defineProperty;var S=(o,a,t)=>a in o?f(o,a,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[a]=t;var m=(o,a,t)=>(S(o,typeof a!="symbol"?a+"":a,t),t);var F=(o,a,t)=>new Promise((l,i)=>{var N=s=>{try{e(t.next(s))}catch(n){i(n)}},_=s=>{try{e(t.throw(s))}catch(n){i(n)}},e=s=>s.done?l(s.value):Promise.resolve(s.value).then(N,_);e((t=t.apply(o,a)).next())});import{FrmNodeAttr as w}from"./FrmNode-CeoFhqKU.js";import{FrmNodeFields as P}from"./FrmNodeField-DCWxHXDe.js";import{aX as u,aB as M}from"./entry/index-DWGGoYRS-1717460562400.js";import{FrmNodeCtrlSln as d}from"./FrmNodeCtrlSln-BcjxeMQK.js";import{f as E}from"./antd-CAq2h-hM.js";import"./vue-BELWaG5H.js";import"./MapDtlSln-DZIoQNq_.js";import"./FrmAttachmentSln-DnUG9iSn.js";import"./FrmAttachment-B_Ca3EHo.js";class V extends u{constructor(){super("GPN_FrmNewDtl");m(this,"DescAttrs",`
  #### 帮助
  - 什么是正则表达式，请baidu，这个名词。
  - 系统已经帮您准备一个常用正则表达式.
  - 请选择正确的事件，然后根据事件选择表达式.
  - 比如: 校验文本框是否是电话号码，应该在失去焦点，而不能在双击事件.
  #### 图例
  - 电话号码校验
  - 
`);m(this,"DescDtl",`
  #### 帮助
  - 自定义正则表达式, 请在文本框输入正则表达式，然后执行创建。
  - 请正确的选择事件然.
`);m(this,"DescAth",`
  #### 帮助
  - 自定义函数，就是在服务器上创建一个js文件，写入一个函数.
`);this.ForEntityClassID="TS.AttrNode.MapDtlSln",this.PageTitle="从表权限"}Init(){return F(this,null,function*(){this.AddGroup("A","从表权限");const t=new d;t.setPKVal(this.RefPKVal),yield t.Retrieve();const i=`SELECT No,Name FROM Sys_MapDtl WHERE FK_MapData='${t.FK_Frm}' AND FK_Node=0 `;this.SelectItemsByList("Dtl","影响的从表",this.DescDtl,!0,i)})}GenerSorts(){return F(this,null,function*(){return null})}Save_TextBox_X(t,l,i,N,_){return F(this,null,function*(){const e=new d;e.setPKVal(this.RefPKVal),yield e.Retrieve();const s=e.FK_Frm;yield new P().Retrieve(w.FK_Node,e.FK_Node,"FK_MapData",s);const K=i.split(",");for(let p=0;p<K.length;p++){const c=K[p],D=c+"_"+e.FK_Node,r=new M("BP.WF.Template.Frm.MapDtlExt");r.setPK(D),(yield r.RetrieveFromDBSources())==0?(r.setPK(c),yield r.RetrieveFromDBSources(),r.setPK(D),r.FK_Node=e.FK_Node,r.FK_MapData=e.FK_Frm,r.No=D,r.setPara("EnName","TS.Frm.MapDtlExt"),yield r.Insert(),yield r.DoMethodReturnString("InitAttrsOfSelf")):r.FK_MapData!=e.FK_Frm+"_"+e.FK_Node&&(r.FK_MapData=e.FK_Frm+"_"+e.FK_Node,r.setPara("EnName","TS.Frm.MapDtlExt"),yield r.Update())}E.info("设置成功,请关闭或者设置其他元素,进行编辑.")})}}export{V as GPN_FrmNewDtl};
