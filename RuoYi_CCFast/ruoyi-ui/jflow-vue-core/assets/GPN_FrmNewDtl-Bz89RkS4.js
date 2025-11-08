var _=Object.defineProperty;var f=(o,s,t)=>s in o?_(o,s,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[s]=t;var l=(o,s,t)=>f(o,typeof s!="symbol"?s+"":s,t);var F=(o,s,t)=>new Promise((n,i)=>{var D=a=>{try{e(t.next(a))}catch(m){i(m)}},N=a=>{try{e(t.throw(a))}catch(m){i(m)}},e=a=>a.done?n(a.value):Promise.resolve(a.value).then(D,N);e((t=t.apply(o,s)).next())});import{FrmNodeAttr as w}from"./FrmNode-rcrOU17Q.js";import{FrmNodeFields as P}from"./FrmNodeField-C70o9n2t.js";import{V as u,O as h,B as x}from"./entry/index-HS4fR-_V-1762592299580.js";import{FrmNodeCtrlSln as K}from"./FrmNodeCtrlSln-B7AMPvBY.js";import{b as y}from"./antd-DI4oMVqw.js";import"./vue-DTi-L95t.js";import"./MapDtlSln-OBrWr_Qj.js";import"./FrmAttachmentSln-Brsmb2YD.js";import"./FrmAttachment-DyPuAxtK.js";class O extends u{constructor(){super("GPN_FrmNewDtl");l(this,"DescAttrs",`
  #### 帮助
  - 什么是正则表达式，请baidu，这个名词。
  - 系统已经帮您准备一个常用正则表达式.
  - 请选择正确的事件，然后根据事件选择表达式.
  - 比如: 校验文本框是否是电话号码，应该在失去焦点，而不能在双击事件.
  #### 图例
  - 电话号码校验
  - 
`);l(this,"DescDtl",`
  #### 帮助
  - 自定义正则表达式, 请在文本框输入正则表达式，然后执行创建。
  - 请正确的选择事件然.
`);l(this,"DescAth",`
  #### 帮助
  - 自定义函数，就是在服务器上创建一个js文件，写入一个函数.
`);this.ForEntityClassID="TS.AttrNode.MapDtlSln",this.PageTitle="从表权限"}Init(){return F(this,null,function*(){this.AddGroup("A","从表权限");const t=new K;t.setPKVal(this.RefPKVal),yield t.Retrieve();const n=t.FK_Frm;this.SelectItemsByList("Dtl","影响的从表",this.DescDtl,!0,h.SQLOfNewDtlSQL(n),!0,!0,t.SelectedDtls)})}GenerSorts(){return F(this,null,function*(){return Promise.resolve(JSON.stringify([]))})}Save_TextBox_X(t,n,i,D,N){return F(this,null,function*(){const e=new K;e.setPKVal(this.RefPKVal),yield e.Retrieve(),e.SelectedDtls=i,yield e.Update();const a=e.FK_Frm;yield new P().Retrieve(w.FK_Node,e.FK_Node,"FK_MapData",a);const d=i.split(",");for(let p=0;p<d.length;p++){const S=d[p],c=S+"_"+e.FK_Node,r=new x("BP.WF.Template.Frm.MapDtlExt");r.setPK(c),(yield r.RetrieveFromDBSources())==0?(r.setPK(S),yield r.RetrieveFromDBSources(),r.setPK(c),r.FK_Node=e.FK_Node,r.FK_MapData=e.FK_Frm,r.No=c,r.setPara("EnName","TS.Frm.MapDtlExt"),yield r.Insert(),yield r.DoMethodReturnString("InitAttrsOfSelf")):(r.FK_MapData=e.FK_Frm,r.setPara("EnName","TS.Frm.MapDtlExt"),yield r.Update())}y.info("设置成功,请关闭或者设置其他元素,进行编辑.")})}}export{O as GPN_FrmNewDtl};
