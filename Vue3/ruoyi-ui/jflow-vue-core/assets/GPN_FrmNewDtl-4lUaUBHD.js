var f=Object.defineProperty;var S=(m,o,t)=>o in m?f(m,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):m[o]=t;var p=(m,o,t)=>(S(m,typeof o!="symbol"?o+"":o,t),t);var n=(m,o,t)=>new Promise((F,a)=>{var N=i=>{try{r(t.next(i))}catch(s){a(s)}},_=i=>{try{r(t.throw(i))}catch(s){a(s)}},r=i=>i.done?F(i.value):Promise.resolve(i.value).then(N,_);r((t=t.apply(m,o)).next())});import{FrmNodeAttr as w}from"./FrmNode-BZZdCHZ6.js";import{FrmNodeFields as P}from"./FrmNodeField-EzYJcB8d.js";import{PageBaseGroupNew as u}from"./PageBaseGroupNew-BOCbk3bG.js";import{FrmNodeCtrlSln as d}from"./FrmNodeCtrlSln-DZoNqexy.js";import M from"./BSEntity-NhA5yziU.js";import{f as E}from"./antd-bxgYqXvL.js";import"./UAC-CQQW0w-B.js";import"./entry/index-B8LV66Yq-1711106914228.js";import"./vue-DQhlw3Fp.js";import"./Map-B3DQZdLL.js";import"./Attrs-BA5LgYJz.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DAH1XG6G.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-BIkSBShB.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-DeGrIgTa.js";import"./RefMethod-pkK99_Sa.js";import"./Config-B_WBn3-T.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Cc8NRwXN.js";import"./EnMapExt-25wET449.js";import"./EntityMyPK-mZ7_lwI_.js";import"./Entities-B_wY8bsy.js";import"./Group-D-E0jV6Y.js";import"./Page-VNcEBa-D.js";import"./EnumLab-mdeofZu2.js";import"./MapDtlSln-Ck8Jpf_2.js";import"./EntityNoName-BfU375Wb.js";import"./FrmAttachmentSln-Cs3j-rc4.js";import"./FrmAttachment-MCU7AcuX.js";class at extends u{constructor(){super("GPN_FrmNewDtl");p(this,"DescAttrs",`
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
`);this.ForEntityClassID="TS.AttrNode.MapDtlSln",this.PageTitle="从表权限"}Init(){return n(this,null,function*(){this.AddGroup("A","从表权限");const t=new d;t.setPKVal(this.RefPKVal),yield t.Retrieve();const a=`SELECT No,Name FROM Sys_MapDtl WHERE FK_MapData='${t.FK_Frm}' AND FK_Node=0 `;this.SelectItemsByList("Dtl","影响的从表",this.DescDtl,!0,a)})}GenerSorts(){return n(this,null,function*(){return null})}Save_TextBox_X(t,F,a,N,_){return n(this,null,function*(){const r=new d;r.setPKVal(this.RefPKVal),yield r.Retrieve();const i=r.FK_Frm;yield new P().Retrieve(w.FK_Node,r.FK_Node,"FK_MapData",i);const K=a.split(",");for(let l=0;l<K.length;l++){const c=K[l],D=c+"_"+r.FK_Node,e=new M("BP.WF.Template.Frm.MapDtlExt");e.setPK(D),(yield e.RetrieveFromDBSources())==0?(e.setPK(c),yield e.RetrieveFromDBSources(),e.setPK(D),e.FK_Node=r.FK_Node,e.FK_MapData=r.FK_Frm,e.No=D,e.setPara("EnName","TS.Frm.MapDtlExt"),yield e.Insert(),yield e.DoMethodReturnString("InitAttrsOfSelf")):e.FK_MapData!=r.FK_Frm+"_"+r.FK_Node&&(e.FK_MapData=r.FK_Frm+"_"+r.FK_Node,e.setPara("EnName","TS.Frm.MapDtlExt"),yield e.Update())}E.info("设置成功,请关闭或者设置其他元素,进行编辑.")})}}export{at as GPN_FrmNewDtl};
