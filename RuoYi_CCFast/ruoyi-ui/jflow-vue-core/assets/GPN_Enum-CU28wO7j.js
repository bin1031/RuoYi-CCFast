var B=Object.defineProperty;var h=(l,r,n)=>r in l?B(l,r,{enumerable:!0,configurable:!0,writable:!0,value:n}):l[r]=n;var N=(l,r,n)=>h(l,typeof r!="symbol"?r+"":r,n);var d=(l,r,n)=>new Promise((I,E)=>{var p=e=>{try{i(n.next(e))}catch(t){E(t)}},f=e=>{try{i(n.throw(e))}catch(t){E(t)}},i=e=>e.done?I(e.value):Promise.resolve(e.value).then(p,f);i((n=n.apply(l,r)).next())});import{SysEnumMain as M}from"./SysEnumMain-DE_8gTLB.js";import{Q as K,W as T,C as O,G as o,q as m,ac as U,r as g,p as x}from"./entry/index-CRUJf3SL-1751357610276.js";import{b as C}from"./antd-rNwP4Z5g.js";import"./SysEnum-DZ-ewYop.js";import"./vue-BGZ6ssbR.js";const S=class S extends K{constructor(){super("GPN_Enum"),this.PageTitle="新建枚举",this.ForEntityClassID="TS.FrmUI.SysEnumMain"}Init(){this.AddGroup("B","新建枚举"),this.TextBox3_NameNoNote("NewIntEnum","新建int类型枚举",S.NewIntEnum,"","枚举ID","枚举名称","请输入内容(比如:男,女)","")}GenerSorts(){return d(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(r,n,I,E,p){return d(this,null,function*(){const f=I,i=E;let e=p.trim();const t=new M;if(T.CCBPMRunModel==O.Single?t.No=i:t.No=T.OrgNo+"_"+i,t.EnumKey=i,(yield t.IsExits())===!0){C.warning("枚举值已经存在"+i);return}if(t.Name=f,t.OrgNo=T.OrgNo,e=e.replaceAll("，",","),e=e.replaceAll("＠","@"),e=e.replaceAll("＝","="),r==="NewIntEnum"){if(!e.includes(",")&&!e.includes("@"))return new o(m.Error,"多个枚举值使用 , 或 @ 符号分开.");for(let a=0;a<20;a++)t.SetValByKey("Idx"+a,a);e.indexOf("@")==-1?e.split(",").forEach((u,s)=>{t.SetValByKey("Idx"+s,s),t.SetValByKey("Val"+s,u)}):U(e).forEach((u,s)=>{const[y,c]=u.split("=");t.SetValByKey("Idx"+s,y),t.SetValByKey("Val"+s,c)}),t.EnumType=0,t.CfgVal=e,t.SetPara("EnName","TS.FrmUI.SysEnumMainInt");try{yield t.Insert()}catch(a){yield t.Insert()}yield t.SaveDtls();const w=g.UrlEn("TS.FrmUI.SysEnumMainInt",t.No);return new o(m.GoToUrl,w)}if(r==="NewStrEnum"){if(e.indexOf(",")==-1)return new o(m.Error,"多个枚举值使用逗号分开.");if(e.indexOf("@")==-1){const a=e.split(",");let u="",s=-1;a.forEach(y=>{if(s++,y.indexOf("=")==-1)return new o(m.Error,"枚举键和枚举值使用等号连接.");const c=y.split("=");if(x.IsNullOrEmpty(c[0]))return new o(m.Error,"请填写枚举键.");if(x.IsNullOrEmpty(c[1]))return new o(m.Error,"请填写枚举值.");u+="@"+y,t.SetValByKey("Idx"+s,c[0]),t.SetValByKey("Val"+s,c[1])}),e=u}t.EnumType=1,t.EnumKey=i,t.Name=f,t.CfgVal=e,t.SetPara("EnName","TS.FrmUI.SysEnumMainString");try{yield t.Insert()}catch(a){yield t.Insert()}yield t.SaveDtls();const w=g.UrlEn("TS.FrmUI.SysEnumMainString",t.No);return new o(m.GoToUrl,w)}})}};N(S,"NewStrEnum",`
  #### 帮助
  - 填写格式: 枚举值=枚举标签;
  - 例如1: ty=团员,dy=党员,qz=群众
  - 例如2: shijia=事假,bingjia=病假,hunjia=婚假
  #### 数据存储.
  - string类型的枚举也称为标记枚举,字母存储一个列,标签存储一个列.
  - 在表单里字段是abc,那系统就会自动创建一个影子字段 abcT.
  - abc字段存储的是标记, abcT存储的是标签.
  - 这一点与外部数据源存储一致.
  `),N(S,"NewIntEnum",`
  #### 帮助
  - 填写格式0: 事假,病假,其它
  - 填写格式1: 团员,党员,群众
  - 填写格式2: @0=团员@1=党员@2=群众
  #### 数据存储
  - int类型的枚举值是常用的数据类型，ccfrom是格式化的存储到数据表里.
  - 创建一个int类型的字段，用于存储枚举的数据.
  `);let V=S;export{V as GPN_Enum};
