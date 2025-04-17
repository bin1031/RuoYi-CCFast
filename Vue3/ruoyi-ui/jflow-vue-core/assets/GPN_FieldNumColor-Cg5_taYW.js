var N=Object.defineProperty;var d=(a,r,o)=>r in a?N(a,r,{enumerable:!0,configurable:!0,writable:!0,value:o}):a[r]=o;var u=(a,r,o)=>d(a,typeof r!="symbol"?r+"":r,o);var s=(a,r,o)=>new Promise((m,l)=>{var n=t=>{try{i(o.next(t))}catch(e){l(e)}},p=t=>{try{i(o.throw(t))}catch(e){l(e)}},i=t=>t.done?m(t.value):Promise.resolve(t.value).then(n,p);i((o=o.apply(a,r)).next())});import{MapAttr as P}from"./MapAttr-CqupD4Td.js";import{FieldNumColor as g}from"./FieldNumColor-CWWGZjxK.js";import{P as c,G as h,l as x}from"./entry/index-UPvV1eud-1744855712139.js";import"./Events-D9tOL1Ad.js";import"./vue-DEq9IAYv.js";import"./antd-CuKVyN6-.js";import"./DBAccess-C4BVhNyY.js";import"./SFTable-BAPQE70w.js";import"./SFDBSrc-BXTNwHWr.js";import"./SFPara-De14j-ew.js";import"./SFColumn-BQ49BbaL.js";import"./DataBankBase-CesfW9TG.js";import"./GloDBSrcHelper-CD3_17zK.js";import"./MapExt-C0iHfkDs.js";class V extends c{constructor(){super("GPN_FieldNumColor");u(this,"Desc1",`
  #### 帮助
  - 用设定的颜色来显示主表或者列表，从表的数据值变化。
  - 颜色    数值：>=MinVal   and 数值 < MinVal
  #### 常用色值
  - 浅粉红  LightPink
  - 深红(猩红) Crimson
  -  	紫色 Purple
  - 靛青/紫兰色  Indigo
  - 	中蓝色  MediumBlue
  - 亮钢蓝 LightSteelBlue
  - 浅绿色(水色) Aqua
  - 春绿色SpringGreen
  - 橄榄 Olive
  - 棕色 Brown
  -  	灰色  Gray
  #### 颜色值
  - 可以通过url: http://xh.5156edu.com/page/z1015m9220j18754.html  获取.
  - 
`);this.ForEntityClassID="TS.MapExt.FieldNumColor",this.PageTitle="新建颜色范围"}Init(){this.AddGroup("A","绑定正则"),this.TextBox3_NameNoNote("RegularExpressionSelf","设置颜色",this.Desc1,null,"最小值","颜色值(点帮助)","最大值")}GenerSorts(){return s(this,null,function*(){return[]})}Save_TextBox_X(o,m,l,n,p){return s(this,null,function*(){const i=this.RequestVal("RefPKVal"),t=new P(i);yield t.Retrieve();const e=new g;return e.ExtModel="FieldNumColor",e.Tag=l,e.Tag1=n,e.Tag2=p,e.FK_MapData=t.FK_MapData,e.AttrOfOper=t.KeyOfEn,e.RefPKVal=i,e.SetPara("EnName","TS.MapExt.FieldNumColor"),yield e.Insert(),new h(x.CloseAndReload,"增加成功.")})}}export{V as GPN_FieldNumColor};
