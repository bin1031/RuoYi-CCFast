var M=Object.defineProperty;var _=(o,s,t)=>s in o?M(o,s,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[s]=t;var y=(o,s,t)=>(_(o,typeof s!="symbol"?s+"":s,t),t);var u=(o,s,t)=>new Promise((i,n)=>{var m=r=>{try{a(t.next(r))}catch(p){n(p)}},c=r=>{try{a(t.throw(r))}catch(p){n(p)}},a=r=>r.done?i(r.value):Promise.resolve(r.value).then(m,c);a((t=t.apply(o,s)).next())});import{a as K,b as I,f as N}from"./Map-R7LKWN_C.js";import{SysEnums as x,SysEnumAttr as B}from"./SysEnum-BR_fiOxK.js";import{PageBaseGroupNew as F}from"./PageBaseGroupNew-DfUdnV5x.js";import{f as O}from"./antd-CCCkxUT9.js";import"./Attrs-BfoAXiGu.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-D4WUbkqR.js";import"./entry/index-CQmH7rRW-1713343369009.js";import"./vue-D_JyjWda.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-Dz9IKQHU.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./ClassFactory-CewCwZkY.js";import"./Attr-BHMeXQ49.js";import"./Config-DX-PNn_l.js";import"./UAC-CDxo8lnT.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-5S60Bf7R.js";import"./EnMapExt-CUbHpOJ7.js";import"./EntityMyPK-DhpZMrPv.js";import"./Entities-Dh922teF.js";import"./EntityNoName-Dlr8WPKc.js";import"./BSEntity-BP3vbkx3.js";import"./Events-D9tOL1Ad.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";class pt extends F{constructor(){super("GPN_RBNewAttr");y(this,"DescAttrs",`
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
`);this.ForEntityClassID="TS.MapExt.RBAttr",this.PageTitle="新增影响的元素"}Init(){return u(this,null,function*(){this.AddGroup("A","影响的字段");const t=new K;t.setPKVal(this.RefPKVal),yield t.Retrieve();const i=t.FK_MapData,n=`SELECT OID AS No,Lab as Name FROM Sys_GroupField WHERE CtrlType='' AND FrmID='${i}' ORDER BY Idx`,m=`SELECT KeyOfEn AS No, Name, GroupID as GroupNo FROM Sys_MapAttr
     WHERE FK_MapData='${i}' AND UIVisible=1 
      ORDER BY Idx`;this.SelectItemsByGroupList("Attr","选择影响的字段","",!0,n,m);const c=`SELECT No,Name FROM Sys_MapDtl WHERE FK_MapData='${i}'`;this.SelectItemsByList("Dtl","影响的从表",this.DescDtl,!0,c);const a=`SELECT NoOfObj AS No,Name FROM Sys_Frmattachment WHERE FK_MapData='${i}'`;this.SelectItemsByList("Ath","影响的附件",this.DescAth,!0,a)})}GenerSorts(){return u(this,null,function*(){return null})}Save_TextBox_X(t,i,n,m,c){return u(this,null,function*(){const a=this.RequestVal("RefPKVal"),r=new K(a);yield r.Retrieve();const p=new x;yield p.Retrieve(B.EnumKey,r.UIBindKey);const D=new I;yield D.Retrieve("RefPKVal",a,"ExtType",t);const f=n.split(","),S=m.split(",");for(let A=0;A<p.length;A++){const l=p[A];for(let E=0;E<f.length;E++){const R=f[E],e=new N;e.MyPK=R+"_RBAction_"+l.IntKey,e.setPKVal(R+"_RBAction_"+l.IntKey),D.filter(h=>h.AttrOfOper===R).length>0!=!0&&(e.FK_MapData=r.FK_MapData,e.ExtModel="RBAction",e.ExtType=t,e.RefPKVal=a,e.AttrOfOper=R,e.Tag=S[E],e.Tag1=l.IntKey,e.Tag2=l.Lab,e.Tag3="0",yield e.Insert())}}O.info("设置成功,请关闭或者设置其他元素,进行编辑.")})}}export{pt as GPN_RBNewAttr};
