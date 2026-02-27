var h=Object.defineProperty;var x=(s,n,r)=>n in s?h(s,n,{enumerable:!0,configurable:!0,writable:!0,value:r}):s[n]=r;var S=(s,n,r)=>x(s,typeof n!="symbol"?n+"":n,r);var f=(s,n,r)=>new Promise((m,y)=>{var c=t=>{try{a(r.next(t))}catch(e){y(e)}},u=t=>{try{a(r.throw(t))}catch(e){y(e)}},a=t=>t.done?m(t.value):Promise.resolve(t.value).then(c,u);a((r=r.apply(s,n)).next())});import{SysEnumMain as M}from"./SysEnumMain-DmWjZSJe.js";import{X as V,W as g,l as C,G as w,k as T,ag as k,r as K}from"./entry/index-D1KiW6Ye-1772173619516.js";import{isConvertibleToNumber as G}from"./stringUtils-C_M_odsx.js";import{b as P}from"./antd-CUTIsBG-.js";import"./SysEnum-COPXk5Gf.js";import"./vue-B_nnECRD.js";const l=class l extends V{constructor(){super("GPN_Enum"),this.PageTitle="新建枚举",this.ForEntityClassID="TS.FrmUI.SysEnumMain"}Init(){this.AddGroup("B","新建枚举"),this.TextBox3_NameNoNote("NewEnum","新建枚举",l.NewIntEnum,"","枚举ID","枚举名称","请输入内容(比如:男,女)","")}GenerSorts(){return f(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(n,r,m,y,c){return f(this,null,function*(){const u=m,a=y;let t=c.trim();const e=new M;if(g.CCBPMRunModel==C.Single?e.No=a:e.No=g.OrgNo+"_"+a,e.EnumKey=a,(yield e.IsExits())===!0){P.warning("枚举值已经存在"+a);return}if(e.Name=u,e.OrgNo=g.OrgNo,t=t.replaceAll("，",","),t=t.replaceAll("＠","@"),t=t.replaceAll("＝","="),n==="NewEnum"){if(!t.includes(",")&&!t.includes("@"))return new w(T.Error,"多个枚举值使用 , 或 @ 符号分开.");for(let i=0;i<20;i++)e.SetValByKey("Idx"+i,i);let p=0;t.indexOf("@")==-1?t.split(",").forEach((N,o)=>{e.SetValByKey("Idx"+o,o),e.SetValByKey("Val"+o,N)}):k(t).forEach((N,o)=>{const[I,B]=N.split("=");G(I)==!1&&(p=1),e.SetValByKey("Idx"+o,I),e.SetValByKey("Val"+o,B)}),e.EnumType=p,e.CfgVal=t;const E=p===0?"TS.FrmUI.SysEnumMainInt":"TS.FrmUI.SysEnumMainString";e.SetPara("EnName",E);try{yield e.Insert()}catch(i){yield e.Insert()}yield e.SaveDtls();const d=K.UrlEn(E,e.No);return new w(T.GoToUrl,d)}})}};S(l,"NewEnum",`
  #### 帮助
  - 填写格式: 枚举值=枚举标签;
  - 例如1: @ty=团员@dy=党员@qz=群众
  - 例如2: @shijia=事假@bingjia=病假@hunjia=婚假
  #### 数据存储.
  - string类型的枚举也称为标记枚举,字母存储一个列,标签存储一个列.
  - 在表单里字段是abc,那系统就会自动创建一个影子字段 abcT.
  - abc字段存储的是标记, abcT存储的是标签.
  - 这一点与外部数据源存储一致.
  `),S(l,"NewIntEnum",`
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
  `);let b=l;export{b as GPN_Enum};
