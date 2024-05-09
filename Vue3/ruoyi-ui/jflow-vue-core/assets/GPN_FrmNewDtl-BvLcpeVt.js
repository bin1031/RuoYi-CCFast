var f=Object.defineProperty;var S=(a,o,t)=>o in a?f(a,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):a[o]=t;var p=(a,o,t)=>(S(a,typeof o!="symbol"?o+"":o,t),t);var n=(a,o,t)=>new Promise((F,m)=>{var N=i=>{try{r(t.next(i))}catch(s){m(s)}},_=i=>{try{r(t.throw(i))}catch(s){m(s)}},r=i=>i.done?F(i.value):Promise.resolve(i.value).then(N,_);r((t=t.apply(a,o)).next())});import{FrmNodeAttr as w}from"./FrmNode-B0XS-iLB.js";import{FrmNodeFields as P}from"./FrmNodeField-DRal42KE.js";import{PageBaseGroupNew as u}from"./PageBaseGroupNew-C1f2Dqas.js";import{FrmNodeCtrlSln as d}from"./FrmNodeCtrlSln-BwnHE2Xd.js";import M from"./BSEntity-BjZ0MsOq.js";import{f as E}from"./antd-CNeq-Lum.js";import"./UAC-BLq0l7mQ.js";import"./entry/index-BSHCvnYS-1715227668914.js";import"./vue-BELWaG5H.js";import"./Map-DaJJGl-W.js";import"./Attrs-B3EJItRE.js";import"./EnumLab-ouq2Z18k.js";import"./Attr-5-n6SgZE.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-BCt6vpgE.js";import"./EnMapExt-DiN_7kQJ.js";import"./EntityMyPK-CjrjYcEL.js";import"./Entities-CcpKESzn.js";import"./EntityNoName-0NWMTgM7.js";import"./Events-D9tOL1Ad.js";import"./Group-D-E0jV6Y.js";import"./Page-BJaEdL3h.js";import"./EnumLab-mdeofZu2.js";import"./MapDtlSln-DLw_oHEZ.js";import"./FrmAttachmentSln-Bq5C89-c.js";import"./FrmAttachment-BeqBcbIt.js";class rt extends u{constructor(){super("GPN_FrmNewDtl");p(this,"DescAttrs",`
  #### 帮助
  - 什么是正则表达式，请baidu，这个名词。
  - 系统已经帮您准备一个常用正则表达式.
  - 请选择正确的事件，然后根据事件选择表达式.
  - 比如: 校验文本框是否是电话号码，应该在失去焦点，而不能在双击事件.
  #### 图例
  - 电话号码校验
  - 
`);p(this,"DescDtl",`
  #### 帮助
  - 自定义正则表达式, 请在文本框输入正则表达式，然后执行创建。
  - 请正确的选择事件然.
`);p(this,"DescAth",`
  #### 帮助
  - 自定义函数，就是在服务器上创建一个js文件，写入一个函数.
`);this.ForEntityClassID="TS.AttrNode.MapDtlSln",this.PageTitle="从表权限"}Init(){return n(this,null,function*(){this.AddGroup("A","从表权限");const t=new d;t.setPKVal(this.RefPKVal),yield t.Retrieve();const m=`SELECT No,Name FROM Sys_MapDtl WHERE FK_MapData='${t.FK_Frm}' AND FK_Node=0 `;this.SelectItemsByList("Dtl","影响的从表",this.DescDtl,!0,m)})}GenerSorts(){return n(this,null,function*(){return null})}Save_TextBox_X(t,F,m,N,_){return n(this,null,function*(){const r=new d;r.setPKVal(this.RefPKVal),yield r.Retrieve();const i=r.FK_Frm;yield new P().Retrieve(w.FK_Node,r.FK_Node,"FK_MapData",i);const K=m.split(",");for(let l=0;l<K.length;l++){const c=K[l],D=c+"_"+r.FK_Node,e=new M("BP.WF.Template.Frm.MapDtlExt");e.setPK(D),(yield e.RetrieveFromDBSources())==0?(e.setPK(c),yield e.RetrieveFromDBSources(),e.setPK(D),e.FK_Node=r.FK_Node,e.FK_MapData=r.FK_Frm,e.No=D,e.setPara("EnName","TS.Frm.MapDtlExt"),yield e.Insert(),yield e.DoMethodReturnString("InitAttrsOfSelf")):e.FK_MapData!=r.FK_Frm+"_"+r.FK_Node&&(e.FK_MapData=r.FK_Frm+"_"+r.FK_Node,e.setPara("EnName","TS.Frm.MapDtlExt"),yield e.Update())}E.info("设置成功,请关闭或者设置其他元素,进行编辑.")})}}export{rt as GPN_FrmNewDtl};
