var h=Object.defineProperty;var M=(l,r,s)=>r in l?h(l,r,{enumerable:!0,configurable:!0,writable:!0,value:s}):l[r]=s;var I=(l,r,s)=>M(l,typeof r!="symbol"?r+"":r,s);var T=(l,r,s)=>new Promise((N,S)=>{var w=t=>{try{i(s.next(t))}catch(e){S(e)}},f=t=>{try{i(s.throw(t))}catch(e){S(e)}},i=t=>t.done?N(t.value):Promise.resolve(t.value).then(w,f);i((s=s.apply(l,r)).next())});import{SysEnumMain as K}from"./SysEnumMain-L7HeXNcD.js";import{V as O,W as d,l as U,G as y,k as m,af as C,t as V,q as x}from"./entry/index-BxABNOAN-1767487484436.js";import{isConvertibleToNumber as k}from"./stringUtils-C_M_odsx.js";import{b as G}from"./antd-D6ttgieH.js";import"./SysEnum-yGUKCJ5j.js";import"./vue-3QyFLXOr.js";const E=class E extends O{constructor(){super("GPN_Enum"),this.PageTitle="新建枚举",this.ForEntityClassID="TS.FrmUI.SysEnumMain"}Init(){this.AddGroup("B","新建枚举"),this.TextBox3_NameNoNote("NewEnum","新建枚举",E.NewIntEnum,"","枚举ID","枚举名称","请输入内容(比如:男,女)","")}GenerSorts(){return T(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(r,s,N,S,w){return T(this,null,function*(){const f=N,i=S;let t=w.trim();const e=new K;if(d.CCBPMRunModel==U.Single?e.No=i:e.No=d.OrgNo+"_"+i,e.EnumKey=i,(yield e.IsExits())===!0){G.warning("枚举值已经存在"+i);return}if(e.Name=f,e.OrgNo=d.OrgNo,t=t.replaceAll("，",","),t=t.replaceAll("＠","@"),t=t.replaceAll("＝","="),r==="NewEnum"){if(!t.includes(",")&&!t.includes("@"))return new y(m.Error,"多个枚举值使用 , 或 @ 符号分开.");for(let n=0;n<20;n++)e.SetValByKey("Idx"+n,n);let u=0;t.indexOf("@")==-1?t.split(",").forEach((o,a)=>{e.SetValByKey("Idx"+a,a),e.SetValByKey("Val"+a,o)}):C(t).forEach((o,a)=>{const[g,b]=o.split("=");k(g)==!1&&(u=1),e.SetValByKey("Idx"+a,g),e.SetValByKey("Val"+a,b)}),e.EnumType=u,e.CfgVal=t;const c=u===0?"TS.FrmUI.SysEnumMainInt":"TS.FrmUI.SysEnumMainString";e.SetPara("EnName",c);try{yield e.Insert()}catch(n){yield e.Insert()}yield e.SaveDtls();const p=V.UrlEn(c,e.No);return new y(m.GoToUrl,p)}if(r==="NewEnum"){if(t.indexOf(",")==-1)return new y(m.Error,"多个枚举值使用逗号分开.");if(t.indexOf("@")==-1){const c=t.split(",");let p="",n=-1;c.forEach(o=>{if(n++,o.indexOf("=")==-1)return new y(m.Error,"枚举键和枚举值使用等号连接.");const a=o.split("=");if(x.IsNullOrEmpty(a[0]))return new y(m.Error,"请填写枚举键.");if(x.IsNullOrEmpty(a[1]))return new y(m.Error,"请填写枚举值.");p+="@"+o,e.SetValByKey("Idx"+n,a[0]),e.SetValByKey("Val"+n,a[1])}),t=p}e.EnumType=1,e.EnumKey=i,e.Name=f,e.CfgVal=t,e.SetPara("EnName","TS.FrmUI.SysEnumMainString");try{yield e.Insert()}catch(c){yield e.Insert()}yield e.SaveDtls();const u=V.UrlEn("TS.FrmUI.SysEnumMainString",e.No);return new y(m.GoToUrl,u)}})}};I(E,"NewEnum",`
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
  - **int类型枚举**
    - 填写格式1: 事假,病假,其它（逗号分隔，系统自动分配0,1,2...）
    - 填写格式2: @0=团员@1=党员@2=群众（使用@符号，key为数字）
  - **string类型枚举**
    - 填写格式: @ty=团员@dy=党员@qz=群众（使用@符号，key为非数字字符串）
  - **类型自动判断**
    - 如果配置值不包含@符号，使用逗号分隔，默认为int类型
    - 如果配置值包含@符号，系统会根据key是否为数字自动判断类型
      - key是数字（如@0=团员）→ int类型
      - key不是数字（如@ty=团员）→ string类型
  #### 数据存储
  - **int类型枚举**: 创建一个int类型的字段，用于存储枚举的数值（0,1,2...）
  - **string类型枚举**: 也称为标记枚举，系统会自动创建两个字段
    - 主字段（如abc）存储标记（如ty,dy,qz）
    - 影子字段（如abcT）存储标签（如团员,党员,群众）
  `);let B=E;export{B as GPN_Enum};
