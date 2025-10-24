var H=Object.defineProperty;var N=(e,i,a)=>i in e?H(e,i,{enumerable:!0,configurable:!0,writable:!0,value:a}):e[i]=a;var h=(e,i,a)=>N(e,typeof i!="symbol"?i+"":i,a);var s=(e,i,a)=>new Promise((Z,r)=>{var S=n=>{try{o(a.next(n))}catch(t){r(t)}},c=n=>{try{o(a.throw(n))}catch(t){r(t)}},o=n=>n.done?Z(n.value):Promise.resolve(n.value).then(S,c);o((a=a.apply(e,i)).next())});import{V as W,G as E,k as K}from"./entry/index-CAik1gEW-1761303463927.js";import Y from"./Dev2Interface-B50xFb2C.js";import{Prj as f}from"./Prj-C1K4UhrO.js";import{getPrjDataList as k}from"./PrjUtils-Cgdk--9A.js";import"./vue-DTi-L95t.js";import"./antd-COCqnrzr.js";import"./GenerWorkFlowExt-B8pKq9-b.js";import"./EntityWorkID-CPc2LA7o.js";import"./FlowSort-tbCeAncr.js";import"./FlowAdm-BUdu5V-w.js";class V extends W{constructor(){super("GPN_StartFlow009");h(this,"Imp",`
  #### 帮助
   - 从其他部门的人员里导入人员，放入本部门中.
   - 一个人拥有多个部门.
  `);h(this,"ImpExcel",`
  #### 帮助
   - 从excel导入数据.
   - 按照ccbpm的excel格式要求.
   - 格式文件位于 . 完善测试该方法.

  `);this.PageTitle="非轨道收入子项确认",this.ForEntityClassID="TS.PM.FGDSubproject"}Init(){return s(this,null,function*(){this.AddGroup("A","选择方式"),this.Table("Track0","选择项目",this.HelpTodo,!1,yield k("GPN_StartFlow009"))})}GenerSorts(){return s(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(a,Z,r,S,c){return s(this,null,function*(){if(a=="Track0"){const o=yield Y.Node_CreateBlank("009"),n=new f;n.setPKVal(r),yield n.Retrieve();const t=n.No,u=n.PrjName,g=n.SFZXM,C=n.ZXMBH,J=n.LiXiangShiJian,M=n.JSDWMCT,X=n.JSDW_Linker,p=n.JSDW_Tel,G=n.GongChengGaiKuang,T=n.XMLX,l=n.SQL_ZhuanYe,m=n.SQL_ZhuanYeT,L=n.GZLJSYJ,D=n.SheJiHeTongJinE,_=n.SheJiZhanBi,B=n.KanChaZhanBi,w=n.SJWCZCDZGCTZEZMJQT,P=n.KanChaWanChengZongCh,F="/#/WF/MyFlow?FlowNo=009&WorkID="+o+"&XiangMuBianHao="+t+"&XiangMuMingChen="+u+"&ZhuXiangMuBianHao="+C+"&LiXiangShiJian="+J+"&JianSheShanWeiMingCh="+M+"&ShanWeiLianXiRen="+X+"&LianXiRenDianHua="+p+"&GongChengGaiKuang="+G+"&XMLX="+T+"&SQL_ZhuanYe="+l+"&JiSuanYiJu="+L+"&HeTongJinE="+D+"&SheJiZhanBi="+_+"&KanChaZhanBi="+B+"&SJZCDZGCTZEZMJ="+w+"&KCZCDZGCTZEZMJ="+P+"&SFZXM="+g+"&SQL_ZhuanYeT="+m;return new E(K.OpenUrlByDrawer90,F,"流程")}})}}export{V as GPN_StartFlow009};
