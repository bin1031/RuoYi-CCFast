var d=Object.defineProperty;var g=(l,n,r)=>n in l?d(l,n,{enumerable:!0,configurable:!0,writable:!0,value:r}):l[n]=r;var T=(l,n,r)=>(g(l,typeof n!="symbol"?n+"":n,r),r);var x=(l,n,r)=>new Promise((N,S)=>{var w=e=>{try{i(r.next(e))}catch(t){S(t)}},E=e=>{try{i(r.throw(e))}catch(t){S(t)}},i=e=>e.done?N(e.value):Promise.resolve(e.value).then(w,E);i((r=r.apply(l,n)).next())});import{fc as h,s as B,eZ as o,ad as m,af as K,bS as V}from"./index-68beeb37.js";import{SysEnumMain as F}from"./SysEnumMain-c3e51a4c.js";import"./SysEnum-6cbfb178.js";const f=class extends h{constructor(){super("GPN_Enum"),this.PageTitle="新建枚举",this.ForEntityClassID="TS.FrmUI.SysEnumMain"}Init(){this.AddGroup("B","新建枚举"),this.TextBox3_NameNoNote("NewIntEnum","新建int类型枚举",f.NewIntEnum,"I","枚举ID","枚举名称","请输入枚举值",""),this.TextBox3_NameNoNote("NewStrEnum","新建String类型枚举",f.NewStrEnum,"S","枚举ID","枚举名称","请输入枚举值","")}GenerSorts(){return x(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(n,r,N,S,w){return x(this,null,function*(){const E=N,i=S;let e=w.trim();const t=new F;if(t.No=i,t.EnumKey=i,(yield t.IsExits())===!0){B.warning("枚举值已经存在"+i);return}if(t.Name=E,e=e.replaceAll("，",","),e=e.replaceAll("＠","@"),e=e.replaceAll("＝","="),n==="NewIntEnum"){if(!e.includes(",")&&!e.includes("@"))return new o(m.Error,"多个枚举值使用 , 或 @ 符号分开.");for(let a=0;a<20;a++)t.SetValByKey("Idx"+a,a);e.indexOf("@")==-1?e.split(",").forEach((u,s)=>{t.SetValByKey("Idx"+s,s),t.SetValByKey("Val"+s,u)}):K(e).forEach((u,s)=>{const[y,c]=u.split("=");t.SetValByKey("Idx"+s,y),t.SetValByKey("Val"+s,c)}),t.EnumType=0,t.CfgVal=e,t.SetPara("EnName","TS.FrmUI.SysEnumMainInt");try{yield t.Insert()}catch(a){yield t.Insert()}yield t.SaveDtls();const p="/@/WF/Comm/En.vue?EnName=TS.FrmUI.SysEnumMainInt&PKVal="+t.No;return new o(m.GoToUrl,p)}if(n==="NewStrEnum"){if(e.indexOf(",")==-1)return new o(m.Error,"多个枚举值使用逗号分开.");if(e.indexOf("@")==-1){const a=e.split(",");let u="",s=-1;a.forEach(y=>{if(s++,y.indexOf("=")==-1)return new o(m.Error,"枚举键和枚举值使用等号连接.");const c=y.split("=");if(V.IsNullOrEmpty(c[0]))return new o(m.Error,"请填写枚举键.");if(V.IsNullOrEmpty(c[1]))return new o(m.Error,"请填写枚举值.");u+="@"+y,t.SetValByKey("Idx"+s,c[0]),t.SetValByKey("Val"+s,c[1])}),e=u}t.EnumType=1,t.EnumKey=i,t.Name=E,t.CfgVal=e,t.SetPara("EnName","TS.FrmUI.SysEnumMainString");try{yield t.Insert()}catch(a){yield t.Insert()}yield t.SaveDtls();const p="/@/WF/Comm/En.vue?EnName=TS.FrmUI.SysEnumMainString&PKVal="+t.No;return new o(m.GoToUrl,p)}})}};let I=f;T(I,"NewStrEnum",`
  #### 帮助
  - 填写格式: 枚举值=枚举标签;
  - 例如1: ty=团员,dy=党员,qz=群众
  - 例如2: shijia=事假,bingjia=病假,hunjia=婚假
  #### 数据存储.
  - string类型的枚举也称为标记枚举,字母存储一个列,标签存储一个列.
  - 在表单里字段是abc,那系统就会自动创建一个影子字段 abcT.
  - abc字段存储的是标记, abcT存储的是标签.
  - 这一点与外部数据源存储一致.
  `),T(I,"NewIntEnum",`
  #### 帮助
  - 填写格式0: 事假,病假,其它
  - 填写格式1: 团员,党员,群众
  - 填写格式2: @0=团员@1=党员@2=群众
  #### 数据存储
  - int类型的枚举值是常用的数据类型，ccfrom是格式化的存储到数据表里.
  - 创建一个int类型的字段，用于存储枚举的数据.
  `);export{I as GPN_Enum};
