var E=Object.defineProperty;var P=(a,r,t)=>r in a?E(a,r,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[r]=t;var f=(a,r,t)=>P(a,typeof r!="symbol"?r+"":r,t);var u=(a,r,t)=>new Promise((i,l)=>{var A=s=>{try{n(t.next(s))}catch(o){l(o)}},h=s=>{try{n(t.throw(s))}catch(o){l(o)}},n=s=>s.done?i(s.value):Promise.resolve(s.value).then(A,h);n((t=t.apply(a,r)).next())});import{MapAttr as x}from"./MapAttr-D8CQNjNz.js";import{b as S,M as I}from"./MapExt-DZeFodAN.js";import{SysEnums as _}from"./SysEnum-CqWmQMah.js";import{P as M,K as y}from"./entry/index-BYomc_Fl-1749084528906.js";import{b as d}from"./antd-KleDYVtK.js";import"./Events-D9tOL1Ad.js";import"./form-pA-UwV0J.js";import"./vue-DEq9IAYv.js";import"./SFTable-Tn99I9ym.js";import"./SFDBSrc-W835P7Ex.js";class j extends M{constructor(){super("GPN_RBNewAttr");f(this,"DescAttrs",`
  #### 帮助
  - 什么是正则表达式，请baidu，这个名词。
  - 系统已经帮您准备一个常用正则表达式.
  - 请选择正确的事件，然后根据事件选择表达式.
  - 比如: 校验文本框是否是电话号码，应该在失去焦点，而不能在双击事件.
  #### 图例
  - 电话号码校验
  
`);f(this,"DescDtl",`
  #### 帮助
  - 自定义正则表达式, 请在文本框输入正则表达式，然后执行创建。
  - 请正确的选择事件然.
`);f(this,"DescAth",`
  #### 帮助
  - 自定义函数，就是在服务器上创建一个js文件，写入一个函数.
`);this.ForEntityClassID="TS.MapExt.RBAttr",this.PageTitle="新增影响的元素"}Init(){return u(this,null,function*(){this.AddGroup("A","影响的字段");const t=new x;t.setPKVal(this.RefPKVal),yield t.Retrieve();const i=t.FK_MapData;this.SelectItemsByGroupList("Attr","选择影响的字段","",!0,y.SQLOfRBNewGroup(i),y.SQLOfFrmSummaryFields(i)),this.SelectItemsByList("Dtl","影响的从表",this.DescDtl,!0,y.SQLOfDtls(i)),this.SelectItemsByList("Ath","影响的附件",this.DescAth,!0,y.SQLOfFullAth(i))})}GenerSorts(){return u(this,null,function*(){return null})}Save_TextBox_X(t,i,l,A,h){return u(this,null,function*(){const n=this.RequestVal("RefPKVal"),s=new x(n);yield s.Retrieve();const o=new _;yield o.Retrieve("EnumKey",s.UIBindKey);const R=new S;yield R.Retrieve("RefPKVal",n,"ExtType",t);const w=l.split(","),D=A.split(",");for(let K=0;K<o.length;K++){const p=o[K];for(let m=0;m<w.length;m++){const c=w[m],e=new I;e.MyPK=c+"_RBAction_"+p.IntKey,e.setPKVal(c+"_RBAction_"+p.IntKey),R.filter(B=>B.AttrOfOper===c).length>0!=!0&&(e.FK_MapData=s.FK_MapData,e.ExtModel="RBAction",e.ExtType=t,e.RefPKVal=n,e.AttrOfOper=c,e.Tag=D[m],e.Tag1=p.IntKey,e.Tag2=p.Lab,e.Tag3="0",yield e.Insert())}}d.info("设置成功,请关闭或者设置其他元素,进行编辑.")})}}export{j as GPN_RBNewAttr};
