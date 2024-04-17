var m=Object.defineProperty;var s=(r,i,t)=>i in r?m(r,i,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[i]=t;var o=(r,i,t)=>(s(r,typeof i!="symbol"?i+"":i,t),t);import{PageBaseGroupEdit as c}from"./PageBaseGroupEdit-6O7bUXcT.js";import{Node as n,NodeAttr as l}from"./Node-C9x12czH.js";import"./Group-D-E0jV6Y.js";import"./EnumLab-mdeofZu2.js";import"./Page-B_FDV3EE.js";import"./entry/index-CQmH7rRW-1713343369009.js";import"./vue-D_JyjWda.js";import"./antd-CCCkxUT9.js";import"./DataType-D4WUbkqR.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-Dz9IKQHU.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./ClassFactory-CewCwZkY.js";import"./Help-B-ydULcp.js";import"./UAC-CDxo8lnT.js";import"./Map-R7LKWN_C.js";import"./Attrs-BfoAXiGu.js";import"./EnumLab-DyYKi7wT.js";import"./Attr-BHMeXQ49.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-5S60Bf7R.js";import"./EnMapExt-CUbHpOJ7.js";import"./EntityMyPK-DhpZMrPv.js";import"./Entities-Dh922teF.js";import"./EntityNoName-Dlr8WPKc.js";import"./BSEntity-BP3vbkx3.js";import"./Events-D9tOL1Ad.js";import"./EntityNodeID-0-7pj0LI.js";class U extends c{constructor(){super("GPE_BlockModel");o(this,"Desc0",`
  #### 帮助
   - 默认模式，不阻塞。
   - 在发送的的时候，符合什么样的条件，才不让它运行下去。
`);o(this,"Desc1",`
  #### 帮助
   - 配置一个SQL，该SQL返回一行一列的数值类型的值。
   - 如果该值大于0，则阻塞发送, 反之不阻塞.
   - 配置的参数支持ccbpm表达式。
`);o(this,"Desc2",`
 #### 帮助
  - 配置一个表达式, 比如: @MyFieldName = 1 该表达式成立的时候，系统就不能向下发送。 
  - 表达式：@+字段名+空格+运算符+空格+值；字段名就是节点表单的所有字段，空格为英文状态下空格，运算符包含=、!=、>、>=、<、<=、LIKE 
  - 注意: 仅仅支持一个表达式 . 比如: @JinE > 10000 
 
 `);o(this,"Desc3",`
 #### 帮助
   - 当前节点吊起了子流程，并且有未完成的子流程时就不能向下运动。
   - 所有的在此节点上启动的子流程，都完成后，该节点才能发送。
 
 `);o(this,"Desc4",`
 #### 帮助
  - 当该节点向下运动时，要检查指定的历史节点曾经启动的指定的子流程全部完成，作为条件。
  - 例如：在D节点上，要检查曾经在C节点上启动的甲子流程是否全部完成，如果完成就不阻塞。
  - 配置格式：@指定的节点1=子流程编号1@指定的节点n=子流程编号n。

 `);o(this,"Desc5",`
 #### 帮助
  - 当该节点向下运动时，要检查指定的子流程是否运行过指定的节点，作为条件。
  - 例如：在D节点上，要检查启动的子流程是否全部运行到指定的节点，如果完成就不阻塞。
  - 配置格式：@指定的节点1=子流程节点编号1@指定的节点n=子流程节点编号n。。
 
 `);o(this,"Desc6",`
 #### 帮助
  - 当该节点向下运动时，要检查指定平级子流程是否运行过指定的节点，作为条件。
  - 例如：在D节点上，要检查启动的平级子流程是否全部运行到指定的节点，如果完成就不阻塞。
  - 配置格式：402，503。

 `);this.PageTitle="发送阻塞"}Init(){this.entity=new n,this.KeyOfEn=l.BlockModel,this.AddGroup("A","+通用阻塞"),this.Blank("0","不阻塞",this.Desc0),this.SingleTBSQL("3","按照SQL/URL阻塞","BlockExp",this.Desc1,"请按照帮助设置SQL"),this.SingleTB("4","按照表达式阻塞","BlockExp",this.Desc2,"请输入表达式..."),this.AddGroup("B","+父子流程规则"),this.Blank("1","当前节点有未完成的子流程时.",this.Desc3),this.SingleTB("2","按约定格式阻塞未完成子流程","BlockExp",this.Desc4,"输入流程编号，多个用逗号分来，比如:001,002"),this.SingleTB("5","是否启用为父流程时，子流程未运行到指定的节点.","BlockExp",this.Desc5,"输入流程编号，多个用逗号分来，比如:001,002"),this.SingleTB("6","是否启用为平级子流程时，子流程未运行到指定的节点","BlockExp",this.Desc6,"输入流程编号，多个用逗号分来，比如:001,002")}AfterSave(t,e){if(t==e)throw new Error("Method not implemented.")}BtnClick(t,e,p){if(t==e||t===p)throw new Error("Method not implemented.")}}export{U as GPE_BlockModel};
