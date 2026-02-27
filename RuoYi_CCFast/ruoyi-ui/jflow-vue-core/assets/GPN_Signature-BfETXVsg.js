var P=Object.defineProperty;var _=(i,a,t)=>a in i?P(i,a,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[a]=t;var l=(i,a,t)=>_(i,typeof a!="symbol"?a+"":a,t);var u=(i,a,t)=>new Promise((c,p)=>{var d=r=>{try{e(t.next(r))}catch(m){p(m)}},S=r=>{try{e(t.throw(r))}catch(m){p(m)}},e=r=>r.done?c(r.value):Promise.resolve(r.value).then(d,S);e((t=t.apply(i,a)).next())});import{X as h,G as s,k as o,bj as F,aB as g,r as I}from"./entry/index-D1KiW6Ye-1772173619516.js";import{FrmImgAth as w}from"./FrmImgAth-CyazGPsn.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";class E extends h{constructor(){super("GPN_Signature");l(this,"PictureSignature_Help",`
#### 图片签名
- **功能说明**: 将字段转换为“图片附件”控件，用于上传签名图片
- **操作步骤**:
  1. 点击"图片签名"
  2. 系统会自动为字段配置图片签名功能
  3. 用户可以在表单中上传签名图片
- **适用场景**: 
  - 需要上传签名图片的场景
  - 需要保存签名图片的场景
- **注意事项**: 
  - 签名图片会保存到服务器
  - 支持多种图片格式
  - 可以设置图片大小限制
`);l(this,"HandWritingSignature_Help",`
#### 手写签名
- **功能说明**: 将字段转换为“手写签名版”控件（画板签名）
- **操作步骤**:
  1. 点击"手写签名"
  2. 系统会自动为字段配置手写签名功能
  3. 用户可以在表单中使用手写板签名
- **适用场景**: 
  - 需要手写签名的场景
  - 移动设备上的签名场景
- **注意事项**: 
  - 需要支持触摸屏或手写板设备
  - 签名数据会保存为图片
  - 支持签名验证功能
`);l(this,"ElectronicSignature_Help",`
#### 电子签章
- **功能说明**: 电子签章通常依赖数字证书与服务端接口，此向导暂不提供自动配置
- **操作步骤**:
  1. 点击"电子签章"
  2. 系统会自动为字段配置电子签章功能
  3. 用户可以使用数字证书进行签名
- **适用场景**: 
  - 需要法律效力的签名场景
  - 需要数字证书签名的场景
- **注意事项**: 
  - 需要配置数字证书
  - 签名信息加密存储
  - 签名不可篡改
`);this.PageTitle="字段签名"}Init(){return u(this,null,function*(){this.AddGroup("A","字段签名","icon-pencil"),this.AddBlank("0","图片签名",this.PictureSignature_Help),this.AddBlank("1","手写签名",this.HandWritingSignature_Help),this.AddBlank("2","电子签章",this.ElectronicSignature_Help)})}GenerSorts(){return u(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(t,c,p,d,S){return u(this,null,function*(){const e=this.PKVal||this.RefPKVal;if(!e)return new s(o.Error,"缺少参数：PKVal（字段MyPK）。");const r=new F(e);if((yield r.RetrieveFromDBSources())==0)return new s(o.Error,"未找到字段："+e);if(t==="0"){r.UIContralType=g.FrmImgAth,r.SetPara("EnName","TS.FrmUI.FrmImgAth"),yield r.Update();const n=new w(e);return(yield n.RetrieveFromDBSources())==0&&(n.MyPK=e,n.FK_MapData=r.FK_MapData,n.CtrlID=r.KeyOfEn,n.Name=r.Name,n.H=200,n.W=300,n.IsEdit=!0,n.IsRequired=!1,yield n.Insert()),new s(o.GoToUrl,I.UrlEn("TS.FrmUI.FrmImgAth",e))}if(t==="1")return r.UIContralType=g.HandWriting,r.SetPara("EnName","TS.FrmUI.FrmHandWriting"),yield r.Update(),new s(o.GoToUrl,I.UrlEn("TS.FrmUI.FrmHandWriting",e));if(t==="2")return new s(o.Error,"电子签章需要证书/服务端配套能力，当前版本未在此向导中开放配置。")})}}export{E as GPN_Signature};
