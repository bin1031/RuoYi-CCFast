var u=Object.defineProperty;var c=(i,e,t)=>e in i?u(i,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):i[e]=t;var o=(i,e,t)=>c(i,typeof e!="symbol"?e+"":e,t);var h=(i,e,t)=>new Promise((p,n)=>{var a=r=>{try{m(t.next(r))}catch(g){n(g)}},s=r=>{try{m(t.throw(r))}catch(g){n(g)}},m=r=>r.done?p(r.value):Promise.resolve(r.value).then(a,s);m((t=t.apply(i,e)).next())});import{bj as S}from"./entry/index-D1KiW6Ye-1772173619516.js";import{M as f,a as l}from"./MapExt-BqYiDMSK.js";import{PageBaseGroupEdit as A}from"./PageBaseGroupEdit-XA5NiGIs.js";import"./vue-B_nnECRD.js";import"./antd-CUTIsBG-.js";import"./Help-D0bDMZWg.js";class M extends A{constructor(){super("GPE_NumSteplength");o(this,"Desc1",`
  #### 禁用步长输入
  - 不使用步长输入功能，文本框不显示+/-图标，需要手动输入数值。
  - 适用于需要精确输入数值的场景。
  #### 步长输入说明
  - **定义**：为了方便用户数据采集，使用+/-符号来完成文本框的数值数据录入，点击+/-一次的增量或者减量数据。
  - **示例**：设置步长为10，每点击一次+，文本框的数值就在原来的数据上增加10。
  - **禁用步长**：文本框不使用+/-图标，不启用步长功能。
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/NumSteplength/Img/NumSteplength.png "屏幕截图.png")
  `);o(this,"Desc2",`
  #### 启用步长输入
  - 设置步长值，文本框显示+/-图标，点击时按步长增减数值。
  - **步长格式**：请输入步长参数，不能为0或负数。
  - **格式示例**：0.5、1、10、100等
  #### 使用示例
  - **步长为1**：点击+，数值增加1；点击-，数值减少1
  - **步长为10**：点击+，数值增加10；点击-，数值减少10
  - **步长为0.5**：点击+，数值增加0.5；点击-，数值减少0.5
  #### 注意事项
  - 步长值不能为0或负数
  - 支持整数和小数
  - 步长值会保存到字段的参数字段中
  #### 效果图
  - ![输入图片说明](./resource/WF/Admin/FrmLogic/MapExt/NumSteplength/Img/NumSteplength.png "屏幕截图.png")
  `);this.PageTitle="步长输入"}Init(){this.entity=new f,this.KeyOfEn=l.DoWay,this.AddGroup("A","数值输入值限制"),this.Blank("0","禁用步长",this.Desc1),this.SingleTB("1","启用步长输入",l.Tag,this.Desc2,"格式:0.5")}BtnClick(t,p,n){}AfterSave(t,p){return h(this,null,function*(){var s;if(this.entity==null)return;const n=(s=this.entity)==null?void 0:s.AttrOfOper,a=new S(n);yield a.Retrieve(),t==="0"?a.SetPara("NumSteplength",""):a.SetPara("NumSteplength",this.entity.Tag)})}}export{M as GPE_NumSteplength};
