import{GM as e,cN as t,dP as n,fP as r,ou as i,rF as a,yF as o}from"./mobile-app-CtoiDAbU.js";var s=class extends r{constructor(){super(`GPN_Signature`),this.PageTitle=`字段签名`}async Init(){this.AddGroup(`A`,`字段签名`,`icon-pencil`),this.AddBlank(`0`,`图片签名`,this.PictureSignature_Help),this.AddBlank(`1`,`手写签名`,this.HandWritingSignature_Help),this.AddBlank(`2`,`电子签章`,this.ElectronicSignature_Help)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(r,s,c,l,u){let d=this.PKVal||this.RefPKVal;if(!d)return new n(a.Error,`缺少参数：PKVal（字段MyPK）。`);let f=new t(d);if(await f.RetrieveFromDBSources()==0)return new n(a.Error,`未找到字段：`+d);if(r===`0`){f.UIContralType=o.FrmImgAth,f.SetPara(`EnName`,`TS.FrmUI.FrmImgAth`),await f.Update();let t=new i(d);return await t.RetrieveFromDBSources()==0&&(t.MyPK=d,t.FK_MapData=f.FK_MapData,t.CtrlID=f.KeyOfEn,t.Name=f.Name,t.H=200,t.W=300,t.IsEdit=!0,t.IsRequired=!1,await t.Insert()),new n(a.GoToUrl,e.UrlEn(`TS.FrmUI.FrmImgAth`,d))}if(r===`1`)return f.UIContralType=o.HandWriting,f.SetPara(`EnName`,`TS.FrmUI.FrmHandWriting`),await f.Update(),new n(a.GoToUrl,e.UrlEn(`TS.FrmUI.FrmHandWriting`,d));if(r===`2`)return new n(a.Error,`电子签章需要证书/服务端配套能力，当前版本未在此向导中开放配置。`)}PictureSignature_Help=`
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
`;HandWritingSignature_Help=`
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
`;ElectronicSignature_Help=`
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
`};export{s as GPN_Signature};