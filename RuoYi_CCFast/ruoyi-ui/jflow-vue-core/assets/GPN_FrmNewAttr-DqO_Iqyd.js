var P=Object.defineProperty;var A=(i,s,e)=>s in i?P(i,s,{enumerable:!0,configurable:!0,writable:!0,value:e}):i[s]=e;var f=(i,s,e)=>A(i,typeof s!="symbol"?s+"":s,e);var p=(i,s,e)=>new Promise((m,n)=>{var d=o=>{try{t(e.next(o))}catch(l){n(l)}},N=o=>{try{t(e.throw(o))}catch(l){n(l)}},t=o=>o.done?m(o.value):Promise.resolve(o.value).then(d,N);t((e=e.apply(i,s)).next())});import{FrmNodeAttr as D}from"./FrmNode-dlyu7g5U.js";import{FrmNodeFields as G,FrmNodeField as h}from"./FrmNodeField-CFbwYA8G.js";import{X as S,y as w,bF as R,G as V,k as g}from"./entry/index-D1KiW6Ye-1772173619516.js";import{FrmNodeCtrlSln as I}from"./FrmNodeCtrlSln-cnhL78k0.js";import{b as v}from"./antd-CUTIsBG-.js";import"./vue-B_nnECRD.js";import"./MapDtlSln-Bu8YYm3P.js";import"./FrmAttachmentSln-CYp7UhwX.js";import"./FrmAttachment-BZKq_RtW.js";class H extends S{constructor(){super("GPN_FrmNewAttr");f(this,"DescAttrs",`
  #### 帮助
  - 什么是正则表达式，请baidu，这个名词。
  - 系统已经帮您准备一个常用正则表达式.
  - 请选择正确的事件，然后根据事件选择表达式.
  - 比如: 校验文本框是否是电话号码，应该在失去焦点，而不能在双击事件.
  #### 图例
  - 电话号码校验
  - 
`);f(this,"DescDtl",`
  #### 帮助
  - 自定义正则表达式, 请在文本框输入正则表达式，然后执行创建。
  - 请正确的选择事件然.
`);f(this,"DescAth",`
  #### 帮助
  - 自定义函数，就是在服务器上创建一个js文件，写入一个函数.
`);this.ForEntityClassID="TS.AttrNode.FrmNodeField",this.PageTitle="字段权限"}Init(){return p(this,null,function*(){this.AddGroup("A","字段权限11");const e=new I;e.setPKVal(this.RefPKVal),yield e.Retrieve();const m=e.FK_Frm,n=w.sqlGroupField(m),d=w.sqlFields(m);this.SelectItemsByGroupList("Attr","字段权限","",!0,n,d,!0,e.SelectedAttrs)})}GenerSorts(){return p(this,null,function*(){return Promise.resolve(JSON.stringify([]))})}Save_TextBox_X(e,m,n,d,N){return p(this,null,function*(){const t=new I;t.setPKVal(this.RefPKVal),yield t.Retrieve();const o=t.FK_Frm,l=new G;yield l.Retrieve(D.FK_Node,t.FK_Node,"FK_MapData",o);for(let a=0;a<l.length;a++){const F=l[a];n.indexOf(F.KeyOfEn+",")>=0||(yield F.Delete())}const _=new R;yield _.Retrieve("FK_MapData",o);const u=n.split(","),y=d.split(",");for(let a=0;a<u.length;a++){const F=u[a],r=new h;if(r.MyPK=t.FK_Frm+"_"+t.FK_Node+"_"+F,r.setPKVal(r.MyPK),l.filter(K=>K.KeyOfEn===F).length>0==!0)continue;const c=_.filter(K=>K.KeyOfEn==F)[0];r.FK_Flow=t.FK_Flow,r.FK_Node=t.FK_Node,r.FK_MapData=t.FK_Frm,r.KeyOfEn=F,r.Name=y[a],r.EleType="Field",r.UIIsEnable=c.UIIsEnable,r.UIVisible=c.UIVisible,r.IsNotNull=c.UIIsInput,r.DefVal=c.DefVal,r.Idx=a,yield r.Insert()}return t.SelectedAttrs=n,yield t.Update(),v.info("设置成功,请关闭或者设置其他元素,进行编辑."),new V(g.CloseAndReload)})}}export{H as GPN_FrmNewAttr};
