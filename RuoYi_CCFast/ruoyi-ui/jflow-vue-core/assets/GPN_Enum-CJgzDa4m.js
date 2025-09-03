var b=Object.defineProperty;var M=(o,r,s)=>r in o?b(o,r,{enumerable:!0,configurable:!0,writable:!0,value:s}):o[r]=s;var I=(o,r,s)=>M(o,typeof r!="symbol"?r+"":r,s);var T=(o,r,s)=>new Promise((p,S)=>{var w=t=>{try{i(s.next(t))}catch(e){S(e)}},N=t=>{try{i(s.throw(t))}catch(e){S(e)}},i=t=>t.done?p(t.value):Promise.resolve(t.value).then(w,N);i((s=s.apply(o,r)).next())});import{SysEnumMain as C}from"./SysEnumMain-Cyj6DwBm.js";import{P as K,W as d,C as O,G as m,k as u,ab as U,q as g,o as B}from"./entry/index-CrOumEr0-1756890935465.js";import{isConvertibleToNumber as P}from"./stringUtils-keGhce_r.js";import{b as G}from"./antd-MhMRpmW_.js";import"./SysEnum-DlOTc-r2.js";import"./vue-DIUZ-5Ar.js";const y=class y extends K{constructor(){super("GPN_Enum"),this.PageTitle="新建枚举",this.ForEntityClassID="TS.FrmUI.SysEnumMain"}Init(){this.AddGroup("B","新建枚举"),this.TextBox3_NameNoNote("NewIntEnum","新建int类型枚举",y.NewIntEnum,"","枚举ID","枚举名称","请输入内容(比如:男,女)",""),this.TextBox3_NameNoNote("NewEnum","新建int类型枚举",y.NewEnum,"","枚举ID","枚举名称","请输入内容(比如:男,女)","")}GenerSorts(){return T(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(r,s,p,S,w){return T(this,null,function*(){const N=p,i=S;let t=w.trim();const e=new C;if(d.CCBPMRunModel==O.Single?e.No=i:e.No=d.OrgNo+"_"+i,e.EnumKey=i,(yield e.IsExits())===!0){G.warning("枚举值已经存在"+i);return}if(e.Name=N,e.OrgNo=d.OrgNo,t=t.replaceAll("，",","),t=t.replaceAll("＠","@"),t=t.replaceAll("＝","="),r==="NewEnum"){if(!t.includes(",")&&!t.includes("@"))return new m(u.Error,"多个枚举值使用 , 或 @ 符号分开.");for(let n=0;n<20;n++)e.SetValByKey("Idx"+n,n);let c=0;t.indexOf("@")==-1?t.split(",").forEach((l,a)=>{e.SetValByKey("Idx"+a,a),e.SetValByKey("Val"+a,l)}):U(t).forEach((l,a)=>{const[x,h]=l.split("=");P(x)==!1&&(c=1),e.SetValByKey("Idx"+a,x),e.SetValByKey("Val"+a,h)}),e.EnumType=c,e.CfgVal=t;const E=c===0?"TS.FrmUI.SysEnumMainInt":"TS.FrmUI.SysEnumMainString";e.SetPara("EnName",E);try{yield e.Insert()}catch(n){yield e.Insert()}yield e.SaveDtls();const f=g.UrlEn(E,e.No);return new m(u.GoToUrl,f)}if(r==="NewStrEnum"){if(t.indexOf(",")==-1)return new m(u.Error,"多个枚举值使用逗号分开.");if(t.indexOf("@")==-1){const E=t.split(",");let f="",n=-1;E.forEach(l=>{if(n++,l.indexOf("=")==-1)return new m(u.Error,"枚举键和枚举值使用等号连接.");const a=l.split("=");if(B.IsNullOrEmpty(a[0]))return new m(u.Error,"请填写枚举键.");if(B.IsNullOrEmpty(a[1]))return new m(u.Error,"请填写枚举值.");f+="@"+l,e.SetValByKey("Idx"+n,a[0]),e.SetValByKey("Val"+n,a[1])}),t=f}e.EnumType=1,e.EnumKey=i,e.Name=N,e.CfgVal=t,e.SetPara("EnName","TS.FrmUI.SysEnumMainString");try{yield e.Insert()}catch(E){yield e.Insert()}yield e.SaveDtls();const c=g.UrlEn("TS.FrmUI.SysEnumMainString",e.No);return new m(u.GoToUrl,c)}})}};I(y,"NewEnum",`
  #### 帮助
  - 填写格式: 枚举值=枚举标签;
  - 例如1: @ty=团员@dy=党员@qz=群众
  - 例如2: @shijia=事假@bingjia=病假@hunjia=婚假
  #### 数据存储.
  - string类型的枚举也称为标记枚举,字母存储一个列,标签存储一个列.
  - 在表单里字段是abc,那系统就会自动创建一个影子字段 abcT.
  - abc字段存储的是标记, abcT存储的是标签.
  - 这一点与外部数据源存储一致.
  `),I(y,"NewIntEnum",`
  #### 帮助
  - 填写格式0: 事假,病假,其它
  - 填写格式1: 团员,党员,群众
  - 填写格式2: @0=团员@1=党员@2=群众
  #### 数据存储
  - int类型的枚举值是常用的数据类型，ccfrom是格式化的存储到数据表里.
  - 创建一个int类型的字段，用于存储枚举的数据.
  `);let V=y;export{V as GPN_Enum};
