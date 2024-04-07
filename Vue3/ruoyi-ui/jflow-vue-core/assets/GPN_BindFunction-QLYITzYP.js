var g=Object.defineProperty;var y=(i,o,t)=>o in i?g(i,o,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[o]=t;var m=(i,o,t)=>(y(i,typeof o!="symbol"?o+"":o,t),t);var x=(i,o,t)=>new Promise((l,n)=>{var u=r=>{try{a(t.next(r))}catch(p){n(p)}},S=r=>{try{a(t.throw(r))}catch(p){n(p)}},a=r=>r.done?l(r.value):Promise.resolve(r.value).then(u,S);a((t=t.apply(i,o)).next())});import{MapAttr as h}from"./MapAttr-6nat0CLV.js";import{BindFunction as d}from"./BindFunction-Coy7zLeH.js";import{RegularExpressionFactory as f}from"./RegularExpressionFactory-wBuqmgTA.js";import{PageBaseGroupNew as T}from"./PageBaseGroupNew-_TgO8CbL.js";import"./UAC-DLBlKWjS.js";import"./entry/index-BvRMAq0p-1712492094059.js";import"./vue-D_JyjWda.js";import"./antd-DOCjsV4W.js";import"./Map-BkyVcPMS.js";import"./Attrs-W9NDTQLV.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DpTs4Ny-.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-N-n8JtmH.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-DYBneIdb.js";import"./RefMethod-D-Xns3Pa.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Dka5PQlu.js";import"./EnMapExt-BT0shwX0.js";import"./EntityMyPK-D0wMUuTS.js";import"./Entities-4-e8iIgz.js";import"./Events-D9tOL1Ad.js";import"./DBAccess-D5vxlfsn.js";import"./MapExt-ID8szAKf.js";import"./SFTable-CgYldYQk.js";import"./EntityNoName-C09S8NE-.js";import"./SFDBSrc-CKRtQrV8.js";import"./BSEntity-Bv1K2Onq.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";class ne extends T{constructor(){super("GPN_BindFunction");m(this,"RegularExpressionLab",`
  #### 帮助
  - 什么是正则表达式，请baidu，这个名词。
  - 系统已经帮您准备一个常用正则表达式.
  - 请选择正确的事件，然后根据事件选择表达式.
  - 比如: 校验文本框是否是电话号码，应该在失去焦点，而不能在双击事件.
  #### 图例
  - 电话号码校验
  - 
`);m(this,"RegularExpressionSelf",`
  #### 帮助
  - 自定义正则表达式, 请在文本框输入正则表达式，然后执行创建。
  - 请正确的选择事件然.
`);m(this,"SelfFunc",`
  #### 帮助
  - 自定义函数，就是在服务器上创建一个js文件，写入一个函数.
  -  
`);m(this,"JSBody",`
#### 帮助
-  输入函数的脚本.
-  系统就会执行这些脚本，在您指定的事件里.
`);this.ForEntityClassID="TS.MapExt.BindFunction",this.PageTitle="新建绑定正则/函数"}Init(){this.AddGroup("A","绑定正则"),this.SelectItemsByGroupList("RegularExpressionLab","绑定正则表达式库","",!1,this.Group(),this.List()),this.TextBox2_NameNo("RegularExpressionSelf","自定义正则表达式",this.RegularExpressionSelf,"","正则表达式","提示信息",""),this.AddGroup("B","绑定函数"),this.TextBox2_NameNo("SelfFunc","绑定自定义函数",this.SelfFunc,"","函数名","备注",""),this.TextSQL("JSBody","执行函数体",this.JSBody,"输入JS脚本","","请参考下面的帮助文档.")}List(){return JSON.stringify(f.getLabs())}Group(){return JSON.stringify([{No:"onblur,onchange",Name:"onblur失去焦点,与onchange内容变化"},{No:"onblur",Name:"onblur失去焦点"},{No:"onchange",Name:"onchange内容变化"},{No:"onclick",Name:"onclick点击"},{No:"ondblclick",Name:"ondblclick双击"},{No:"onkeypress",Name:"onkeypress当键盘按键被按下并释放一个键时发生"},{No:"onkeyup",Name:"onkeyup释放键盘按键"}])}GenerSorts(){return x(this,null,function*(){return Promise.resolve([{No:"blur",Name:"blur失去焦点"},{No:"change",Name:"change内容变化"}])})}Save_TextBox_X(t,l,n,u,S){return x(this,null,function*(){const a=this.RequestVal("RefPKVal"),r=l,p=yield this.GetSortName(l),c=new h(a);yield c.Retrieve();const e=new d;e.ExtModel="BindFunction",e.Tag=r,e.Tag1=p,e.FK_MapData=c.FK_MapData,e.AttrOfOper=c.KeyOfEn,e.RefPKVal=a,e.Tag6=this.GetPageName(t);let s="TS.MapExt.BindFunction";if(t==="RegularExpressionLab"){e.ExtType="RegularExpression";const N=f.GetEn(n);e.Doc=N.Exp,e.Tag2=N.Message,s="TS.MapExt.RegularExpression"}t==="RegularExpressionSelf"&&(e.ExtType="RegularExpression",e.Doc=u,e.Tag2=n,s="TS.MapExt.RegularExpression"),t==="JSBody"&&(e.ExtType="JSBody",e.Doc=n,s="TS.MapExt.JSBody"),t==="SelfFunc"&&(e.ExtType="SelfFunc",e.Doc=u,s="TS.MapExt.SelfFunc"),e.SetPara("EnName",s),yield e.Insert();let E="";return E="/@/WF/Comm/En.vue?EnName="+s+"&PKVal="+e.MyPK,"url@"+E})}}export{ne as GPN_BindFunction};
