var m=Object.defineProperty;var n=(e,t,i)=>t in e?m(e,t,{enumerable:!0,configurable:!0,writable:!0,value:i}):e[t]=i;var o=(e,t,i)=>(n(e,typeof t!="symbol"?t+"":t,i),i);import{DeadLineRole1 as r}from"./DeadLineRole1-D3_eZzc8.js";import{PageBaseGroupEdit as s}from"./PageBaseGroupEdit-B6J7GWKq.js";import{Flow as a}from"./Flow-BepmKY5u.js";import"./EntityNoName-EBlid65I.js";import"./DataType-C5GXGwio.js";import"./entry/index-BPOj_xeY-1710129341684.js";import"./vue-B0MSvQD-.js";import"./antd-VpienqVS.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-8n-EjYlj.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Entities-DavnJT3l.js";import"./UAC-CJnUDkUl.js";import"./Map-CLwG4W0y.js";import"./Attrs-dcm49MEw.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-pupUsr-v.js";import"./RefMethod-CMdZNb9i.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-CR_tcwpR.js";import"./EnMapExt-MUEw1q_z.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-VNcEBa-D.js";import"./Help-B-ydULcp.js";import"./BSEntity-BTZV6UXd.js";class O extends s{constructor(){super("GPE_DeadLineRole");o(this,"Desc0",`
  #### 帮助
   - 不设置，整个流程没有时间限制。
  `);o(this,"Desc1",`
  #### 帮助
   - 该设置，可以为空。
   - 用来限制该流程可以在什么时间段内完成。
   - WF_CH 这个表用于存储时效考核数据,您可以仔细研究该表的结构并做想用的考核数据的使用。
  #### 配置图
   ![输入图片说明](/resource/WF/Admin/AttrFlow/DeadLineRole/Img/DeadLineRole.png "屏幕截图.png")  
  `);this.PageTitle="流程完成时限规则"}Init(){this.entity=new a,this.KeyOfEn="DeadLineRole",this.AddGroup("A","流程完成时限规则"),this.Blank("0","不设置",this.Desc0),this.AddEntity("1","不计算节假日",new r,this.Desc1),this.AddEntity("2","计算节假日",new r,this.Desc1)}BtnClick(i,p,d){}AfterSave(i,p){}}export{O as GPE_DeadLineRole};
