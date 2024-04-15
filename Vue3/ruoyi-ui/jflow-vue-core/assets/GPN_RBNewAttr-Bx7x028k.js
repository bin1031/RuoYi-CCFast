var M=Object.defineProperty;var _=(o,r,t)=>r in o?M(o,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[r]=t;var y=(o,r,t)=>(_(o,typeof r!="symbol"?r+"":r,t),t);var u=(o,r,t)=>new Promise((i,n)=>{var m=s=>{try{a(t.next(s))}catch(p){n(p)}},c=s=>{try{a(t.throw(s))}catch(p){n(p)}},a=s=>s.done?i(s.value):Promise.resolve(s.value).then(m,c);a((t=t.apply(o,r)).next())});import{a as K,b as I,f as N}from"./Map-CexQFNKc.js";import{SysEnums as x,SysEnumAttr as B}from"./SysEnum-CsgdiQ0U.js";import{PageBaseGroupNew as F}from"./PageBaseGroupNew-DW_6QNYN.js";import{f as O}from"./antd-7b27jOKk.js";import"./Attrs-CvPMgDdJ.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-QDvYkfRq.js";import"./entry/index-BvUlg1FH-1713174065496.js";import"./vue-D_JyjWda.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-BBjqhsU8.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-DvATCnSZ.js";import"./Config-DX-PNn_l.js";import"./UAC-BR8jbjer.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-CrU9U6J3.js";import"./EnMapExt-CVSC0tuD.js";import"./EntityMyPK-0N56e8Vg.js";import"./Entities-DkC7Cymy.js";import"./EntityNoName-ClodctWX.js";import"./BSEntity-R1GjI7o5.js";import"./Events-D9tOL1Ad.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";class it extends F{constructor(){super("GPN_RBNewAttr");y(this,"DescAttrs",`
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
      ORDER BY Idx`;this.SelectItemsByGroupList("Attr","选择影响的字段","",!0,n,m);const c=`SELECT No,Name FROM Sys_MapDtl WHERE FK_MapData='${i}'`;this.SelectItemsByList("Dtl","影响的从表",this.DescDtl,!0,c);const a=`SELECT NoOfObj AS No,Name FROM Sys_Frmattachment WHERE FK_MapData='${i}'`;this.SelectItemsByList("Ath","影响的附件",this.DescAth,!0,a)})}GenerSorts(){return u(this,null,function*(){return null})}Save_TextBox_X(t,i,n,m,c){return u(this,null,function*(){const a=this.RequestVal("RefPKVal"),s=new K(a);yield s.Retrieve();const p=new x;yield p.Retrieve(B.EnumKey,s.UIBindKey);const D=new I;yield D.Retrieve("RefPKVal",a,"ExtType",t);const f=n.split(","),S=m.split(",");for(let A=0;A<p.length;A++){const l=p[A];for(let E=0;E<f.length;E++){const R=f[E],e=new N;e.MyPK=R+"_RBAction_"+l.IntKey,e.setPKVal(R+"_RBAction_"+l.IntKey),D.filter(h=>h.AttrOfOper===R).length>0!=!0&&(e.FK_MapData=s.FK_MapData,e.ExtModel="RBAction",e.ExtType=t,e.RefPKVal=a,e.AttrOfOper=R,e.Tag=S[E],e.Tag1=l.IntKey,e.Tag2=l.Lab,e.Tag3="0",yield e.Insert())}}O.info("设置成功,请关闭或者设置其他元素,进行编辑.")})}}export{it as GPN_RBNewAttr};
