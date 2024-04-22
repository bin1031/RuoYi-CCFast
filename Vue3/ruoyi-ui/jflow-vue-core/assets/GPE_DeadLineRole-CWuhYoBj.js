var m=Object.defineProperty;var n=(e,t,i)=>t in e?m(e,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[t]=i;var o=(e,t,i)=>(n(e,typeof t!="symbol"?t+"":t,i),i);import{DeadLineRole1 as r}from"./DeadLineRole1-Dch5pR9z.js";import{PageBaseGroupEdit as s}from"./PageBaseGroupEdit-CI9JuRQD.js";import{Flow as a}from"./Flow-Cya-lY9O.js";import"./EntityNoName-VgCDnIhS.js";import"./entry/index-Cd3mirsX-1713775451301.js";import"./vue-D_JyjWda.js";import"./antd-C_yzycpo.js";import"./Entities-CpXplQzw.js";import"./UAC-Bf0Kp6Qe.js";import"./Map-DTegMGFL.js";import"./Attrs-DIeNkkQx.js";import"./EnumLab-ouq2Z18k.js";import"./Attr-DaPlIJbU.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-D18E1nqa.js";import"./EnMapExt-BqT6MgMp.js";import"./EntityMyPK-CpIVflHZ.js";import"./BSEntity-CuNDulLz.js";import"./Events-D9tOL1Ad.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./Help-B-ydULcp.js";class H extends s{constructor(){super("GPE_DeadLineRole");o(this,"Desc0",`
  #### 帮助
   - 不设置，整个流程没有时间限制。
  `);o(this,"Desc1",`
  #### 帮助
   - 该设置，可以为空。
   - 用来限制该流程可以在什么时间段内完成。
   - WF_CH 这个表用于存储时效考核数据,您可以仔细研究该表的结构并做想用的考核数据的使用。
  #### 配置图
   ![输入图片说明](/resource/WF/Admin/AttrFlow/DeadLineRole/Img/DeadLineRole.png "屏幕截图.png")  
  `);this.PageTitle="流程完成时限规则"}Init(){this.entity=new a,this.KeyOfEn="DeadLineRole",this.AddGroup("A","流程完成时限规则"),this.Blank("0","不设置",this.Desc0),this.AddEntity("1","不计算节假日",new r,this.Desc1),this.AddEntity("2","计算节假日",new r,this.Desc1)}BtnClick(i,p,d){}AfterSave(i,p){}}export{H as GPE_DeadLineRole};
