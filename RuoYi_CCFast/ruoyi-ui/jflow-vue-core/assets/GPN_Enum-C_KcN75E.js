var h=Object.defineProperty;var M=(l,r,s)=>r in l?h(l,r,{enumerable:!0,configurable:!0,writable:!0,value:s}):l[r]=s;var I=(l,r,s)=>M(l,typeof r!="symbol"?r+"":r,s);var T=(l,r,s)=>new Promise((N,S)=>{var w=t=>{try{i(s.next(t))}catch(e){S(e)}},f=t=>{try{i(s.throw(t))}catch(e){S(e)}},i=t=>t.done?N(t.value):Promise.resolve(t.value).then(w,f);i((s=s.apply(l,r)).next())});import{SysEnumMain as C}from"./SysEnumMain-B2PNj96I.js";import{P as K,W as d,C as O,G as m,i as u,ab as U,p as x,n as V}from"./entry/index-DH2PiaXz-1760670841976.js";import{isConvertibleToNumber as P}from"./stringUtils-C_M_odsx.js";import{b as G}from"./antd-C5ejuQXR.js";import"./SysEnum-BcOplEz5.js";import"./vue-BLfRiYCM.js";const E=class E extends K{constructor(){super("GPN_Enum"),this.PageTitle="新建枚举",this.ForEntityClassID="TS.FrmUI.SysEnumMain"}Init(){this.AddGroup("B","新建枚举"),this.TextBox3_NameNoNote("NewEnum","新建枚举",E.NewIntEnum,"","枚举ID","枚举名称","请输入内容(比如:男,女)","")}GenerSorts(){return T(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(r,s,N,S,w){return T(this,null,function*(){const f=N,i=S;let t=w.trim();const e=new C;if(d.CCBPMRunModel==O.Single?e.No=i:e.No=d.OrgNo+"_"+i,e.EnumKey=i,(yield e.IsExits())===!0){G.warning("枚举值已经存在"+i);return}if(e.Name=f,e.OrgNo=d.OrgNo,t=t.replaceAll("，",","),t=t.replaceAll("＠","@"),t=t.replaceAll("＝","="),r==="NewEnum"){if(!t.includes(",")&&!t.includes("@"))return new m(u.Error,"多个枚举值使用 , 或 @ 符号分开.");for(let n=0;n<20;n++)e.SetValByKey("Idx"+n,n);let y=0;t.indexOf("@")==-1?t.split(",").forEach((o,a)=>{e.SetValByKey("Idx"+a,a),e.SetValByKey("Val"+a,o)}):U(t).forEach((o,a)=>{const[g,b]=o.split("=");P(g)==!1&&(y=1),e.SetValByKey("Idx"+a,g),e.SetValByKey("Val"+a,b)}),e.EnumType=y,e.CfgVal=t;const c=y===0?"TS.FrmUI.SysEnumMainInt":"TS.FrmUI.SysEnumMainString";e.SetPara("EnName",c);try{yield e.Insert()}catch(n){yield e.Insert()}yield e.SaveDtls();const p=x.UrlEn(c,e.No);return new m(u.GoToUrl,p)}if(r==="NewEnum"){if(t.indexOf(",")==-1)return new m(u.Error,"多个枚举值使用逗号分开.");if(t.indexOf("@")==-1){const c=t.split(",");let p="",n=-1;c.forEach(o=>{if(n++,o.indexOf("=")==-1)return new m(u.Error,"枚举键和枚举值使用等号连接.");const a=o.split("=");if(V.IsNullOrEmpty(a[0]))return new m(u.Error,"请填写枚举键.");if(V.IsNullOrEmpty(a[1]))return new m(u.Error,"请填写枚举值.");p+="@"+o,e.SetValByKey("Idx"+n,a[0]),e.SetValByKey("Val"+n,a[1])}),t=p}e.EnumType=1,e.EnumKey=i,e.Name=f,e.CfgVal=t,e.SetPara("EnName","TS.FrmUI.SysEnumMainString");try{yield e.Insert()}catch(c){yield e.Insert()}yield e.SaveDtls();const y=x.UrlEn("TS.FrmUI.SysEnumMainString",e.No);return new m(u.GoToUrl,y)}})}};I(E,"NewEnum",`
  #### 帮助
  - 填写格式: 枚举值=枚举标签;
  - 例如1: @ty=团员@dy=党员@qz=群众
  - 例如2: @shijia=事假@bingjia=病假@hunjia=婚假
  #### 数据存储.
  - string类型的枚举也称为标记枚举,字母存储一个列,标签存储一个列.
  - 在表单里字段是abc,那系统就会自动创建一个影子字段 abcT.
  - abc字段存储的是标记, abcT存储的是标签.
  - 这一点与外部数据源存储一致.
  `),I(E,"NewIntEnum",`
  #### 帮助
  - 填写格式0: 事假,病假,其它
  - 填写格式1: 团员,党员,群众
  - 填写格式2: @0=团员@1=党员@2=群众
  #### 数据存储
  - int类型的枚举值是常用的数据类型，ccfrom是格式化的存储到数据表里.
  - 创建一个int类型的字段，用于存储枚举的数据.
  `);let B=E;export{B as GPN_Enum};
