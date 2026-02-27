var l=Object.defineProperty;var n=(e,r,o)=>r in e?l(e,r,{enumerable:!0,configurable:!0,writable:!0,value:o}):e[r]=o;var t=(e,r,o)=>n(e,typeof r!="symbol"?r+"":r,o);import{MapData as m,MapDataAttr as p}from"./MapData-LaKCjg3t.js";import{PageBaseGroupEdit as d}from"./PageBaseGroupEdit-XA5NiGIs.js";import"./entry/index-D1KiW6Ye-1772173619516.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./EnumLab-CsLi93T0.js";import"./Help-D0bDMZWg.js";class A extends d{constructor(){super("GPE_FrmType");t(this,"FoolForm",`
  #### 经典表单
  - 设计方便，界面简洁清晰，是最常用的表单类型。
  - **视频教程**：https://drive.weixin.qq.com/s?k=AOsAZQczAAY9NtLjEw
  - **特点**：
    - 字段的顺序可以通过拖拽实现移动
    - 通过栅栏格来布局界面元素
    - 可以通过定义文本属性来体现不同控件的展示要求（文本，单选，多选，定位，评分，多附件，地图，身份证识别等）
  #### 使用场景
  - 常规表单：大多数表单场景
  - 需要灵活布局的表单
  - 需要丰富控件的表单
  #### 图例
  - 图例1
  - ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Img/FoolFrmD.png "屏幕截图.png")
  - 图例2
  - ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Img/FoolFrmD2.png "屏幕截图.png")
  `);t(this,"zhangjie",`
  #### 章节表单
  - 填报的数据是有规则的大文档，比如合同、项目申报、操作手册等具有目录层次的表单。
  - **结构**：这个文档有章、节、内容三部分组成。
  - **节内容支持**：大文本、多字段、附件、图片附件、从表、自定义URL。
  - **特点**：内容展示丰富，填写直观方便。
  #### 使用场景
  - 合同表单：需要章节结构的合同文档
  - 项目申报：需要章节结构的项目申报文档
  - 操作手册：需要章节结构的操作手册
  - 任何需要章节结构的文档类表单
  #### 图例
  - ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Img/zhangjie.png "屏幕截图.png")
  `);t(this,"VSTO",`
  #### VSTO表单Excel
  - VSTO表单也叫Excel表单，使用Excel作为表单模板。
  - **特点**：
    - 可以实现样式复杂的页面需求
    - 通过Excel的展示方式，可以实现复杂的科学计算
    - 前端操作依赖于本机的Excel系统，从网页上点击启动本机的Excel程序，加载表单模版与数据，完成表单的展现
  #### 使用场景
  - 复杂计算表单：需要复杂科学计算的表单
  - Excel样式表单：需要Excel样式的表单
  - 任何需要Excel功能的表单
  #### 图例
  - ![输入图片说明](./resource/WF/Admin/AttrNode/FrmSln/Img/VSTO-Excel.png "表格模式")  
  #### 注意事项
  - 需要客户端安装Excel
  - 从网页点击启动本机Excel程序
  - 支持Excel的所有功能
  `);t(this,"VSTOWord",`
  #### VSTO表单Word
  - 使用Word作为表单模板，适合文档类表单。
  - **特点**：
    - 可以实现样式复杂的文档需求
    - 通过Word的展示方式，可以实现丰富的文档格式
    - 前端操作依赖于本机的Word系统，从网页上点击启动本机的Word程序，加载表单模版与数据，完成表单的展现
  #### 使用场景
  - 文档类表单：需要Word格式的表单
  - 复杂格式表单：需要复杂格式的表单
  - 任何需要Word功能的表单
  #### 注意事项
  - 需要客户端安装Word
  - 从网页点击启动本机Word程序
  - 支持Word的所有功能
  `);this.PageTitle="表单工作模式"}Init(){this.entity=new m,this.KeyOfEn=p.FrmType,this.AddGroup("A","表单工作模式"),this.Blank("0","经典表单",this.FoolForm),this.Blank("10","章节表单",this.zhangjie),this.Blank("6","VSTO表单Excel",this.VSTO),this.Blank("61","VSTO表单Word",this.VSTOWord)}BtnClick(o,i,a){}AfterSave(o,i){}}export{A as GPE_FrmType};
