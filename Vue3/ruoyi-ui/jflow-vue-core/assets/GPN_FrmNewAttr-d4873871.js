var f=Object.defineProperty;var u=(a,s,e)=>s in a?f(a,s,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[s]=e;var c=(a,s,e)=>(u(a,typeof s!="symbol"?s+"":s,e),e);var p=(a,s,e)=>new Promise((i,F)=>{var l=t=>{try{o(e.next(t))}catch(n){F(n)}},m=t=>{try{o(e.throw(t))}catch(n){F(n)}},o=t=>t.done?i(t.value):Promise.resolve(t.value).then(l,m);o((e=e.apply(a,s)).next())});import{fc as A,s as S}from"./index-68beeb37.js";import{FrmNode as y,FrmNodeAttr as _}from"./FrmNode-1a86fa9e.js";import{FrmNodeFields as R,FrmNodeField as h}from"./FrmNodeField-4185443a.js";import{MapAttr as M}from"./MapAttr-b9cf931d.js";import"./Events-141c34ea.js";class g extends A{constructor(){super("GPN_FrmNewAttr");c(this,"DescAttrs",`
  #### 帮助
  - 什么是正则表达式，请baidu，这个名词。
  - 系统已经帮您准备一个常用正则表达式.
  - 请选择正确的事件，然后根据事件选择表达式.
  - 比如: 校验文本框是否是电话号码，应该在失去焦点，而不能在双击事件.
  #### 图例
  - 电话号码校验
  - 
`);c(this,"DescDtl",`
  #### 帮助
  - 自定义正则表达式, 请在文本框输入正则表达式，然后执行创建。
  - 请正确的选择事件然.
`);c(this,"DescAth",`
  #### 帮助
  - 自定义函数，就是在服务器上创建一个js文件，写入一个函数.
`);this.ForEntityClassID="TS.AttrNode.FrmNodeField",this.PageTitle="新增影响的元素"}Init(){return p(this,null,function*(){this.AddGroup("A","影响的字段");const e=new M;e.setPKVal(this.RefPKVal),yield e.Retrieve();const i=e.FK_MapData,F=`SELECT OID AS No,Lab as Name FROM Sys_GroupField WHERE CtrlType='' AND FrmID='${i}' ORDER BY Idx`,l=`SELECT KeyOfEn AS No, Name, GroupID as GroupNo FROM Sys_MapAttr
     WHERE FK_MapData='${i}' AND UIVisible=1 
      ORDER BY Idx`;this.SelectItemsByGroupList("Attr","选择影响的字段","",!0,F,l);const m=`SELECT No,Name FROM Sys_MapDtl WHERE FK_MapData='${i}'`;this.SelectItemsByList("Dtl","影响的从表",this.DescDtl,!0,m);const o=`SELECT NoOfObj AS No,Name FROM Sys_Frmattachment WHERE FK_MapData='${i}'`;this.SelectItemsByList("Ath","影响的附件",this.DescAth,!0,o)})}GenerSorts(){return p(this,null,function*(){return null})}Save_TextBox_X(e,i,F,l,m){return p(this,null,function*(){const o=this.RequestVal("RefPKVal");alert(o);const t=new y(o);yield t.Retrieve();const n=new R;yield n.Retrieve(_.FK_Node,t.FK_Node,_.FK_Frm,t.FK_Frm);const K=F.split(","),D=l.split(",");for(let N=0;N<K.length;N++){const d=K[N],r=new h;r.MyPK=t.FK_Frm+"_"+t.FK_Node+"_"+d,r.setPKVal(r.MyPK),n.filter(E=>E.AttrOfOper===d).length>0!=!0&&(r.FK_Flow=t.FK_Flow,r.FK_Node=t.FK_Node,r.FK_MapData=t.FK_Frm,r.KeyOfEn=d,r.Name=D[N],r.EleType="Field",yield r.Insert())}S.info("设置成功,请关闭或者设置其他元素,进行编辑.")})}}export{g as GPN_FrmNewAttr};
