var m=Object.defineProperty;var e=(p,t,i)=>t in p?m(p,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):p[t]=i;var r=(p,t,i)=>(e(p,typeof t!="symbol"?t+"":t,i),i);import{MapData as a,MapDataAttr as s}from"./MapData-tZsSf4J0.js";import{PageBaseGroupEdit as n}from"./PageBaseGroupEdit-BS6iQcqG.js";import"./UAC-CQQW0w-B.js";import"./entry/index-B8LV66Yq-1711106914228.js";import"./vue-DQhlw3Fp.js";import"./antd-bxgYqXvL.js";import"./Map-B3DQZdLL.js";import"./Attrs-BA5LgYJz.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-DAH1XG6G.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-BIkSBShB.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-DeGrIgTa.js";import"./RefMethod-pkK99_Sa.js";import"./Config-B_WBn3-T.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Cc8NRwXN.js";import"./EnMapExt-25wET449.js";import"./EntityNoName-BfU375Wb.js";import"./Entities-B_wY8bsy.js";import"./EnumLab-s73159Ri.js";import"./GloComm-W7B2VZs4.js";import"./FrmTrack-FrdbTF7t.js";import"./DBAccess-5fTp1u51.js";import"./EntityMyPK-mZ7_lwI_.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-VNcEBa-D.js";import"./Help-B-ydULcp.js";class j extends n{constructor(){super("GPE_FrmType");r(this,"Desc0",`  
  #### 帮助
  - 使用表格的方式编辑数据，如下图.
  - 适用于列较少，数据量小，编辑简单直观. 
  #### 图例
  - 表格模式
  -
  `);r(this,"Desc1",`
  #### 帮助
  - 使用表单的方式编辑数据，如下图.
  - 适用于列较多，有孙表，编辑新建需要弹窗.  
  #### 列表图例
  - 点击红色的区域，新建与编辑.
  - 列表的数据都是只读的.
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapDtl/EditModel/Card1.png "表格模式")  
  #### 编辑图例
  - 从表就是一个新的表单.
  - ![输入图片说明](/resource/WF/Admin/FrmLogic/MapDtl/EditModel/Card2.png "表格模式")  
  - 可以使用【保存并新建】，【删除】等操作.
  `);r(this,"Desc2",`
  #### 帮助
  - 同经典表单，只是表单的展示不同.
  `);this.PageTitle="表单工作模式"}Init(){this.entity=new a,this.KeyOfEn=s.FrmType,this.AddGroup("A","表单工作模式"),this.Blank("0","经典表单",this.HelpUn),this.Blank("9","开发者表单",this.HelpUn),this.Blank("10","章节表单",this.HelpUn),this.Blank("6","VSTO表单",this.HelpUn)}BtnClick(i,o,l){}AfterSave(i,o){}}export{j as GPE_FrmType};
