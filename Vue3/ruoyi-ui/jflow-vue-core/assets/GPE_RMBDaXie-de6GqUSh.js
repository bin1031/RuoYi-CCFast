var c=Object.defineProperty;var E=(e,t,i)=>t in e?c(e,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[t]=i;var n=(e,t,i)=>(E(e,typeof t!="symbol"?t+"":t,i),i);var s=(e,t,i)=>new Promise((a,o)=>{var D=r=>{try{p(i.next(r))}catch(m){o(m)}},g=r=>{try{p(i.throw(r))}catch(m){o(m)}},p=r=>r.done?a(r.value):Promise.resolve(r.value).then(D,g);p((i=i.apply(e,t)).next())});import{f as B,e as M}from"./Map-C1mETfYf.js";import{PageBaseGroupEdit as R}from"./PageBaseGroupEdit-DjsqPrtQ.js";import"./Attrs-CcdPU7qp.js";import"./EnumLab-DyYKi7wT.js";import"./entry/index-Dg1RUsML-1713602805609.js";import"./vue-D_JyjWda.js";import"./antd-CCCkxUT9.js";import"./Attr-FvxxhqPB.js";import"./Config-DX-PNn_l.js";import"./UAC-CtO-Z2jb.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-DLF_axCP.js";import"./EnMapExt-D6goHrh-.js";import"./EntityMyPK-CJBtjYGl.js";import"./Entities-Cernt-Oe.js";import"./EntityNoName-B1jB5WXN.js";import"./BSEntity-BTaLRCNS.js";import"./Events-D9tOL1Ad.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";class b extends R{constructor(){super("GPE_RMBDaXie");n(this,"Desc0",`
  #### 帮助
   - 定义：当前输入金额类型的数据，要实现对其他只读的文本框进行大写输出（在一个金额类型或者数值类型的字段输入时自动在另外一个文本框上显示该输入值的人民币大写.）。
   - 设置过程: 1.创建一个大写输出的文本框;2.设置只读状态;3.在需要转大小写的字段上点击属性;4.设置人民币大写.
   - 比如: **合同付款金额**需要转人民币大写，就可以在**合同付款金额**的字段属性中 => 基本设置 => 人民币大写 => 选择只读的人民币大写字段，选择输出人民币大写的字段点击保存即可。
   - 应用场景：银行、单位和个人在填写各种票据和结算凭证时必须遵守严格的标准和规范.
   #### 效果图
   - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/RMBDaXie/Img/RMBDaXieyanshi.png "屏幕截图.png") 

   ### 配置图
   - 配置图例1
   - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/RMBDaXie/Img/RMBDaXie2.png "屏幕截图.png") 
   - 配置图例2
   - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/RMBDaXie/Img/RMBDaXie1.png "屏幕截图.png") 
   - 配置图例3
   - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/RMBDaXie/Img/RMBDaXie.png "屏幕截图.png") 
   - 运行图例
   ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/RMBDaXie/Img/RMBDaXieyanshi.png "屏幕截图.png") 
 
   `);n(this,"Desc1",`
  #### 帮助
   - 不启用：不对其他文本框实现大写转换.
   - 人民币大写：当前输入金额类型的数据，要实现对其他只读的文本框进行大写输出。
  #### 效果图
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapExt/RMBDaXie/Img/RMBDaXieyanshi.png "屏幕截图.png") 
  `);this.PageTitle="人民币大写"}Init(){return s(this,null,function*(){this.entity=new B,this.KeyOfEn=M.DoWay,yield this.entity.InitDataForMapAttr("RMBDaXie",this.GetRequestVal("PKVal")),this.AddGroup("A","人民币大写"),this.Blank("0","不启用",this.Desc0),this.SingleDDLSQL("1","选择只读的人民币大写字段",M.Tag,this.Desc0,"SELECT KeyOfEn as No, Name FROM Sys_MapAttr WHERE FK_MapData='@FK_MapData' AND UIVisible=1 AND UIIsEnable = 0 AND MyDataType=1",!1)})}AfterSave(i,a){if(i==a)throw new Error("Method not implemented.")}BtnClick(i,a,o){if(i==a||i===o)throw new Error("Method not implemented.")}}export{b as GPE_RMBDaXie};
