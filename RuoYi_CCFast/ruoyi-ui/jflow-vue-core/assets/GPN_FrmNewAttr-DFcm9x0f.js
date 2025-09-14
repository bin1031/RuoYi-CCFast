var D=Object.defineProperty;var P=(a,s,e)=>s in a?D(a,s,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[s]=e;var f=(a,s,e)=>P(a,typeof s!="symbol"?s+"":s,e);var p=(a,s,e)=>new Promise((m,n)=>{var c=o=>{try{t(e.next(o))}catch(l){n(l)}},_=o=>{try{t(e.throw(o))}catch(l){n(l)}},t=o=>o.done?m(o.value):Promise.resolve(o.value).then(c,_);t((e=e.apply(a,s)).next())});import{FrmNodeAttr as A}from"./FrmNode-DEt7mPes.js";import{FrmNodeFields as h,FrmNodeField as S}from"./FrmNodeField-Dybd2t5U.js";import{P as g,K as w,bh as V}from"./entry/index-D6-ypoeZ-1757859415989.js";import{FrmNodeCtrlSln as I}from"./FrmNodeCtrlSln-B9233Vl7.js";import{b as v}from"./antd-Bb2oDYpU.js";import"./vue-Csu46N3s.js";import"./MapDtlSln-W94y_wLN.js";import"./FrmAttachmentSln-CNLAs0a2.js";import"./FrmAttachment-CRxVriIK.js";class C extends g{constructor(){super("GPN_FrmNewAttr");f(this,"DescAttrs",`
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
`);this.ForEntityClassID="TS.AttrNode.FrmNodeField",this.PageTitle="字段权限"}Init(){return p(this,null,function*(){this.AddGroup("A","字段权限11");const e=new I;e.setPKVal(this.RefPKVal),yield e.Retrieve();const m=e.FK_Frm,n=w.sqlGroupField(m),c=w.sqlFields(m);this.SelectItemsByGroupList("Attr","字段权限","",!0,n,c,!0,e.SelectedAttrs)})}GenerSorts(){return p(this,null,function*(){return Promise.resolve(JSON.stringify([]))})}Save_TextBox_X(e,m,n,c,_){return p(this,null,function*(){const t=new I;t.setPKVal(this.RefPKVal),yield t.Retrieve();const o=t.FK_Frm,l=new h;yield l.Retrieve(A.FK_Node,t.FK_Node,"FK_MapData",o);for(let i=0;i<l.length;i++){const F=l[i];n.indexOf(F.KeyOfEn+",")>=0||(yield F.Delete())}const u=new V;yield u.Retrieve("FK_MapData",o);const K=n.split(","),y=c.split(",");console.log(K);for(let i=0;i<K.length;i++){const F=K[i],r=new S;if(r.MyPK=t.FK_Frm+"_"+t.FK_Node+"_"+F,r.setPKVal(r.MyPK),l.filter(N=>N.KeyOfEn===F).length>0==!0)continue;const d=u.filter(N=>N.KeyOfEn==F)[0];r.FK_Flow=t.FK_Flow,r.FK_Node=t.FK_Node,r.FK_MapData=t.FK_Frm,r.KeyOfEn=F,r.Name=y[i],r.EleType="Field",r.UIIsEnable=d.UIIsEnable,r.UIVisible=d.UIVisible,r.IsNotNull=d.UIIsInput,r.DefVal=d.DefVal,r.Idx=i,yield r.Insert()}t.SelectedAttrs=n,yield t.Update(),v.info("设置成功,请关闭或者设置其他元素,进行编辑.")})}}export{C as GPN_FrmNewAttr};
