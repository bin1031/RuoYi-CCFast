var D=Object.defineProperty;var I=(s,a,e)=>a in s?D(s,a,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[a]=e;var m=(s,a,e)=>I(s,typeof a!="symbol"?a+"":a,e);var p=(s,a,e)=>new Promise((n,l)=>{var i=r=>{try{o(e.next(r))}catch(t){l(t)}},c=r=>{try{o(e.throw(r))}catch(t){l(t)}},o=r=>r.done?n(r.value):Promise.resolve(r.value).then(i,c);o((e=e.apply(s,a)).next())});import{aY as u,f as P,aq as _,ar as g,H as A}from"./entry/index-Q52-NmJg-1720170390331.js";import"./vue-C-gSZsqJ.js";import"./antd-ByTyTWuI.js";class T extends u{constructor(){super("GPN_DtlImpExcel");m(this,"Desc0",`
  #### 帮助
   1. 下载模板，如遇到下载出错的情况，请联系管理员制作模板.
    1.1. 模板制作规则：将从表的列名复制到Excel的第一行。
    ![输入图片说明](/resource/WF/Admin/FrmLogic/MapDtl/EditModel/DtlImg.png "屏幕截图.png")
    1.2. 把制作好的模板文件放入后台的 \\DataUesr\\TempleteOfImp 目录。
    ![输入图片说明](/resource/WF/Admin/FrmLogic/MapDtl/EditModel/FilePath.png "屏幕截图.png") 
   2. 输入数据.
   3. 上传excel文件，执行导入.
 
  `);this.PageTitle="导入"}Init(){return p(this,null,function*(){const e=this.RequestVal("DtlID");this.AddGroup("A","导入"),this.FileUpload("0","清空方式导入","请上传符合格式的Excel文件.",this.Desc0);const{VITE_GLOB_API_URL:n}=P(),l=n+"/DataUser/TempleteOfImp/"+e+".xls";this.AddGoToUrl("DownTemplate","下载模板",l)})}GenerSorts(){return p(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,n,l,i,c){return p(this,null,function*(){if(e=="DownTemplate")return;const o=this.params.dtlInfo.No,r=this.params.query.WorkID,t=new A("BP.WF.HttpHandler.WF_CCForm");t.AddFile(this.UploadFile),t.AddPara("EnsName",o),t.AddPara("PageType","Vue3"),t.AddPara("FK_MapData",o),t.AddPara("WorkID",r),t.AddPara("DDL_ImpWay",e);const d=yield t.DoMethodReturnString("DtlImpByExcel_Imp");return new _(g.Message,(d==null?void 0:d.Msg)||"导入成功")})}}export{T as GPN_DtlImpExcel};
