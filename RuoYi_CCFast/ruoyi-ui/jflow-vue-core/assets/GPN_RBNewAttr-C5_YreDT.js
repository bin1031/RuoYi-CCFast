var E=Object.defineProperty;var P=(r,a,t)=>a in r?E(r,a,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[a]=t;var u=(r,a,t)=>P(r,typeof a!="symbol"?a+"":a,t);var f=(r,a,t)=>new Promise((n,l)=>{var A=s=>{try{i(t.next(s))}catch(o){l(o)}},R=s=>{try{i(t.throw(s))}catch(o){l(o)}},i=s=>s.done?n(s.value):Promise.resolve(s.value).then(A,R);i((t=t.apply(r,a)).next())});import{P as S,b1 as x,J as y}from"./entry/index-UGeOqSxJ-1753747838344.js";import{b as I,M as _}from"./MapExt-BduPeYKG.js";import{SysEnums as M}from"./SysEnum-BKJd5NVW.js";import{b as d}from"./antd-BDYKjsnJ.js";import"./vue-Csu46N3s.js";class v extends S{constructor(){super("GPN_RBNewAttr");u(this,"DescAttrs",`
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
`);this.ForEntityClassID="TS.MapExt.RBAttr",this.PageTitle="新增影响的元素"}Init(){return f(this,null,function*(){this.AddGroup("A","影响的字段");const t=new x;t.setPKVal(this.RefPKVal),yield t.Retrieve();const n=t.FK_MapData;this.SelectItemsByGroupList("Attr","选择影响的字段","",!0,y.SQLOfRBNewGroup(n),y.SQLOfFrmSummaryFields(n)),this.SelectItemsByList("Dtl","影响的从表",this.DescDtl,!0,y.SQLOfDtls(n)),this.SelectItemsByList("Ath","影响的附件",this.DescAth,!0,y.SQLOfFullAth(n))})}GenerSorts(){return f(this,null,function*(){return null})}Save_TextBox_X(t,n,l,A,R){return f(this,null,function*(){const i=this.RequestVal("RefPKVal"),s=new x(i);yield s.Retrieve();const o=new M;yield o.Retrieve("EnumKey",s.UIBindKey);const w=new I;yield w.Retrieve("RefPKVal",i,"ExtType",t);const h=l.split(","),D=A.split(",");console.log(h);for(let K=0;K<o.length;K++){const c=o[K];for(let p=0;p<h.length;p++){const m=h[p],e=new _;e.MyPK=m+"_RBAction_"+c.IntKey,e.setPKVal(m+"_RBAction_"+c.IntKey),w.filter(B=>B.AttrOfOper===m).length>0!=!0&&(e.FK_MapData=s.FK_MapData,e.ExtModel="RBAction",e.ExtType=t,e.RefPKVal=i,e.AttrOfOper=m,e.Tag=D[p],e.Tag1=c.IntKey,e.Tag2=c.Lab,e.Tag3="0",yield e.Insert())}}d.info("设置成功,请关闭或者设置其他元素,进行编辑.")})}}export{v as GPN_RBNewAttr};
