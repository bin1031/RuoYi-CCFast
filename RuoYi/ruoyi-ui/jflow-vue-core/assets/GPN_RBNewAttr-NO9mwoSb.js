var _=Object.defineProperty;var w=(r,a,t)=>a in r?_(r,a,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[a]=t;var u=(r,a,t)=>w(r,typeof a!="symbol"?a+"":a,t);var y=(r,a,t)=>new Promise((i,p)=>{var m=s=>{try{n(t.next(s))}catch(o){p(o)}},R=s=>{try{n(t.throw(s))}catch(o){p(o)}},n=s=>s.done?i(s.value):Promise.resolve(s.value).then(m,R);n((t=t.apply(r,a)).next())});import{MapAttr as h}from"./MapAttr-Hcm614f3.js";import{b as x,M as B}from"./MapExt-B2_PTsFl.js";import{SysEnums as F}from"./SysEnum-BluaZ-fT.js";import{P,F as S}from"./entry/index-DA4cOIAl-1745895433327.js";import{b as I}from"./antd-QThCgqNC.js";import"./Events-D9tOL1Ad.js";import"./vue-B6GVRDGm.js";import"./SFTable-Dd0YuJEF.js";import"./SFDBSrc-C6ZWmmV5.js";class Q extends P{constructor(){super("GPN_RBNewAttr");u(this,"DescAttrs",`
  #### 帮助
  - 什么是正则表达式，请baidu，这个名词。
  - 系统已经帮您准备一个常用正则表达式.
  - 请选择正确的事件，然后根据事件选择表达式.
  - 比如: 校验文本框是否是电话号码，应该在失去焦点，而不能在双击事件.
  #### 图例
  - 电话号码校验
  
`);u(this,"DescDtl",`
  #### 帮助
  - 自定义正则表达式, 请在文本框输入正则表达式，然后执行创建。
  - 请正确的选择事件然.
`);u(this,"DescAth",`
  #### 帮助
  - 自定义函数，就是在服务器上创建一个js文件，写入一个函数.
`);this.ForEntityClassID="TS.MapExt.RBAttr",this.PageTitle="新增影响的元素"}Init(){return y(this,null,function*(){this.AddGroup("A","影响的字段");const t=new h;t.setPKVal(this.RefPKVal),yield t.Retrieve();const i=t.FK_MapData;this.SelectItemsByGroupList("Attr","选择影响的字段","",!0,S.SQLOfRBNewGroup(i),S.SQLOfFrmSummaryFields(i));const p=`SELECT No,Name FROM Sys_MapDtl WHERE FK_MapData='${i}'`;this.SelectItemsByList("Dtl","影响的从表",this.DescDtl,!0,p);const m=`SELECT NoOfObj AS No,Name FROM Sys_Frmattachment WHERE FK_MapData='${i}'`;this.SelectItemsByList("Ath","影响的附件",this.DescAth,!0,m)})}GenerSorts(){return y(this,null,function*(){return null})}Save_TextBox_X(t,i,p,m,R){return y(this,null,function*(){const n=this.RequestVal("RefPKVal"),s=new h(n);yield s.Retrieve();const o=new F;yield o.Retrieve("EnumKey",s.UIBindKey);const A=new x;yield A.Retrieve("RefPKVal",n,"ExtType",t);const K=p.split(","),D=m.split(",");for(let E=0;E<o.length;E++){const c=o[E];for(let l=0;l<K.length;l++){const f=K[l],e=new B;e.MyPK=f+"_RBAction_"+c.IntKey,e.setPKVal(f+"_RBAction_"+c.IntKey),A.filter(M=>M.AttrOfOper===f).length>0!=!0&&(e.FK_MapData=s.FK_MapData,e.ExtModel="RBAction",e.ExtType=t,e.RefPKVal=n,e.AttrOfOper=f,e.Tag=D[l],e.Tag1=c.IntKey,e.Tag2=c.Lab,e.Tag3="0",yield e.Insert())}}I.info("设置成功,请关闭或者设置其他元素,进行编辑.")})}}export{Q as GPN_RBNewAttr};
