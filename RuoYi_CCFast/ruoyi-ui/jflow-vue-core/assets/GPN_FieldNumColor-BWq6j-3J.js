var N=Object.defineProperty;var d=(o,a,r)=>a in o?N(o,a,{enumerable:!0,configurable:!0,writable:!0,value:r}):o[a]=r;var m=(o,a,r)=>d(o,typeof a!="symbol"?a+"":a,r);var u=(o,a,r)=>new Promise((p,i)=>{var n=t=>{try{l(r.next(t))}catch(e){i(e)}},s=t=>{try{l(r.throw(t))}catch(e){i(e)}},l=t=>t.done?p(t.value):Promise.resolve(t.value).then(n,s);l((r=r.apply(o,a)).next())});import{V as c,bc as g,G as P,k as h}from"./entry/index-B6rqEUac-1763899207088.js";import{FieldNumColor as x}from"./FieldNumColor-Ba1mD41T.js";import"./vue-D0O2LKXO.js";import"./antd-BlWSGu0I.js";import"./MapExt-Di_QsW8L.js";class R extends c{constructor(){super("GPN_FieldNumColor");m(this,"Desc1",`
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
`);this.ForEntityClassID="TS.MapExt.FieldNumColor",this.PageTitle="新建颜色范围"}Init(){this.AddGroup("A","绑定正则"),this.TextBox3_NameNoNote("RegularExpressionSelf","设置颜色",this.Desc1,null,"最小值","颜色值(点帮助)","最大值")}GenerSorts(){return u(this,null,function*(){return[]})}Save_TextBox_X(r,p,i,n,s){return u(this,null,function*(){const l=this.RequestVal("RefPKVal"),t=new g(l);yield t.Retrieve();const e=new x;return e.ExtModel="FieldNumColor",e.Tag=i,e.Tag1=n,e.Tag2=s,e.FK_MapData=t.FK_MapData,e.AttrOfOper=t.KeyOfEn,e.RefPKVal=l,e.SetPara("EnName","TS.MapExt.FieldNumColor"),yield e.Insert(),new P(h.CloseAndReload,"增加成功.")})}}export{R as GPN_FieldNumColor};
