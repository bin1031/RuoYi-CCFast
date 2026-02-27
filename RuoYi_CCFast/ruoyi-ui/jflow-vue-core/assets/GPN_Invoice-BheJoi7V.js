var p=Object.defineProperty;var u=(s,t,e)=>t in s?p(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var P=(s,t,e)=>u(s,typeof t!="symbol"?t+"":t,e);var n=(s,t,e)=>new Promise((d,o)=>{var l=r=>{try{a(e.next(r))}catch(i){o(i)}},c=r=>{try{a(e.throw(r))}catch(i){o(i)}},a=r=>r.done?d(r.value):Promise.resolve(r.value).then(l,c);a((e=e.apply(s,t)).next())});import{X as G,H as _,G as h,k as F}from"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";class N extends G{constructor(){super("GPN_Invoice");P(this,"Desc1",`
#### 上传发票
- **功能说明**: 上传发票文件，系统会自动识别发票信息并填充到表单中
- **操作步骤**:
  1. 点击上传按钮选择发票文件
  2. 系统会自动识别发票内容（发票代码、发票号码、开票日期、金额等）
  3. 识别成功后，发票信息会自动填充到表单对应字段中
- **支持的发票格式**: 
  - 图片格式：JPG、PNG、PDF等
  - 系统会通过OCR技术识别发票内容
- **注意事项**: 
  - 请确保发票图片清晰，便于识别
  - 发票必须符合国家标准的发票格式
  - 如果识别失败，可以手动输入发票信息
  - 系统会识别发票代码、发票号码、开票日期、金额、税额、税率等关键信息
`);this.PageTitle="导入发票"}Init(){this.AddGroup("A","请上传发票"),this.FileUpload("Invoice","发票","请上传发票.",this.Desc1)}GenerSorts(){return n(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,d,o,l,c){return n(this,null,function*(){if(e=="Invoice"){const a=new _("BP.WF.HttpHandler.WF_CCForm");a.AddFile(this.UploadFile),a.AddPara("FrmID",this.RequestVal("FrmID")),a.AddPara("RefPKVal",this.RequestVal("WorkID"));const r=yield a.DoMethodReturnString("Dtl_Invoice");return new h(F.Message,r)}})}}export{N as GPN_Invoice};
