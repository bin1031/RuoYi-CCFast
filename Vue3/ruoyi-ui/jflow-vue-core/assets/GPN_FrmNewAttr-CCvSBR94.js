var y=Object.defineProperty;var E=(a,s,e)=>s in a?y(a,s,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[s]=e;var N=(a,s,e)=>E(a,typeof s!="symbol"?s+"":s,e);var f=(a,s,e)=>new Promise((F,n)=>{var p=o=>{try{t(e.next(o))}catch(l){n(l)}},K=o=>{try{t(e.throw(o))}catch(l){n(l)}},t=o=>o.done?F(o.value):Promise.resolve(o.value).then(p,K);t((e=e.apply(a,s)).next())});import{FrmNodeAttr as w}from"./FrmNode-tASrf7Ie.js";import{FrmNodeFields as A,FrmNodeField as S}from"./FrmNodeField-DcLSdwYV.js";import{ba as R}from"./entry/index-BCWrzsVG-1735294999673.js";import{FrmNodeCtrlSln as u}from"./FrmNodeCtrlSln-CEt4qSgr.js";import{MapAttrs as O}from"./MapAttr-Ct-effyk.js";import{b as P}from"./antd-CYjn0DaE.js";import"./vue-Gs2A-FTJ.js";import"./MapDtlSln-D00BKA2M.js";import"./FrmAttachmentSln-CASyoiTo.js";import"./FrmAttachment-BNiiFDG9.js";import"./Events-D9tOL1Ad.js";class H extends R{constructor(){super("GPN_FrmNewAttr");N(this,"DescAttrs",`
  #### 帮助
  - 什么是正则表达式，请baidu，这个名词。
  - 系统已经帮您准备一个常用正则表达式.
  - 请选择正确的事件，然后根据事件选择表达式.
  - 比如: 校验文本框是否是电话号码，应该在失去焦点，而不能在双击事件.
  #### 图例
  - 电话号码校验
  - 
`);N(this,"DescDtl",`
  #### 帮助
  - 自定义正则表达式, 请在文本框输入正则表达式，然后执行创建。
  - 请正确的选择事件然.
`);N(this,"DescAth",`
  #### 帮助
  - 自定义函数，就是在服务器上创建一个js文件，写入一个函数.
`);this.ForEntityClassID="TS.AttrNode.FrmNodeField",this.PageTitle="字段权限"}Init(){return f(this,null,function*(){this.AddGroup("A","字段权限");const e=new u;e.setPKVal(this.RefPKVal),yield e.Retrieve();const F=e.FK_Frm,n=`SELECT OID AS No,Lab as Name FROM Sys_GroupField WHERE (CtrlType=''OR CtrlType IS NULL) AND FrmID='${F}' ORDER BY Idx`,p=`SELECT KeyOfEn AS No, Name, GroupID as GroupNo FROM Sys_MapAttr
     WHERE FK_MapData='${F}' AND UIVisible=1 
      ORDER BY Idx`;this.SelectItemsByGroupList("Attr","字段权限","",!0,n,p,!0,e.SelectedAttrs)})}GenerSorts(){return f(this,null,function*(){return Promise.resolve(JSON.stringify([]))})}Save_TextBox_X(e,F,n,p,K){return f(this,null,function*(){const t=new u;t.setPKVal(this.RefPKVal),yield t.Retrieve();const o=t.FK_Frm,l=new A;yield l.Retrieve(w.FK_Node,t.FK_Node,"FK_Frm",o);for(let i=0;i<l.length;i++){const m=l[i];n.indexOf(m.KeyOfEn+",")>=0||(yield m.Delete())}const I=new O;yield I.Retrieve("FK_MapData",o);const _=n.split(","),D=p.split(",");for(let i=0;i<_.length;i++){const m=_[i],r=new S;if(r.MyPK=t.FK_Frm+"_"+t.FK_Node+"_"+m,r.setPKVal(r.MyPK),l.filter(c=>c.KeyOfEn===m).length>0==!0)continue;const d=I.filter(c=>c.KeyOfEn==m)[0];r.FK_Flow=t.FK_Flow,r.FK_Node=t.FK_Node,r.FK_MapData=t.FK_Frm,r.KeyOfEn=m,r.Name=D[i],r.EleType="Field",r.UIIsEnable=d.UIIsEnable,r.UIVisible=d.UIVisible,r.IsNotNull=d.UIIsInput,r.DefVal=d.DefVal,r.Idx=i,yield r.Insert()}t.SelectedAttrs=n,yield t.Update(),P.info("设置成功,请关闭或者设置其他元素,进行编辑.")})}}export{H as GPN_FrmNewAttr};
