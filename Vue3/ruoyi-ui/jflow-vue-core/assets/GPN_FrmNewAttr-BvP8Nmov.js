var E=Object.defineProperty;var y=(s,o,t)=>o in s?E(s,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[o]=t;var K=(s,o,t)=>(y(s,typeof o!="symbol"?o+"":o,t),t);var f=(s,o,t)=>new Promise((p,m)=>{var n=i=>{try{e(t.next(i))}catch(a){m(a)}},d=i=>{try{e(t.throw(i))}catch(a){m(a)}},e=i=>i.done?p(i.value):Promise.resolve(i.value).then(n,d);e((t=t.apply(s,o)).next())});import{FrmNodeAttr as w}from"./FrmNode-BZZdCHZ6.js";import{FrmNodeFields as A,FrmNodeField as R}from"./FrmNodeField-EzYJcB8d.js";import{PageBaseGroupNew as S}from"./PageBaseGroupNew-BOCbk3bG.js";import{FrmNodeCtrlSln as u}from"./FrmNodeCtrlSln-DZoNqexy.js";import{MapAttrs as P}from"./MapAttr-D95kUl-i.js";import{f as V}from"./antd-bxgYqXvL.js";import"./UAC-CQQW0w-B.js";import"./entry/index-B8LV66Yq-1711106914228.js";import"./vue-DQhlw3Fp.js";import"./Map-B3DQZdLL.js";import"./Attrs-BA5LgYJz.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DAH1XG6G.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-BIkSBShB.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-DeGrIgTa.js";import"./RefMethod-pkK99_Sa.js";import"./Config-B_WBn3-T.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Cc8NRwXN.js";import"./EnMapExt-25wET449.js";import"./EntityMyPK-mZ7_lwI_.js";import"./Entities-B_wY8bsy.js";import"./Group-D-E0jV6Y.js";import"./Page-VNcEBa-D.js";import"./EnumLab-mdeofZu2.js";import"./MapDtlSln-Ck8Jpf_2.js";import"./EntityNoName-BfU375Wb.js";import"./FrmAttachmentSln-Cs3j-rc4.js";import"./FrmAttachment-MCU7AcuX.js";import"./Events-BFY56zvK.js";class Ft extends S{constructor(){super("GPN_FrmNewAttr");K(this,"DescAttrs",`
  #### 帮助
  - 什么是正则表达式，请baidu，这个名词。
  - 系统已经帮您准备一个常用正则表达式.
  - 请选择正确的事件，然后根据事件选择表达式.
  - 比如: 校验文本框是否是电话号码，应该在失去焦点，而不能在双击事件.
  #### 图例
  - 电话号码校验
  - 
`);K(this,"DescDtl",`
  #### 帮助
  - 自定义正则表达式, 请在文本框输入正则表达式，然后执行创建。
  - 请正确的选择事件然.
`);K(this,"DescAth",`
  #### 帮助
  - 自定义函数，就是在服务器上创建一个js文件，写入一个函数.
`);this.ForEntityClassID="TS.AttrNode.FrmNodeField",this.PageTitle="字段权限"}Init(){return f(this,null,function*(){this.AddGroup("A","字段权限");const t=new u;t.setPKVal(this.RefPKVal),yield t.Retrieve();const p=t.FK_Frm,m=`SELECT OID AS No,Lab as Name FROM Sys_GroupField WHERE CtrlType='' AND FrmID='${p}' ORDER BY Idx`,n=`SELECT KeyOfEn AS No, Name, GroupID as GroupNo FROM Sys_MapAttr
     WHERE FK_MapData='${p}' AND UIVisible=1 
      ORDER BY Idx`;this.SelectItemsByGroupList("Attr","字段权限","",!0,m,n)})}GenerSorts(){return f(this,null,function*(){return null})}Save_TextBox_X(t,p,m,n,d){return f(this,null,function*(){const e=new u;e.setPKVal(this.RefPKVal),yield e.Retrieve();const i=e.FK_Frm,a=new A;yield a.Retrieve(w.FK_Node,e.FK_Node,"FK_Frm",i);const _=new P;yield _.Retrieve("FK_MapData",i);const I=m.split(","),D=n.split(",");for(let l=0;l<I.length;l++){const F=I[l],r=new R;if(r.MyPK=e.FK_Frm+"_"+e.FK_Node+"_"+F,r.setPKVal(r.MyPK),a.filter(c=>c.KeyOfEn===F).length>0==!0)continue;const N=_.filter(c=>c.KeyOfEn==F)[0];r.FK_Flow=e.FK_Flow,r.FK_Node=e.FK_Node,r.FK_MapData=e.FK_Frm,r.KeyOfEn=F,r.Name=D[l],r.EleType="Field",r.UIIsEnable=N.UIIsEnable,r.UIVisible=N.UIVisible,r.IsNotNull=N.UIIsInput,r.DefVal=N.DefVal,yield r.Insert()}V.info("设置成功,请关闭或者设置其他元素,进行编辑.")})}}export{Ft as GPN_FrmNewAttr};
