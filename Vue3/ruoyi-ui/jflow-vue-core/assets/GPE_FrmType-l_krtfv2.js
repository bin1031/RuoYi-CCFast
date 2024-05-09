var m=Object.defineProperty;var e=(p,t,i)=>t in p?m(p,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):p[t]=i;var r=(p,t,i)=>(e(p,typeof t!="symbol"?t+"":t,i),i);import{MapData as a,MapDataAttr as s}from"./MapData-69kiXywB.js";import{PageBaseGroupEdit as n}from"./PageBaseGroupEdit-Bitqs7Cb.js";import"./UAC-BLq0l7mQ.js";import"./entry/index-BSHCvnYS-1715227668914.js";import"./vue-BELWaG5H.js";import"./antd-CNeq-Lum.js";import"./Map-DaJJGl-W.js";import"./Attrs-B3EJItRE.js";import"./EnumLab-ouq2Z18k.js";import"./Attr-5-n6SgZE.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-BCt6vpgE.js";import"./EnMapExt-DiN_7kQJ.js";import"./EntityMyPK-CjrjYcEL.js";import"./Entities-CcpKESzn.js";import"./EntityNoName-0NWMTgM7.js";import"./BSEntity-BjZ0MsOq.js";import"./Events-D9tOL1Ad.js";import"./EnumLab-s73159Ri.js";import"./GloComm-DbmZApo7.js";import"./FrmTrack-BN2ze9dg.js";import"./DBAccess-Doz6vvk5.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-BJaEdL3h.js";import"./Help-B-ydULcp.js";class v extends n{constructor(){super("GPE_FrmType");r(this,"Desc0",`  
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
  `);this.PageTitle="表单工作模式"}Init(){this.entity=new a,this.KeyOfEn=s.FrmType,this.AddGroup("A","表单工作模式"),this.Blank("0","经典表单",this.HelpUn),this.Blank("9","开发者表单",this.HelpUn),this.Blank("10","章节表单",this.HelpUn),this.Blank("6","VSTO表单",this.HelpUn)}BtnClick(i,o,l){}AfterSave(i,o){}}export{v as GPE_FrmType};
