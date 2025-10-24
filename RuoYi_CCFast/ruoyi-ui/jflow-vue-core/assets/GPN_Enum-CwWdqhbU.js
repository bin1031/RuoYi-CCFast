var M=Object.defineProperty;var b=(l,r,s)=>r in l?M(l,r,{enumerable:!0,configurable:!0,writable:!0,value:s}):l[r]=s;var I=(l,r,s)=>b(l,typeof r!="symbol"?r+"":r,s);var T=(l,r,s)=>new Promise((N,E)=>{var w=t=>{try{i(s.next(t))}catch(e){E(e)}},S=t=>{try{i(s.throw(t))}catch(e){E(e)}},i=t=>t.done?N(t.value):Promise.resolve(t.value).then(w,S);i((s=s.apply(l,r)).next())});import{SysEnumMain as K}from"./SysEnumMain-CXM_syC3.js";import{V as O,W as d,l as U,G as m,k as u,af as C,t as V,q as x}from"./entry/index-CAik1gEW-1761303463927.js";import{isConvertibleToNumber as G}from"./stringUtils-C_M_odsx.js";import{b as P}from"./antd-COCqnrzr.js";import"./SysEnum-DzUNFPir.js";import"./vue-DTi-L95t.js";const f=class f extends O{constructor(){super("GPN_Enum"),this.PageTitle="新建枚举",this.ForEntityClassID="TS.FrmUI.SysEnumMain"}Init(){this.AddGroup("B","新建枚举"),this.TextBox3_NameNoNote("NewEnum","新建枚举",f.NewIntEnum,"","枚举ID","枚举名称","请输入内容(比如:男,女)","")}GenerSorts(){return T(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(r,s,N,E,w){return T(this,null,function*(){const S=N,i=E;let t=w.trim();const e=new K;if(d.CCBPMRunModel==U.Single?e.No=i:e.No=d.OrgNo+"_"+i,e.EnumKey=i,(yield e.IsExits())===!0){P.warning("枚举值已经存在"+i);return}if(e.Name=S,e.OrgNo=d.OrgNo,t=t.replaceAll("，",","),t=t.replaceAll("＠","@"),t=t.replaceAll("＝","="),r==="NewEnum"){if(!t.includes(",")&&!t.includes("@"))return new m(u.Error,"多个枚举值使用 , 或 @ 符号分开.");for(let n=0;n<20;n++)e.SetValByKey("Idx"+n,n);let y=0;t.indexOf("@")==-1?t.split(",").forEach((o,a)=>{e.SetValByKey("Idx"+a,a),e.SetValByKey("Val"+a,o)}):C(t).forEach((o,a)=>{const[g,h]=o.split("=");G(g)==!1&&(y=1),e.SetValByKey("Idx"+a,g),e.SetValByKey("Val"+a,h)}),e.EnumType=y,e.CfgVal=t;const c=y===0?"TS.FrmUI.SysEnumMainInt":"TS.FrmUI.SysEnumMainString";e.SetPara("EnName",c);try{yield e.Insert()}catch(n){yield e.Insert()}yield e.SaveDtls();const p=V.UrlEn(c,e.No);return new m(u.GoToUrl,p)}if(r==="NewEnum"){if(t.indexOf(",")==-1)return new m(u.Error,"多个枚举值使用逗号分开.");if(t.indexOf("@")==-1){const c=t.split(",");let p="",n=-1;c.forEach(o=>{if(n++,o.indexOf("=")==-1)return new m(u.Error,"枚举键和枚举值使用等号连接.");const a=o.split("=");if(x.IsNullOrEmpty(a[0]))return new m(u.Error,"请填写枚举键.");if(x.IsNullOrEmpty(a[1]))return new m(u.Error,"请填写枚举值.");p+="@"+o,e.SetValByKey("Idx"+n,a[0]),e.SetValByKey("Val"+n,a[1])}),t=p}e.EnumType=1,e.EnumKey=i,e.Name=S,e.CfgVal=t,e.SetPara("EnName","TS.FrmUI.SysEnumMainString");try{yield e.Insert()}catch(c){yield e.Insert()}yield e.SaveDtls();const y=V.UrlEn("TS.FrmUI.SysEnumMainString",e.No);return new m(u.GoToUrl,y)}})}};I(f,"NewEnum",`
  #### 帮助
  - 填写格式: 枚举值=枚举标签;
  - 例如1: @ty=团员@dy=党员@qz=群众
  - 例如2: @shijia=事假@bingjia=病假@hunjia=婚假
  #### 数据存储.
  - string类型的枚举也称为标记枚举,字母存储一个列,标签存储一个列.
  - 在表单里字段是abc,那系统就会自动创建一个影子字段 abcT.
  - abc字段存储的是标记, abcT存储的是标签.
  - 这一点与外部数据源存储一致.
  `),I(f,"NewIntEnum",`
  #### 帮助
  - 填写格式0: 事假,病假,其它
  - 填写格式1: 团员,党员,群众
  - 填写格式2: @0=团员@1=党员@2=群众
  #### 数据存储
  - int类型的枚举值是常用的数据类型，ccfrom是格式化的存储到数据表里.
  - 创建一个int类型的字段，用于存储枚举的数据.
  `);let B=f;export{B as GPN_Enum};
