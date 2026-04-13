import{nu as e,ru as t}from"./wf-app-CAdl_I1Q.js";import{Lg as n,cN as r,dP as i,fP as a,oB as o,ou as s,qm as c,rF as l,yF as u}from"./mobile-app-CtoiDAbU.js";var d=class extends a{constructor(){super(`GPN_Ath`),this.PageTitle=`附件组件`}Init(){this.AddGroup(`A`,`附件`),this.TextBox2_NameNo(`field`,`字段附件`,this.FieldAth,`Ath`,`字段ID`,`附件名称`,`我的附件`),this.AddIcon(`iconfont icon-attach`,`field`),this.TextBox2_NameNo(`table`,`表格附件`,this.FieldAth,`Ath`,`字段ID`,`附件名称`,`表格附件`),this.AddIcon(`iconfont icon-biaogefujian`,`table`),this.TextBox2_NameNo(`image`,`图片附件`,this.FieldAth,`Ath`,`字段ID`,`附件名称`,`我的图片`),this.AddIcon(`iconfont icon-tupianfujian`,`image`),this.TextBox2_NameNo(`write`,`写字板`,this.FieldAth,`Ath`,`字段ID`,`写字板名称`,`写字板`),this.AddIcon(`iconfont icon-xiezi`,`write`)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(a,d,f,p,m){let h=this.RequestVal(`FrmID`),g=this.RequestVal(`GroupField`),_=``,v=new r;if(a===`field`||a==`FrmAttachmentSingle`){if(v.GroupID=g,v.FK_MapData=h,v.MyPK=h+`_`+p,v.KeyOfEn=p,v.Name=f,await v.IsExits()==1)return new i(l.Error,`附件ID[`+v.MyPK+`]已存在`);let e=new n;e.MyPK=v.MyPK,await v.IsExits()==0&&(e.FK_MapData=h,e.NoOfObj=p,e.Name=f,e.GroupID=g,e.IsDtlAth=0,a===`field`?v.UploadType=1:v.UploadType=0,await e.Insert()),a===`field`&&(v.UIContralType=u.AthShow,_=`TS.FrmUI.FrmAttachmentExt`,v.SetPara(`EnName`,_)),a===`FrmAttachmentSingle`&&(v.UIContralType=u.AthShow,v.UploadType=0,_=`TS.FrmUI.FrmAttachmentExt`,v.SetPara(`EnName`,_)),await v.Insert()}if(a===`table`){v.GroupID=g,v.FK_MapData=h,v.MyPK=h+`_`+p,_=`TS.FrmUI.FrmAttachmentExt`;let r=new t;r.Lab=f,r.FrmID=h,r.CtrlID=v.MyPK,r.CtrlType=e.Ath,await r.Insert();let a=new n;if(a.MyPK=v.MyPK,await a.IsExits()==1)return new i(l.Error,`附件ID[`+v.MyPK+`]已存在`);a.FK_MapData=h,a.NoOfObj=p,a.Name=f,a.GroupID=r.OID,a.IsDtlAth=0,await a.Insert()}if(a===`write`&&(v.GroupID=g,v.FK_MapData=h,v.MyPK=h+`_`+p,v.KeyOfEn=p,v.Name=f,v.UIContralType=u.HandWriting,_=`TS.FrmUI.FrmHandWriting`,v.SetPara(`EnName`,_),await v.Insert()),a===`image`){if(v.GroupID=g,v.FK_MapData=h,v.MyPK=h+`_`+p,v.KeyOfEn=p,v.Name=f,v.UIContralType=u.FrmImgAth,_=`TS.FrmUI.FrmImgAth`,v.SetPara(`EnName`,_),await v.IsExits()==1)return new i(l.Error,`附件ID[`+v.MyPK+`]已存在`);let e=new s;e.MyPK=v.MyPK,await v.IsExits()==0&&(e.FK_MapData=h,e.CtrlID=p,e.Name=f,e.GroupID=g,e.IsDtlAth=0,await e.Insert()),await v.Insert()}if(a===`office`&&(v.GroupID=g,v.FK_MapData=h,v.MyPK=h+`_`+p,v.KeyOfEn=p,v.Name=f,v.UIContralType=u.GovDocFile,_=`TS.FrmUI.MapAttrGovDocFile`,v.SetPara(`EnName`,_),await v.Insert()),a===`Dtl`){let e=new c;if(e.No=h+p,await e.IsExits()){o.info(p+`已经存在`);return}e.Name=f,e.FK_MapData=h,e.PTable=e.No;let n=new t;n.Lab=e.Name,n.FrmID=e.FK_MapData,n.CtrlType=`Dtl`,n.CtrlID=e.No,await n.Insert(),e.GroupField=n.OID,await e.Insert(),_=`TS.Frm.MapDtlExt`;let r=`/@/WF/Comm/En.vue?EnName=`+_+`&PKVal=`+e.No;return new i(l.GoToUrl,r)}let y=`/@/WF/Comm/En.vue?EnName=`+_+`&PKVal=`+v.MyPK;return new i(l.GoToUrl,y)}FieldAth=`
#### 附件组件
- **功能说明**: 在表单中创建附件上传组件，支持多种附件类型
- **附件类型**:
  - **字段附件**: 以字段形式显示的附件上传组件，支持多附件上传
  - **表格附件**: 以表格形式显示的附件上传组件，支持多附件管理
  - **图片附件**: 专门用于图片上传的附件组件，支持图片预览
  - **写字板**: 手写签名组件，支持手写输入和保存
- **操作步骤**:
  1. 选择附件类型
  2. 输入字段ID（英文，用于数据库存储）
  3. 输入附件名称（中文，用于界面显示）
  4. 系统自动创建附件组件
- **数据存储**: 
  - 附件默认保存在Web服务器上
  - 可以配置保存到FTP服务器，FTP服务器连接配置在全局配置文件中
  - 如果需要保存到数据库，需要考虑数据库存储与备份，文件将存储在 Sys_FrmAttachmentDB 表中
- **图例**: 
  ![附件组件示例](./resource/WF/Admin/FrmLogic/SFTable/Img/Ath1.png "屏幕截图.png")
- **注意事项**: 
  - 字段ID必须唯一，不能与表单中其他字段重复
  - 附件大小限制由系统配置决定
  - 建议设置合理的附件存储策略
`;NewIntEnum=`
  #### 帮助
  - 填写格式1: 团员,党员,群众
  - 系统解析为: 0是团员，1是党员，2是群众.
  - 填写格式2: @0=团员@1=党员@2=群众
  - 系统解析为: 0是团员，1是党员，2是群众，这样就可以自己定义枚举值.
  #### 数据存储
  - int类型的枚举值是常用的数据类型，ccfrom是格式化的存储到数据表里.
  - 创建一个int类型的字段，用于存储枚举的数据.
    `;Docs1=`
  #### 帮助 
   - 该表单是固定格式的表单,可以展现4列6列展现.
   - 优点:开发效率高,展现简洁,学习成本低,业务人员可以入手.
   - 缺点:展示样式固定.
  `;Docs2=`

  #### 帮助
   - 依托富文本编辑器,实现对表单的编辑.
   - 优点:格式灵活,展现效果随心所欲.
   - 缺点:业务人员入手需要一定的学习成本.
   - 适用于:效果
    
  `};export{d as GPN_Ath};