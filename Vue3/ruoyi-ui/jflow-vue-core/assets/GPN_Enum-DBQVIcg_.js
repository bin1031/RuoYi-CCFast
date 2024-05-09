var g=Object.defineProperty;var B=(s,e,n)=>e in s?g(s,e,{enumerable:!0,configurable:!0,writable:!0,value:n}):s[e]=n;var w=(s,e,n)=>(B(s,typeof e!="symbol"?e+"":e,n),n);var T=(s,e,n)=>new Promise((N,E)=>{var f=r=>{try{o(n.next(r))}catch(t){E(t)}},S=r=>{try{o(n.throw(r))}catch(t){E(t)}},o=r=>r.done?N(r.value):Promise.resolve(r.value).then(f,S);o((n=n.apply(s,e)).next())});import{SysEnumMain as h}from"./SysEnumMain-CRbXvatp.js";import{W as d,C as K,s as M,D as x}from"./entry/index-BSHCvnYS-1715227668914.js";import{PageBaseGroupNew as C,GPNReturnObj as m,GPNReturnType as l}from"./PageBaseGroupNew-C1f2Dqas.js";import{f as O}from"./antd-CNeq-Lum.js";import"./UAC-BLq0l7mQ.js";import"./vue-BELWaG5H.js";import"./Map-DaJJGl-W.js";import"./Attrs-B3EJItRE.js";import"./EnumLab-ouq2Z18k.js";import"./Attr-5-n6SgZE.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-BCt6vpgE.js";import"./EnMapExt-DiN_7kQJ.js";import"./EntityMyPK-CjrjYcEL.js";import"./Entities-CcpKESzn.js";import"./EntityNoName-0NWMTgM7.js";import"./BSEntity-BjZ0MsOq.js";import"./Events-D9tOL1Ad.js";import"./SysEnum-4ERBrjfn.js";import"./Group-D-E0jV6Y.js";import"./Page-BJaEdL3h.js";import"./EnumLab-mdeofZu2.js";const y=class y extends C{constructor(){super("GPN_Enum"),this.PageTitle="新建枚举",this.ForEntityClassID="TS.FrmUI.SysEnumMain"}Init(){this.AddGroup("B","新建枚举"),this.TextBox3_NameNoNote("NewIntEnum","新建int类型枚举",y.NewIntEnum,"","枚举ID","枚举名称","请输入枚举值",""),this.TextBox3_NameNoNote("NewStrEnum","新建String类型枚举",y.NewStrEnum,"","枚举ID","枚举名称","请输入枚举值","")}GenerSorts(){return T(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,n,N,E,f){return T(this,null,function*(){const S=N,o=E;let r=f.trim();const t=new h;if(d.CCBPMRunModel==K.Single?t.No=o:t.No=d.OrgNo+"_"+o,t.EnumKey=o,(yield t.IsExits())===!0){O.warning("枚举值已经存在"+o);return}if(t.Name=S,t.OrgNo=d.OrgNo,r=r.replaceAll("，",","),r=r.replaceAll("＠","@"),r=r.replaceAll("＝","="),e==="NewIntEnum"){if(!r.includes(",")&&!r.includes("@"))return new m(l.Error,"多个枚举值使用 , 或 @ 符号分开.");for(let i=0;i<20;i++)t.SetValByKey("Idx"+i,i);r.indexOf("@")==-1?r.split(",").forEach((u,a)=>{t.SetValByKey("Idx"+a,a),t.SetValByKey("Val"+a,u)}):M(r).forEach((u,a)=>{const[c,p]=u.split("=");t.SetValByKey("Idx"+a,c),t.SetValByKey("Val"+a,p)}),t.EnumType=0,t.CfgVal=r,t.SetPara("EnName","TS.FrmUI.SysEnumMainInt");try{yield t.Insert()}catch(i){yield t.Insert()}yield t.SaveDtls();const I="/@/WF/Comm/En.vue?EnName=TS.FrmUI.SysEnumMainInt&PKVal="+t.No;return new m(l.GoToUrl,I)}if(e==="NewStrEnum"){if(r.indexOf(",")==-1)return new m(l.Error,"多个枚举值使用逗号分开.");if(r.indexOf("@")==-1){const i=r.split(",");let u="",a=-1;i.forEach(c=>{if(a++,c.indexOf("=")==-1)return new m(l.Error,"枚举键和枚举值使用等号连接.");const p=c.split("=");if(x.IsNullOrEmpty(p[0]))return new m(l.Error,"请填写枚举键.");if(x.IsNullOrEmpty(p[1]))return new m(l.Error,"请填写枚举值.");u+="@"+c,t.SetValByKey("Idx"+a,p[0]),t.SetValByKey("Val"+a,p[1])}),r=u}t.EnumType=1,t.EnumKey=o,t.Name=S,t.CfgVal=r,t.SetPara("EnName","TS.FrmUI.SysEnumMainString");try{yield t.Insert()}catch(i){yield t.Insert()}yield t.SaveDtls();const I="/@/WF/Comm/En.vue?EnName=TS.FrmUI.SysEnumMainString&PKVal="+t.No;return new m(l.GoToUrl,I)}})}};w(y,"NewStrEnum",`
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
