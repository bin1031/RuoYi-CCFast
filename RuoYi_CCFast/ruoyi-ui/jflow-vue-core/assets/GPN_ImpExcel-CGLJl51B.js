var x=Object.defineProperty;var m=(a,l,e)=>l in a?x(a,l,{enumerable:!0,configurable:!0,writable:!0,value:e}):a[l]=e;var c=(a,l,e)=>m(a,typeof l!="symbol"?l+"":l,e);var n=(a,l,e)=>new Promise((d,o)=>{var i=s=>{try{r(e.next(s))}catch(t){o(t)}},h=s=>{try{r(e.throw(s))}catch(t){o(t)}},r=s=>s.done?d(s.value):Promise.resolve(s.value).then(i,h);r((e=e.apply(a,l)).next())});import{X as S,v as D,H as _,G as E,k as u}from"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";class g extends S{constructor(){super("GPN_ImpExcel");c(this,"Desc0",`  
#### 帮助  
  
1. **下载模板**  
   - 如遇到下载出错的情况，请联系管理员制作模板。  
     - **模板制作规则**：  
       - 将从表的列名复制到Excel的第一行。  
       ![屏幕截图](./resource/WF/Admin/FrmLogic/MapDtl/EditModel/DtlImg.png)  
     - **模板文件存放位置**：  
       - 把制作好的模板文件放入后台的 \`DataUserTemplateOfImp\` 目录。  
       ![文件路径截图](./resource/WF/Admin/FrmLogic/MapDtl/EditModel/FilePath.png)  
  
2. **输入数据**  
  
3. **上传Excel文件并执行导入**  
`);c(this,"Excel_SelectModel_Help",`
#### 选择导入方式
- **功能说明**: 选择Excel数据的导入方式
- **导入方式**:
  - **追加方式**: 在现有数据基础上追加新数据，不覆盖已有数据
  - **更新方式**: 根据主键更新已有数据，如果不存在则插入新数据
- **注意事项**: 
  - 追加方式适合批量新增数据
  - 更新方式适合批量更新已有数据
  - 更新方式需要Excel中包含主键字段
`);c(this,"SelectDtl_Help",`
#### 选择从表
- **功能说明**: 选择要导入数据的从表
- **操作步骤**:
  1. 从从表列表中选择一个从表
  2. 上传包含从表数据的Excel文件
  3. 选择Excel中的Sheet
  4. 设置主表和从表的关联关系
- **注意事项**: 
  - 只能选择已存在的从表
  - Excel文件格式必须符合模板要求
  - 需要设置主表和从表的关联字段
`);c(this,"SelectSheet_Help",`
#### 选择Sheet
- **功能说明**: 从Excel文件中选择要导入数据的Sheet
- **操作说明**: 
  - Excel文件可能包含多个Sheet
  - 选择包含要导入数据的Sheet
  - 系统会读取该Sheet中的数据
- **注意事项**: 
  - Sheet的第一行必须是列名
  - 列名必须与从表的字段名对应
  - 如果Sheet名称与从表名称不一致，需要手动选择
`);this.PageTitle="导入"}Init(){return n(this,null,function*(){const e=this.params.dtlInfo.No;this.AddGroup("A","导入主表"),this.FileUpload("Excel","上传文件","请上传符合格式的Excel文件.",this.Desc0),this.AddBlank("Excel.SelectModel","选择方式",this.Excel_SelectModel_Help);const{VITE_GLOB_API_URL:d}=D();let o="/DataUser/TempleteOfImp/"+e+".xls";d.endsWith("/")&&(o=o.substring(1));const i=d+o;this.AddGoToUrl("DownTemplate","下载模板",i),this.AddGroup("B","导入从表"),this.AddBlank("SelectDtl","选择从表",this.SelectDtl_Help),this.FileUpload("SelectDtl.Uploade","上传文件","请上传符合格式的Excel文件.",this.Desc0),this.AddBlank("SelectDtl.Uploade.SelectSheet","选择Sheet",this.SelectSheet_Help),this.TextBox2_NameNote("sxxx","设置关系","ddd","主表字段","从表字段")})}GenerSorts(){return n(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(e,d,o,i,h){return n(this,null,function*(){if(e=="DownTemplate")return;const r=this.params.dtlInfo.No,s=this.params.query.WorkID||this.params.query.No,t=new _("BP.WF.HttpHandler.WF_CCForm");t.AddFile(this.UploadFile),t.AddPara("EnsName",r),t.AddPara("PageType","Vue3"),t.AddPara("FK_MapData",r),t.AddPara("WorkID",s),t.AddPara("DDL_ImpWay",e);const p=yield t.DoMethodReturnJson("ImpExcel_Done");return new E(u.Message,(p==null?void 0:p.Msg)||"导入成功")})}}export{g as GPN_ImpExcel};
