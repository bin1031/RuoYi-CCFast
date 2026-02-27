var _=Object.defineProperty;var m=(t,e,l)=>e in t?_(t,e,{enumerable:!0,configurable:!0,writable:!0,value:l}):t[e]=l;var s=(t,e,l)=>m(t,typeof e!="symbol"?e+"":e,l);var E=(t,e,l)=>new Promise((a,x)=>{var p=c=>{try{o(l.next(c))}catch(r){x(r)}},i=c=>{try{o(l.throw(c))}catch(r){x(r)}},o=c=>c.done?a(c.value):Promise.resolve(c.value).then(p,i);o((l=l.apply(t,e)).next())});import{X as n}from"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";class G extends n{constructor(){super("GPN_StartFlowByImpExcel");s(this,"Imp",`
  #### 帮助
   - 从其他部门的人员里导入人员，放入本部门中.
   - 一个人拥有多个部门.
  `);s(this,"ImpExcel",`
  #### 帮助
   - 从excel导入数据.
   - 按照ccbpm的excel格式要求.
   - 格式文件位于 .  完善测试该方法.

  `);s(this,"Excel_Help",`
#### 上传Excel文件
- **功能说明**: 上传包含流程数据的Excel文件，用于批量发起流程
- **操作步骤**:
  1. 准备符合格式要求的Excel文件
  2. 点击上传按钮选择文件
  3. 系统会自动解析Excel数据
- **注意事项**: 
  - Excel文件格式必须符合系统要求
  - 第一行必须是字段名
  - 数据行从第二行开始
  - 字段名必须与流程表单字段对应
`);s(this,"Excel_SelectItems_Help",`
#### 选择数据
- **功能说明**: 从Excel解析的数据中选择要发起流程的数据行
- **操作说明**: 
  - 系统会显示Excel中的所有数据行
  - 可以选择单行或多行数据
  - 选择后点击确认，系统会为每行数据发起一个流程实例
- **注意事项**: 
  - 只能选择有效的数据行
  - 每行数据会创建一个流程实例
  - 如果数据有错误，系统会提示
`);this.PageTitle="导入Excel发起流程"}Save_TextBox_X(l,a,x,p,i){}Init(){return E(this,null,function*(){this.RequestVal("FlowNo"),this.AddGroup("A","选择方式"),this.FileUpload("Excel","上传Excel文件",this.Excel_Help,"请上传符合格式的Excel文件."),this.Table("Excel.SelectItems","选择数据",this.Excel_SelectItems_Help,!1,yield void 0)})}GenerSorts(){return E(this,null,function*(){return Promise.resolve([])})}}export{G as GPN_StartFlowByImpExcel};
