var a=Object.defineProperty;var i=(r,e,t)=>e in r?a(r,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):r[e]=t;var p=(r,e,t)=>(i(r,typeof e!="symbol"?e+"":e,t),t);import{UAC as m}from"./UAC-BLq0l7mQ.js";import{e as s,M as o}from"./Map-DaJJGl-W.js";import{EntityMyPK as n}from"./EntityMyPK-CjrjYcEL.js";import"./entry/index-BSHCvnYS-1715227668914.js";import"./vue-BELWaG5H.js";import"./antd-CNeq-Lum.js";import"./Attrs-B3EJItRE.js";import"./EnumLab-ouq2Z18k.js";import"./Attr-5-n6SgZE.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-BCt6vpgE.js";import"./EnMapExt-DiN_7kQJ.js";import"./EntityNoName-0NWMTgM7.js";import"./Entities-CcpKESzn.js";import"./BSEntity-BjZ0MsOq.js";import"./Events-D9tOL1Ad.js";class U extends n{constructor(t){super("TS.MapExt.EnumHidItem");p(this,"Desc1",`
  #### 说明
   - 设置格式
   - @0=1,2,3
   - @1=4,5
   - 标识当选项是0的时候,枚举值隐藏1,2,3 当选项=1的时候，隐藏4,5.
   #### 枚举值
   - 请打开枚举库查看, 对应的IntKey.
   - 也可以通过,select * from sys_enum WHERE EnumKey='xxxxx' 查看 枚举的键值.
  `);this.RefEnName="TS.Sys.MapExt",t&&(this.MyPK=t)}get HisUAC(){const t=new m;return t.IsDelete=!0,t.IsUpdate=!0,t.IsInsert=!0,t}get EnMap(){const t=new o("Sys_MapExt","点击事件隐藏选项");return t.AddMyPK(),t.AddTBString(s.FK_MapData,null,"表单ID",!0,!0,100),t.AddDDLSQL(s.Tag,null,"联动的控件",`
    SELECT KeyOfEn as No, Name FROM Sys_MapAttr 
    WHERE LGType=1 AND UIVisible=1 AND UIIsEnable=1 AND FK_MapData='@FK_MapData' AND KeyOfEn!='@AttrKey'`,!0,null,!1,100),t.AddTBStringDoc(s.Tag4,null,"配置项",!0,!1,!0,this.Desc1),this._enMap=t,this._enMap}}export{U as EnumHidItem};
