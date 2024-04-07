var m=Object.defineProperty;var n=(o,t,i)=>t in o?m(o,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):o[t]=i;var e=(o,t,i)=>(n(o,typeof t!="symbol"?t+"":t,i),i);import{DeadLineRole1 as r}from"./DeadLineRole1-T7xYp8SZ.js";import{PageBaseGroupEdit as s}from"./PageBaseGroupEdit-CUb8Z-Oh.js";import{Flow as a}from"./Flow-BUMcLXHR.js";import"./EntityNoName-C09S8NE-.js";import"./DataType-DpTs4Ny-.js";import"./entry/index-BvRMAq0p-1712492094059.js";import"./vue-D_JyjWda.js";import"./antd-DOCjsV4W.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-N-n8JtmH.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Entities-4-e8iIgz.js";import"./UAC-DLBlKWjS.js";import"./Map-BkyVcPMS.js";import"./Attrs-W9NDTQLV.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-DYBneIdb.js";import"./RefMethod-D-Xns3Pa.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-Dka5PQlu.js";import"./EnMapExt-BT0shwX0.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";import"./BSEntity-Bv1K2Onq.js";class S extends s{constructor(){super("GPE_DeadLineRole");e(this,"Desc0",`
  #### 帮助
   - 不设置，整个流程没有时间限制。
  `);e(this,"Desc1",`
  #### 帮助
   - 该设置，可以为空。
   - 用来限制该流程可以在什么时间段内完成。
   - WF_CH 这个表用于存储时效考核数据,您可以仔细研究该表的结构并做想用的考核数据的使用。
  #### 配置图
   ![输入图片说明](/resource/WF/Admin/AttrFlow/DeadLineRole/Img/DeadLineRole.png "屏幕截图.png")  
  `);this.PageTitle="流程完成时限规则"}Init(){this.entity=new a,this.KeyOfEn="DeadLineRole",this.AddGroup("A","流程完成时限规则"),this.Blank("0","不设置",this.Desc0),this.AddEntity("1","不计算节假日",new r,this.Desc1),this.AddEntity("2","计算节假日",new r,this.Desc1)}BtnClick(i,p,d){}AfterSave(i,p){}}export{S as GPE_DeadLineRole};
