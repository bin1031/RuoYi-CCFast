var W=Object.defineProperty;var Y=(f,l,n)=>l in f?W(f,l,{enumerable:!0,configurable:!0,writable:!0,value:n}):f[l]=n;var K=(f,l,n)=>(Y(f,typeof l!="symbol"?l+"":l,n),n);var x=(f,l,n)=>new Promise((h,u)=>{var S=p=>{try{d(n.next(p))}catch(w){u(w)}},R=p=>{try{d(n.throw(p))}catch(w){u(w)}},d=p=>p.done?h(p.value):Promise.resolve(p.value).then(S,R);d((n=n.apply(f,l)).next())});import{PageBaseGroupNew as Z,GPNReturnObj as I,GPNReturnType as P}from"./PageBaseGroupNew-DW_6QNYN.js";import{ClassFactory as G}from"./ClassFactory-CXi9H71S.js";import{h as $}from"./entry/index-BvUlg1FH-1713174065496.js";import{SysEnums as tt}from"./SysEnum-CsgdiQ0U.js";import O from"./DBAccess-D20YhwGf.js";import{X as j}from"./xlsx-BwyslEQ_.js";import{f as M}from"./antd-7b27jOKk.js";import"./Group-D-E0jV6Y.js";import"./Page-B_FDV3EE.js";import"./EnumLab-mdeofZu2.js";import"./vue-D_JyjWda.js";import"./UAC-BR8jbjer.js";import"./Map-CexQFNKc.js";import"./Attrs-CvPMgDdJ.js";import"./EnumLab-DyYKi7wT.js";import"./DataType-QDvYkfRq.js";import"./ParamUtils-CdePk7Gp.js";import"./SystemConfig-BBjqhsU8.js";import"./bignumber-Di2xnmyd.js";import"./ParamsUtils-BD2HO9t6.js";import"./Attr-DvATCnSZ.js";import"./Config-DX-PNn_l.js";import"./SearchNormal-Cv50DGCi.js";import"./SearchFKEnum-VUpekO6r.js";import"./Glo-CrU9U6J3.js";import"./EnMapExt-CVSC0tuD.js";import"./EntityMyPK-0N56e8Vg.js";import"./Entities-DkC7Cymy.js";import"./EntityNoName-ClodctWX.js";import"./BSEntity-R1GjI7o5.js";import"./Events-D9tOL1Ad.js";class Ft extends Z{constructor(){super("GPN_ImpTSEntity");K(this,"Help0",`
  #### 清空方式
  - 首先删除现在的数据，把指定的模板的数据导入到数据库.
  - 执行之前需要慎重.
  `);K(this,"Help1",`
  #### 更新方式导入
  - 首先删除现在的数据，把指定的模板的数据导入到数据库.
  - 执行之前需要慎重.
  `);K(this,"Help2",`
  #### 追加方式导入
  - 在现有的数据基础上追加数据, 如果有主键系统将会更新. 没有主键系统将会自动生成.
  `);K(this,"HelpIt",`
  #### 数据制作说明
   - 新建一个Excel文件，比如 AAA.xlsx,
   - 在excel的工具栏中，找到文件另存为命令，选择 (Excel 工作簿(*.xlsx))格式. 
   - 在第一行数据填入如下列 </li>
   - 测试该模版是否可用,如果可用就把该文件放到 DatUser\\TempleteOfImp\\ 
   - 如果不可用：请尝试下载一个AccessDatabaseEngine.exe 文件安装到服务器上试试.
   #### 外键字段列
   - 外键字段列，存储的是外键名称， 比如：班级字段，存储的是 '1年级' 
   - 系统导入进去的则是 001 .
   #### 枚举字段
   - 枚举字段，存储的是标签列  比如：性别字段，存储的是 '女' 
   - 系统导入进去的则是 0.
   #### 外部数据源字段
   - 需要两个列, abc 与 abcT
   - abc 存储的是编号, abcT则是中文名称.
   #### Pop字段字段列
   - 列是Pop模式的列,  需要两个字段abc, 与abcT  abc存储 编号列， abcT存储的名称列.
   - 比如：选修科目字段, 要增加一个影子字段 选修科目T, 
   - '选修科目' 是存储的外键数据, 比如:001,002  
   - '选修科目T' 是存储的外键数据, 比如:语文,数学
  `);this.PageTitle="导入实体数据"}Init(){return x(this,null,function*(){this.AddGroup("A","导入数据"),this.FileUpload("0","清空方式导入","请上传符合格式的模板数据,执行之前阅读帮助.",this.Help0),this.FileUpload("1","更新方式导入","请上传符合格式的模板数据,执行之前阅读帮助.",this.Help1),this.FileUpload("2","追加方式导入","请上传符合格式的模板数据,执行之前阅读帮助.",this.Help2);const n=this.RequestVal("TSEnName"),{VITE_GLOB_API_URL:h}=$(),u=yield G.GetEn(n);yield u.Init(),u.setPKVal("xx"),yield u.RetrieveFromDBSources();const S=h+"/DataUser/TempleteOfImp/"+n+".xls";this.AddGroup("B","模板"),this.AddGoToUrl("DownTemplate","下载模板",S),this.AddHelp("Help","模板说明",this.HelpIt)})}GenerSorts(){return x(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(n,h,u,S,R){return x(this,null,function*(){var d,p,w;if(["0","1","2"].includes(n)){try{const A=this.RequestVal("TSEnName"),b=yield G.GetEns(A);if(n==="0"&&!window.confirm("此模式会清空所有数据并进行导入，是否继续?"))return;const _=yield(t=>new Promise((e,s)=>{const i=new FileReader;i.onload=o=>{var m;const y=(m=o.target)==null?void 0:m.result;if(!y){s("文件读取失败");return}const a=j.read(y,{type:"binary"}),r=a.Sheets[a.SheetNames[0]],c=j.utils.sheet_to_json(r,{header:1});e(c)},i.onerror=o=>{s(o)},i.readAsArrayBuffer(t)}))(this.UploadFile),F=_[0],q=_.slice(1).map(t=>{const e={};return F.forEach((s,i)=>{e[s]=t[i]}),e}),T=[],L=b.GetNewEntity,B=L._enMap.attrs,X=L._enMap.enMapExts,k=B.filter(t=>t.IsFK),g=new Map;for(const t of k){const e=t.HisFKEns;if(!e)continue;const s=yield G.GetEns(e);yield s.RetrieveAll(),g.set(e,s.map(i=>Object.fromEntries(i.Row)))}const C=B.filter(t=>t.IsDBSource),H=new Map;for(const t of C){const e=t.UIBindKey;e&&H.set(t.Key,yield O.RunSQLReturnTable(e))}const Q=B.filter(t=>t.IsEnum),N=new Map;for(const t of Q){const{UITag:e,UIBindKey:s}=t;if(!e){const o=new tt;yield o.Retrieve("EnumKey",s),N.set(t.Key,o.map(y=>[y.EnumKey,y.Lab]));continue}if(!(e!=null&&e.includes("@")))continue;const i=e.split("@").filter(o=>!!o).map(o=>o.split("="));N.set(t.Key,i)}const z=X.filter(t=>t.ExtType==="PopList"),V=new Map;for(const t of z){const e=yield O.RunSQLReturnTable(t.Tag2);V.set(t.AttrOfOper,e)}const D={是:1,否:0,true:1,false:0},U=t=>Object.keys(D).includes(t)?D[t]:t;for(const t of q){const e=b.GetNewEntity;for(const s of F){const i=B.find(a=>a.Desc===s);if(!i)continue;const{Key:o,HisFKEns:y}=i;if(i.IsFK){const a=g.get(y);if(!a)continue;const r=a.find(c=>c.Name===t[s]);if(!r)continue;e.SetValByKey(o,r.No);continue}if(i.IsDBSource){const a=H.get(i.Key);if(!a)continue;const r=a.find(c=>c.Name===t[s]);if(!r)continue;e.SetValByKey(o,r.No),e.SetValByKey(o+"T",t[s]);continue}if(i.IsEnum){const r=(d=N.get(o).find(c=>(c==null?void 0:c[1])==t[s]))==null?void 0:d[0];if(!r)continue;e.SetValByKey(o,U(r)),e.SetValByKey(o+"Text",t[s]);continue}if(i.IsBoolean){e.SetValByKey(o,U(t[s]));continue}if(V.has(o)){const a=V.get(o);let r=t[s],c="";if(!r)continue;if(r.includes(",")){r=r.split(",").filter(E=>!!E);const m=[];for(const E of r){const v=(p=a.find(J=>J.Name===E))==null?void 0:p.No;v&&m.push(v)}c=m.join(",")}else{const m=(w=a.find(E=>E.Name===r))==null?void 0:w.No;m&&(c=m)}e.SetValByKey(o,c),e.SetValByKey(o+"T",t[s]);continue}e.SetValByKey(o,t[s])}T.push(e)}if(n==="0"){yield b.RetrieveAll();const t=[];for(const e of b)t.push(e.Delete());return M.info("正在清空数据..."),yield Promise.all(t),M.success("清空成功, 执行导入中..."),yield Promise.all(T.map(e=>e.Insert())),new I(P.Message,"清空导入成功")}if(n==="1")return yield Promise.all(T.map(t=>t.Save())),new I(P.Message,"更新导入成功");if(n==="2"){for(const t of T)t.setPKVal(null),yield t.Insert();return new I(P.Message,"追加导入成功")}}catch(A){M.error(A.toString()||"导入失败")}return}return Promise.resolve(new I(P.Message,"未知操作"))})}}export{Ft as GPN_ImpTSEntity};
