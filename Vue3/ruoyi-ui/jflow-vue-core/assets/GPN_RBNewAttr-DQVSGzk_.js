var h=Object.defineProperty;var _=(a,s,t)=>s in a?h(a,s,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[s]=t;var y=(a,s,t)=>(_(a,typeof s!="symbol"?s+"":s,t),t);var u=(a,s,t)=>new Promise((i,m)=>{var n=r=>{try{o(t.next(r))}catch(p){m(p)}},c=r=>{try{o(t.throw(r))}catch(p){m(p)}},o=r=>r.done?i(r.value):Promise.resolve(r.value).then(n,c);o((t=t.apply(a,s)).next())});import{MapAttr as K}from"./MapAttr-6nat0CLV.js";import{M as I,b as N}from"./MapExt-ID8szAKf.js";import{SysEnums as x,SysEnumAttr as B}from"./SysEnum-C0zn-E35.js";import{PageBaseGroupNew as F}from"./PageBaseGroupNew-_TgO8CbL.js";import{f as O}from"./antd-DOCjsV4W.js";import"./UAC-DLBlKWjS.js";import"./entry/index-BvRMAq0p-1712492094059.js";import"./vue-D_JyjWda.js";import"./Map-BkyVcPMS.js";import"./Attrs-W9NDTQLV.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DpTs4Ny-.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-N-n8JtmH.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-DYBneIdb.js";import"./RefMethod-D-Xns3Pa.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Dka5PQlu.js";import"./EnMapExt-BT0shwX0.js";import"./EntityMyPK-D0wMUuTS.js";import"./Entities-4-e8iIgz.js";import"./Events-D9tOL1Ad.js";import"./SFTable-CgYldYQk.js";import"./EntityNoName-C09S8NE-.js";import"./SFDBSrc-CKRtQrV8.js";import"./BSEntity-Bv1K2Onq.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";class lt extends F{constructor(){super("GPN_RBNewAttr");y(this,"DescAttrs",`
  #### 帮助
  - 什么是正则表达式，请baidu，这个名词。
  - 系统已经帮您准备一个常用正则表达式.
  - 请选择正确的事件，然后根据事件选择表达式.
  - 比如: 校验文本框是否是电话号码，应该在失去焦点，而不能在双击事件.
  #### 图例
  - 电话号码校验
  
`);y(this,"DescDtl",`
  #### 帮助
  - 自定义正则表达式, 请在文本框输入正则表达式，然后执行创建。
  - 请正确的选择事件然.
`);y(this,"DescAth",`
  #### 帮助
  - 自定义函数，就是在服务器上创建一个js文件，写入一个函数.
`);this.ForEntityClassID="TS.MapExt.RBAttr",this.PageTitle="新增影响的元素"}Init(){return u(this,null,function*(){this.AddGroup("A","影响的字段");const t=new K;t.setPKVal(this.RefPKVal),yield t.Retrieve();const i=t.FK_MapData,m=`SELECT OID AS No,Lab as Name FROM Sys_GroupField WHERE CtrlType='' AND FrmID='${i}' ORDER BY Idx`,n=`SELECT KeyOfEn AS No, Name, GroupID as GroupNo FROM Sys_MapAttr
     WHERE FK_MapData='${i}' AND UIVisible=1 
      ORDER BY Idx`;this.SelectItemsByGroupList("Attr","选择影响的字段","",!0,m,n);const c=`SELECT No,Name FROM Sys_MapDtl WHERE FK_MapData='${i}'`;this.SelectItemsByList("Dtl","影响的从表",this.DescDtl,!0,c);const o=`SELECT NoOfObj AS No,Name FROM Sys_Frmattachment WHERE FK_MapData='${i}'`;this.SelectItemsByList("Ath","影响的附件",this.DescAth,!0,o)})}GenerSorts(){return u(this,null,function*(){return null})}Save_TextBox_X(t,i,m,n,c){return u(this,null,function*(){const o=this.RequestVal("RefPKVal"),r=new K(o);yield r.Retrieve();const p=new x;yield p.Retrieve(B.EnumKey,r.UIBindKey);const D=new I;yield D.Retrieve("RefPKVal",o,"ExtType",t);const f=m.split(","),S=n.split(",");for(let A=0;A<p.length;A++){const l=p[A];for(let E=0;E<f.length;E++){const R=f[E],e=new N;e.MyPK=R+"_RBAction_"+l.IntKey,e.setPKVal(R+"_RBAction_"+l.IntKey),D.filter(M=>M.AttrOfOper===R).length>0!=!0&&(e.FK_MapData=r.FK_MapData,e.ExtModel="RBAction",e.ExtType=t,e.RefPKVal=o,e.AttrOfOper=R,e.Tag=S[E],e.Tag1=l.IntKey,e.Tag2=l.Lab,e.Tag3="0",yield e.Insert())}}O.info("设置成功,请关闭或者设置其他元素,进行编辑.")})}}export{lt as GPN_RBNewAttr};
