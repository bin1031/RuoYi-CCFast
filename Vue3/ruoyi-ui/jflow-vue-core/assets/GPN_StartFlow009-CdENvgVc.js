var E=Object.defineProperty;var H=(e,i,a)=>i in e?E(e,i,{enumerable:!0,configurable:!0,writable:!0,value:a}):e[i]=a;var s=(e,i,a)=>H(e,typeof i!="symbol"?i+"":i,a);var h=(e,i,a)=>new Promise((S,r)=>{var Z=n=>{try{o(a.next(n))}catch(t){r(t)}},c=n=>{try{o(a.throw(n))}catch(t){r(t)}},o=n=>n.done?S(n.value):Promise.resolve(n.value).then(Z,c);o((a=a.apply(e,i)).next())});import{b6 as w,G as F,l as K}from"./entry/index-CEghkpg4-1732349436706.js";import Y from"./Dev2Interface-B5qsvXGa.js";import{Prj as b}from"./Prj-CCDEHD2X.js";import"./vue-DVVmW_Fd.js";import"./antd-CouFdzf6.js";class d extends w{constructor(){super("GPN_StartFlow009");s(this,"Imp",`
  #### 帮助
   - 从其他部门的人员里导入人员，放入本部门中.
   - 一个人拥有多个部门.
  `);s(this,"ImpExcel",`
  #### 帮助
   - 从excel导入数据.
   - 按照ccbpm的excel格式要求.
   - 格式文件位于 . 完善测试该方法.

  `);this.PageTitle="非轨道收入子项确认",this.ForEntityClassID="TS.PM.FGDSubproject"}Init(){return h(this,null,function*(){this.AddGroup("A","选择方式"),this.Table("Track0","选择项目",this.HelpTodo,!1,"SELECT No,No 项目编号,PrjName Name,ZXMBHT 主项目名称,LiXiangShiJian 立项时间,JSDWMCT 建设单位,DJGLDWT  代建管理单位名称,ZCBDWT 总承包单位名称,SJDWMCT 设计单位,KCSWMCT 勘察单位 FROM PM_Prj ")})}GenerSorts(){return h(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(a,S,r,Z,c){return h(this,null,function*(){if(a=="Track0"){debugger;const o=yield Y.Node_CreateBlank("009"),n=new b;n.setPKVal(r),yield n.Retrieve();const t=n.No,C=n.PrjName,u=n.SFZXM,J=n.ZXMBH,g=n.LiXiangShiJian,M=n.JSDWMCT,T=n.JSDW_Linker,X=n.JSDW_Tel,G=n.GongChengGaiKuang,D=n.XMLX,L=n.SQL_ZhuanYe,l=n.SQL_ZhuanYeT,p=n.GZLJSYJ,B=n.SheJiHeTongJinE,W=n.SheJiZhanBi,_=n.KanChaZhanBi,m=n.SJWCZCDZGCTZEZMJQT,N=n.KanChaWanChengZongCh,P="/#/WF/MyFlow?FlowNo=009&WorkID="+o+"&XiangMuBianHao="+t+"&XiangMuMingChen="+C+"&ZhuXiangMuBianHao="+J+"&LiXiangShiJian="+g+"&JianSheShanWeiMingCh="+M+"&ShanWeiLianXiRen="+T+"&LianXiRenDianHua="+X+"&GongChengGaiKuang="+G+"&XMLX="+D+"&SQL_ZhuanYe="+L+"&JiSuanYiJu="+p+"&HeTongJinE="+B+"&SheJiZhanBi="+W+"&KanChaZhanBi="+_+"&SJZCDZGCTZEZMJ="+m+"&KCZCDZGCTZEZMJ="+N+"&SFZXM="+u+"&SQL_ZhuanYeT="+l;return new F(K.OpenUrlByDrawer90,P,"流程")}})}}export{d as GPN_StartFlow009};
