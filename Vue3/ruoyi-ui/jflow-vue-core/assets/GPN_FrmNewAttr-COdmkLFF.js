var E=Object.defineProperty;var y=(s,o,t)=>o in s?E(s,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[o]=t;var K=(s,o,t)=>(y(s,typeof o!="symbol"?o+"":o,t),t);var f=(s,o,t)=>new Promise((n,a)=>{var p=i=>{try{r(t.next(i))}catch(m){a(m)}},d=i=>{try{r(t.throw(i))}catch(m){a(m)}},r=i=>i.done?n(i.value):Promise.resolve(i.value).then(p,d);r((t=t.apply(s,o)).next())});import{FrmNodeAttr as w}from"./FrmNode-CzQ243sF.js";import{FrmNodeFields as A,FrmNodeField as R}from"./FrmNodeField-CVd0gVtO.js";import{PageBaseGroupNew as S}from"./PageBaseGroupNew-C98cbsB7.js";import{FrmNodeCtrlSln as u}from"./FrmNodeCtrlSln-BYRzaYUR.js";import{g as P}from"./Map-DTegMGFL.js";import{f as V}from"./antd-C_yzycpo.js";import"./UAC-Bf0Kp6Qe.js";import"./entry/index-Cd3mirsX-1713775451301.js";import"./vue-D_JyjWda.js";import"./EntityMyPK-CpIVflHZ.js";import"./Entities-CpXplQzw.js";import"./Attrs-DIeNkkQx.js";import"./EnumLab-ouq2Z18k.js";import"./Attr-DaPlIJbU.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D18E1nqa.js";import"./EnMapExt-BqT6MgMp.js";import"./EntityNoName-VgCDnIhS.js";import"./BSEntity-CuNDulLz.js";import"./Events-D9tOL1Ad.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";import"./MapDtlSln-Bs1Olcmn.js";import"./FrmAttachmentSln-a91JvCMk.js";import"./FrmAttachment-CcZ2I2bI.js";class st extends S{constructor(){super("GPN_FrmNewAttr");K(this,"DescAttrs",`
  #### 帮助
  - 什么是正则表达式，请baidu，这个名词。
  - 系统已经帮您准备一个常用正则表达式.
  - 请选择正确的事件，然后根据事件选择表达式.
  - 比如: 校验文本框是否是电话号码，应该在失去焦点，而不能在双击事件.
  #### 图例
  - 电话号码校验
  - 
`);K(this,"DescDtl",`
  #### 帮助
  - 自定义正则表达式, 请在文本框输入正则表达式，然后执行创建。
  - 请正确的选择事件然.
`);K(this,"DescAth",`
  #### 帮助
  - 自定义函数，就是在服务器上创建一个js文件，写入一个函数.
`);this.ForEntityClassID="TS.AttrNode.FrmNodeField",this.PageTitle="字段权限"}Init(){return f(this,null,function*(){this.AddGroup("A","字段权限");const t=new u;t.setPKVal(this.RefPKVal),yield t.Retrieve();const n=t.FK_Frm,a=`SELECT OID AS No,Lab as Name FROM Sys_GroupField WHERE CtrlType='' AND FrmID='${n}' ORDER BY Idx`,p=`SELECT KeyOfEn AS No, Name, GroupID as GroupNo FROM Sys_MapAttr
     WHERE FK_MapData='${n}' AND UIVisible=1 
      ORDER BY Idx`;this.SelectItemsByGroupList("Attr","字段权限","",!0,a,p)})}GenerSorts(){return f(this,null,function*(){return null})}Save_TextBox_X(t,n,a,p,d){return f(this,null,function*(){const r=new u;r.setPKVal(this.RefPKVal),yield r.Retrieve();const i=r.FK_Frm,m=new A;yield m.Retrieve(w.FK_Node,r.FK_Node,"FK_Frm",i);const _=new P;yield _.Retrieve("FK_MapData",i);const I=a.split(","),D=p.split(",");for(let l=0;l<I.length;l++){const F=I[l],e=new R;if(e.MyPK=r.FK_Frm+"_"+r.FK_Node+"_"+F,e.setPKVal(e.MyPK),m.filter(c=>c.KeyOfEn===F).length>0==!0)continue;const N=_.filter(c=>c.KeyOfEn==F)[0];e.FK_Flow=r.FK_Flow,e.FK_Node=r.FK_Node,e.FK_MapData=r.FK_Frm,e.KeyOfEn=F,e.Name=D[l],e.EleType="Field",e.UIIsEnable=N.UIIsEnable,e.UIVisible=N.UIVisible,e.IsNotNull=N.UIIsInput,e.DefVal=N.DefVal,yield e.Insert()}V.info("设置成功,请关闭或者设置其他元素,进行编辑.")})}}export{st as GPN_FrmNewAttr};
