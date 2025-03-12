var S=Object.defineProperty;var f=(o,a,e)=>a in o?S(o,a,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[a]=e;var m=(o,a,e)=>f(o,typeof a!="symbol"?a+"":a,e);var l=(o,a,e)=>new Promise((F,i)=>{var _=s=>{try{t(e.next(s))}catch(n){i(n)}},N=s=>{try{t(e.throw(s))}catch(n){i(n)}},t=s=>s.done?F(s.value):Promise.resolve(s.value).then(_,N);t((e=e.apply(o,a)).next())});import{FrmNodeAttr as w}from"./FrmNode-B9XHU_qL.js";import{FrmNodeFields as P}from"./FrmNodeField-C8UqopRg.js";import{ba as u,B as M}from"./entry/index-CPYS8kCF-1740047470353.js";import{FrmNodeCtrlSln as K}from"./FrmNodeCtrlSln-3pG8qLeq.js";import{b as E}from"./antd-BjVZPC8d.js";import"./vue-Gs2A-FTJ.js";import"./MapDtlSln-DUuD8bQW.js";import"./FrmAttachmentSln-AWl5zDA_.js";import"./FrmAttachment-iN4Rieou.js";class b extends u{constructor(){super("GPN_FrmNewDtl");m(this,"DescAttrs",`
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
`);this.ForEntityClassID="TS.AttrNode.MapDtlSln",this.PageTitle="从表权限"}Init(){return l(this,null,function*(){this.AddGroup("A","从表权限");const e=new K;e.setPKVal(this.RefPKVal),yield e.Retrieve();const i=`SELECT No,Name FROM Sys_MapDtl WHERE FK_MapData='${e.FK_Frm}' AND FK_Node=0 `;this.SelectItemsByList("Dtl","影响的从表",this.DescDtl,!0,i,!0,!0,e.SelectedDtls)})}GenerSorts(){return l(this,null,function*(){return Promise.resolve(JSON.stringify([]))})}Save_TextBox_X(e,F,i,_,N){return l(this,null,function*(){const t=new K;t.setPKVal(this.RefPKVal),yield t.Retrieve(),t.SelectedDtls=i,yield t.Update();const s=t.FK_Frm;yield new P().Retrieve(w.FK_Node,t.FK_Node,"FK_MapData",s);const c=i.split(",");for(let p=0;p<c.length;p++){const d=c[p],D=d+"_"+t.FK_Node,r=new M("BP.WF.Template.Frm.MapDtlExt");r.setPK(D),(yield r.RetrieveFromDBSources())==0?(r.setPK(d),yield r.RetrieveFromDBSources(),r.setPK(D),r.FK_Node=t.FK_Node,r.FK_MapData=t.FK_Frm,r.No=D,r.setPara("EnName","TS.Frm.MapDtlExt"),yield r.Insert(),yield r.DoMethodReturnString("InitAttrsOfSelf")):r.FK_MapData!=t.FK_Frm+"_"+t.FK_Node&&(r.FK_MapData=t.FK_Frm+"_"+t.FK_Node,r.setPara("EnName","TS.Frm.MapDtlExt"),yield r.Update())}E.info("设置成功,请关闭或者设置其他元素,进行编辑.")})}}export{b as GPN_FrmNewDtl};
