import{Sj as e,aM as t,xj as n}from"./mobile-app-B7PGQM-Z.js";var r=class extends e{constructor(){super(`GPN_NetDiskNewDtl`),this.PageTitle=`新建文件`,this.ForEntityClassID=`TS.CCOA.NetDisk.FileDtl`}async Init(){this.AddGroup(`A`,`选择方式`),this.FileUpload(`FileUpload`,`按单个文件上传`,this.FileUpload_Help,`请选择要上传的文件`),this.FolderUpload(`FolderUpload`,`按文件夹上传`,this.FolderUpload_Help,`请选择要上传的文件夹`)}async GenerSorts(){return Promise.resolve([])}async Save_TextBox_X(e,r,i,a,o){return new n(t.DoNothing)}FileUpload_Help=`
#### 按单个文件上传
- **功能说明**: 上传单个文件到网盘
- **操作步骤**:
  1. 点击上传按钮
  2. 选择要上传的文件
  3. 等待上传完成
- **支持格式**: 支持所有文件格式
- **注意事项**: 
  - 文件大小受系统限制
  - 上传的文件会保存到当前目录
  - 如果文件名已存在，系统会提示是否覆盖
`;FolderUpload_Help=`
#### 按文件夹上传
- **功能说明**: 批量上传文件夹中的所有文件到网盘
- **操作步骤**:
  1. 点击上传按钮
  2. 选择要上传的文件夹
  3. 系统会自动上传文件夹中的所有文件
  4. 等待上传完成
- **支持格式**: 支持所有文件格式
- **注意事项**: 
  - 文件夹结构会保持原样
  - 文件大小受系统限制
  - 如果文件名已存在，系统会提示是否覆盖
  - 建议文件夹内文件数量不要过多，以免上传时间过长
`};export{r as GPN_NetDiskNewDtl};