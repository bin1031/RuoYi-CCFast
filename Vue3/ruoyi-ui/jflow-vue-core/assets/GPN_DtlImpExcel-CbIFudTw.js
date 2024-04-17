var D=Object.defineProperty;var u=(o,r,e)=>r in o?D(o,r,{enumerable:!0,configurable:!0,writable:!0,value:e}):o[r]=e;var c=(o,r,e)=>(u(o,typeof r!="symbol"?r+"":r,e),e);var l=(o,r,e)=>new Promise((p,n)=>{var m=a=>{try{s(e.next(a))}catch(t){n(t)}},d=a=>{try{s(e.throw(a))}catch(t){n(t)}},s=a=>a.done?p(a.value):Promise.resolve(a.value).then(m,d);s((e=e.apply(o,r)).next())});import{PageBaseGroupNew as I,GPNReturnObj as P,GPNReturnType as _}from"./PageBaseGroupNew-DfUdnV5x.js";import{h as g,H as h}from"./entry/index-CQmH7rRW-1713343369009.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";import"./vue-D_JyjWda.js";import"./antd-CCCkxUT9.js";class N extends I{constructor(){super("GPN_DtlImpExcel");c(this,"Desc0",`
  #### 帮助
   1. 下载模板，如遇到下载出错的情况，请联系管理员制作模板.
    1.1. 模板制作规则：将从表的列名复制到Excel的第一行。
    ![输入图片说明](/resource/WF/Admin/FrmLogic/MapDtl/EditModel/DtlImg.png "屏幕截图.png")
    1.2. 把制作好的模板文件放入后台的 \\DataUesr\\TempleteOfImp 目录。
    ![输入图片说明](/resource/WF/Admin/FrmLogic/MapDtl/EditModel/FilePath.png "屏幕截图.png") 
   2. 输入数据.
   3. 上传excel文件，执行导入.
 
  `);this.PageTitle="导入"}Init(){return l(this,null,function*(){const e=this.RequestVal("DtlID");this.AddGroup("A","导入"),this.FileUpload("0","清空方式导入","请上传符合格式的Excel文件.",this.Desc0);const{VITE_GLOB_API_URL:p}=g(),n=p+"/DataUser/TempleteOfImp/"+e+".xls";this.AddGoToUrl("DownTemplate","下载模板",n)})}GenerSorts(){return l(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,p,n,m,d){return l(this,null,function*(){if(e=="DownTemplate")return;const s=this.params.query.EnsName,a=this.params.query.WorkID,t=new h("BP.WF.HttpHandler.WF_CCForm");t.AddFile(this.UploadFile),t.AddPara("EnsName",s),t.AddPara("PageType","Vue3"),t.AddPara("FK_MapData",s),t.AddPara("WorkID",a),t.AddPara("DDL_ImpWay",e);const i=yield t.DoMethodReturnString("DtlImpByExcel_Imp");return new P(_.Message,(i==null?void 0:i.Msg)||"导入成功")})}}export{N as GPN_DtlImpExcel};
