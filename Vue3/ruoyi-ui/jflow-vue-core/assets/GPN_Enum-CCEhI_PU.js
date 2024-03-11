var d=Object.defineProperty;var h=(m,e,n)=>e in m?d(m,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):m[e]=n;var w=(m,e,n)=>(h(m,typeof e!="symbol"?e+"":e,n),n);var T=(m,e,n)=>new Promise((f,E)=>{var I=r=>{try{o(n.next(r))}catch(t){E(t)}},S=r=>{try{o(n.throw(r))}catch(t){E(t)}},o=r=>r.done?f(r.value):Promise.resolve(r.value).then(I,S);o((n=n.apply(m,e)).next())});import{SysEnumMain as B}from"./SysEnumMain-CNXnkmRZ.js";import{D as x}from"./DataType-C5GXGwio.js";import{PageBaseGroupNew as K,GPNReturnObj as s,GPNReturnType as l}from"./PageBaseGroupNew-CKe3hy1Y.js";import{splitAtString as g}from"./ParamUtils-CdePk7Gp.js";import{f as F}from"./antd-VpienqVS.js";import"./UAC-CJnUDkUl.js";import"./entry/index-BPOj_xeY-1710129341684.js";import"./vue-B0MSvQD-.js";import"./Map-CLwG4W0y.js";import"./Attrs-dcm49MEw.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-pupUsr-v.js";import"./SystemConfig-8n-EjYlj.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./RefMethod-CMdZNb9i.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-CR_tcwpR.js";import"./EnMapExt-MUEw1q_z.js";import"./EntityNoName-EBlid65I.js";import"./Entities-DavnJT3l.js";import"./SysEnum-B3KCfGH4.js";import"./EntityMyPK-BnqUziEV.js";import"./Group-D-E0jV6Y.js";import"./Page-VNcEBa-D.js";import"./EnumLab-mdeofZu2.js";const y=class y extends K{constructor(){super("GPN_Enum"),this.PageTitle="新建枚举",this.ForEntityClassID="TS.FrmUI.SysEnumMain"}Init(){this.AddGroup("B","新建枚举"),this.TextBox3_NameNoNote("NewIntEnum","新建int类型枚举",y.NewIntEnum,"","枚举ID","枚举名称","请输入枚举值",""),this.TextBox3_NameNoNote("NewStrEnum","新建String类型枚举",y.NewStrEnum,"","枚举ID","枚举名称","请输入枚举值","")}GenerSorts(){return T(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,n,f,E,I){return T(this,null,function*(){const S=f,o=E;let r=I.trim();const t=new B;if(t.No=o,t.EnumKey=o,(yield t.IsExits())===!0){F.warning("枚举值已经存在"+o);return}if(t.Name=S,r=r.replaceAll("，",","),r=r.replaceAll("＠","@"),r=r.replaceAll("＝","="),e==="NewIntEnum"){if(!r.includes(",")&&!r.includes("@"))return new s(l.Error,"多个枚举值使用 , 或 @ 符号分开.");for(let i=0;i<20;i++)t.SetValByKey("Idx"+i,i);r.indexOf("@")==-1?r.split(",").forEach((p,a)=>{t.SetValByKey("Idx"+a,a),t.SetValByKey("Val"+a,p)}):g(r).forEach((p,a)=>{const[c,u]=p.split("=");t.SetValByKey("Idx"+a,c),t.SetValByKey("Val"+a,u)}),t.EnumType=0,t.CfgVal=r,t.SetPara("EnName","TS.FrmUI.SysEnumMainInt");try{yield t.Insert()}catch(i){yield t.Insert()}yield t.SaveDtls();const N="/@/WF/Comm/En.vue?EnName=TS.FrmUI.SysEnumMainInt&PKVal="+t.No;return new s(l.GoToUrl,N)}if(e==="NewStrEnum"){if(r.indexOf(",")==-1)return new s(l.Error,"多个枚举值使用逗号分开.");if(r.indexOf("@")==-1){const i=r.split(",");let p="",a=-1;i.forEach(c=>{if(a++,c.indexOf("=")==-1)return new s(l.Error,"枚举键和枚举值使用等号连接.");const u=c.split("=");if(x.IsNullOrEmpty(u[0]))return new s(l.Error,"请填写枚举键.");if(x.IsNullOrEmpty(u[1]))return new s(l.Error,"请填写枚举值.");p+="@"+c,t.SetValByKey("Idx"+a,u[0]),t.SetValByKey("Val"+a,u[1])}),r=p}t.EnumType=1,t.EnumKey=o,t.Name=S,t.CfgVal=r,t.SetPara("EnName","TS.FrmUI.SysEnumMainString");try{yield t.Insert()}catch(i){yield t.Insert()}yield t.SaveDtls();const N="/@/WF/Comm/En.vue?EnName=TS.FrmUI.SysEnumMainString&PKVal="+t.No;return new s(l.GoToUrl,N)}})}};w(y,"NewStrEnum",`
  #### 帮助
  - 填写格式: 枚举值=枚举标签;
  - 例如1: ty=团员,dy=党员,qz=群众
  - 例如2: shijia=事假,bingjia=病假,hunjia=婚假
  #### 数据存储.
  - string类型的枚举也称为标记枚举,字母存储一个列,标签存储一个列.
  - 在表单里字段是abc,那系统就会自动创建一个影子字段 abcT.
  - abc字段存储的是标记, abcT存储的是标签.
  - 这一点与外部数据源存储一致.
  `),w(y,"NewIntEnum",`
  #### 帮助
  - 填写格式0: 事假,病假,其它
  - 填写格式1: 团员,党员,群众
  - 填写格式2: @0=团员@1=党员@2=群众
  #### 数据存储
  - int类型的枚举值是常用的数据类型，ccfrom是格式化的存储到数据表里.
  - 创建一个int类型的字段，用于存储枚举的数据.
  `);let V=y;export{V as GPN_Enum};
