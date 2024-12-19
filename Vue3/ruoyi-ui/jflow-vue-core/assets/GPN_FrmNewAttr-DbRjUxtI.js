var E=Object.defineProperty;var y=(a,o,t)=>o in a?E(a,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[o]=t;var K=(a,o,t)=>y(a,typeof o!="symbol"?o+"":o,t);var c=(a,o,t)=>new Promise((l,i)=>{var m=s=>{try{r(t.next(s))}catch(n){i(n)}},I=s=>{try{r(t.throw(s))}catch(n){i(n)}},r=s=>s.done?l(s.value):Promise.resolve(s.value).then(m,I);r((t=t.apply(a,o)).next())});import{FrmNodeAttr as w}from"./FrmNode-BrLmrWYm.js";import{FrmNodeFields as A,FrmNodeField as R}from"./FrmNodeField-d--8FIYx.js";import{bb as S}from"./entry/index-Bd4KPsjM-1734602840581.js";import{FrmNodeCtrlSln as u}from"./FrmNodeCtrlSln-BTcxzJwy.js";import{MapAttrs as b}from"./MapAttr-CN-wlggi.js";import{b as P}from"./antd-CqfG1Rgm.js";import"./vue-CFLg8W-6.js";import"./MapDtlSln-C3ySOBAF.js";import"./FrmAttachmentSln-Qmaaug26.js";import"./FrmAttachment-stclR_mP.js";import"./Events-D9tOL1Ad.js";class H extends S{constructor(){super("GPN_FrmNewAttr");K(this,"DescAttrs",`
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
`);this.ForEntityClassID="TS.AttrNode.FrmNodeField",this.PageTitle="字段权限"}Init(){return c(this,null,function*(){this.AddGroup("A","字段权限");const t=new u;t.setPKVal(this.RefPKVal),yield t.Retrieve();const l=t.FK_Frm,i=`SELECT OID AS No,Lab as Name FROM Sys_GroupField WHERE (CtrlType=''OR CtrlType IS NULL) AND FrmID='${l}' ORDER BY Idx`,m=`SELECT KeyOfEn AS No, Name, GroupID as GroupNo FROM Sys_MapAttr
     WHERE FK_MapData='${l}' AND UIVisible=1 
      ORDER BY Idx`;this.SelectItemsByGroupList("Attr","字段权限","",!0,i,m)})}GenerSorts(){return c(this,null,function*(){return null})}Save_TextBox_X(t,l,i,m,I){return c(this,null,function*(){const r=new u;r.setPKVal(this.RefPKVal),yield r.Retrieve();const s=r.FK_Frm,n=new A;yield n.Retrieve(w.FK_Node,r.FK_Node,"FK_Frm",s);const _=new b;yield _.Retrieve("FK_MapData",s);const d=i.split(","),D=m.split(",");console.log(d);for(let F=0;F<d.length;F++){const p=d[F],e=new R;if(e.MyPK=r.FK_Frm+"_"+r.FK_Node+"_"+p,e.setPKVal(e.MyPK),n.filter(f=>f.KeyOfEn===p).length>0==!0)continue;const N=_.filter(f=>f.KeyOfEn==p)[0];e.FK_Flow=r.FK_Flow,e.FK_Node=r.FK_Node,e.FK_MapData=r.FK_Frm,e.KeyOfEn=p,e.Name=D[F],e.EleType="Field",e.UIIsEnable=N.UIIsEnable,e.UIVisible=N.UIVisible,e.IsNotNull=N.UIIsInput,e.DefVal=N.DefVal,yield e.Insert()}P.info("设置成功,请关闭或者设置其他元素,进行编辑.")})}}export{H as GPN_FrmNewAttr};
