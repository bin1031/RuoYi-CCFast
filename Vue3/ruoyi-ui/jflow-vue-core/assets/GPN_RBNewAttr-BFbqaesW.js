var h=Object.defineProperty;var I=(o,a,t)=>a in o?h(o,a,{enumerable:!0,configurable:!0,writable:!0,value:t}):o[a]=t;var y=(o,a,t)=>I(o,typeof a!="symbol"?a+"":a,t);var u=(o,a,t)=>new Promise((n,p)=>{var l=s=>{try{r(t.next(s))}catch(i){p(i)}},c=s=>{try{r(t.throw(s))}catch(i){p(i)}},r=s=>s.done?n(s.value):Promise.resolve(s.value).then(l,c);r((t=t.apply(o,a)).next())});import{MapAttr as f}from"./MapAttr-DpxWWG8_.js";import{M as N,b as _}from"./MapExt-CWPuAlLF.js";import{SysEnums as x,SysEnumAttr as O}from"./SysEnum-BwM8OhZs.js";import{bb as T}from"./entry/index-C_RM7np7-1736749489674.js";import{b as B}from"./antd-Bx0gJLvA.js";import"./Events-D9tOL1Ad.js";import"./vue-CFLg8W-6.js";import"./SFTable-CVRf2lVj.js";import"./SFDBSrc-EUpGZjhG.js";class H extends T{constructor(){super("GPN_RBNewAttr");y(this,"DescAttrs",`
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
`);this.ForEntityClassID="TS.MapExt.RBAttr",this.PageTitle="新增影响的元素"}Init(){return u(this,null,function*(){this.AddGroup("A","影响的字段");const t=new f;t.setPKVal(this.RefPKVal),yield t.Retrieve();const n=t.FK_MapData,p=`SELECT OID AS No,Lab as Name FROM Sys_GroupField WHERE (CtrlType=''OR CtrlType IS NULL) AND FrmID='${n}' ORDER BY Idx`,l=`SELECT KeyOfEn AS No, Name, GroupID as GroupNo FROM Sys_MapAttr
     WHERE FK_MapData='${n}' AND UIVisible=1 
      ORDER BY Idx`;this.SelectItemsByGroupList("Attr","选择影响的字段","",!0,p,l);const c=`SELECT No,Name FROM Sys_MapDtl WHERE FK_MapData='${n}'`;this.SelectItemsByList("Dtl","影响的从表",this.DescDtl,!0,c);const r=`SELECT NoOfObj AS No,Name FROM Sys_Frmattachment WHERE FK_MapData='${n}'`;this.SelectItemsByList("Ath","影响的附件",this.DescAth,!0,r)})}GenerSorts(){return u(this,null,function*(){return null})}Save_TextBox_X(t,n,p,l,c){return u(this,null,function*(){const r=this.RequestVal("RefPKVal"),s=new f(r);yield s.Retrieve();const i=new x;yield i.Retrieve(O.EnumKey,s.UIBindKey);const S=new N;yield S.Retrieve("RefPKVal",r,"ExtType",t);const A=p.split(","),K=l.split(",");console.log(A);for(let D=0;D<i.length;D++){const m=i[D];for(let E=0;E<A.length;E++){const R=A[E],e=new _;e.MyPK=R+"_RBAction_"+m.IntKey,e.setPKVal(R+"_RBAction_"+m.IntKey),S.filter(M=>M.AttrOfOper===R).length>0!=!0&&(e.FK_MapData=s.FK_MapData,e.ExtModel="RBAction",e.ExtType=t,e.RefPKVal=r,e.AttrOfOper=R,e.Tag=K[E],e.Tag1=m.IntKey,e.Tag2=m.Lab,e.Tag3="0",yield e.Insert())}}B.info("设置成功,请关闭或者设置其他元素,进行编辑.")})}}export{H as GPN_RBNewAttr};
