var A=Object.defineProperty;var f=(l,a,o)=>a in l?A(l,a,{enumerable:!0,configurable:!0,writable:!0,value:o}):l[a]=o;var s=(l,a,o)=>(f(l,typeof a!="symbol"?a+"":a,o),o);var d=(l,a,o)=>new Promise((t,c)=>{var r=n=>{try{i(o.next(n))}catch(e){c(e)}},u=n=>{try{i(o.throw(n))}catch(e){c(e)}},i=n=>n.done?t(n.value):Promise.resolve(n.value).then(r,u);i((o=o.apply(l,a)).next())});import m from"./HttpHandler-ynazP8yd.js";import{aX as y,aW as F,aq as p,ar as h}from"./entry/index-BMprQAxk-1716860382361.js";import{MapData as b}from"./MapData-Dz24oSb1.js";import"./vue-BELWaG5H.js";import"./antd-Bp9C0Vyj.js";import"./EnumLab-s73159Ri.js";import"./GloComm-n4PI6Zjh.js";import"./FrmTrack-Bi4qlqtw.js";import"./DBAccess-CX4JAwUY.js";class W extends y{constructor(){super("GPN_AIFrm");s(this,"AlertCar",`
    我要做一个车辆管理表单。
    基础信息包含车辆编号，名称，车牌号、车辆类型(轿车、工程车、清洁车)等基础字段，请提供.
    从表有如下几个，请给出每个从表的字段。
    车辆配件：
    维修记录：
    出车记录：
    `);s(this,"AlertEmp",`
    我要做一个员工管理表单。
    基础信息包含，姓名，地址，电话，民族(汉族,回族,其他)，性别(女,男)，籍贯(山东，河北...), 备注，附件，概要说明。等基础字段，
    请提供其他的字段.
    从表有如下几个，请给出每个从表的字段。
    教育经历：
    工作经历：
    项目经历：
    `);s(this,"AlertQingJia",`
    我要做一个员工请假单，请提供基础字段.
    `);s(this,"WordAlert",`
  #### 帮助
  - 字段附件，附件以字段名的形式在页面中显示; 
  #### 图例
  ![输入图片说明](/resource/WF/Admin/FrmLogic/SFTable/Img/Ath1.png "屏幕截图.png") 
  #### 数据存储
  - 附件的默认保存在web服务器上。
  - 可以保存到ftp服务器上, ftp的服务器的连接配置在全局的配置文件中。
  - 如果需要保存到数据库，就需要考虑数据库的存储与备份的问题，文件将会存储在 Sys_FrmAttachmentDB 表中。
    `);s(this,"DescAIAttrs",`
  #### 帮助
  - 我们把字段交给AI，他能够帮助您分析出来该表单的字段关系，并列表让您确认，辅助您快速准确的完成表单设计。
  - 
  #### 图例
  ![输入图片说明](/resource/WF/Admin/FrmLogic/SFTable/Img/Ath1.png "屏幕截图.png") 
  #### 数据存储
  - 附件的默认保存在web服务器上。
  - 可以保存到ftp服务器上, ftp的服务器的连接配置在全局的配置文件中。
  - 如果需要保存到数据库，就需要考虑数据库的存储与备份的问题，文件将会存储在 Sys_FrmAttachmentDB 表中。
    `);s(this,"HelpFile",`
    #### 帮助
    - 请上传excel，word,表单图片文件，AI将会根据内容，自动生成内容.
  `);s(this,"SelectAttrs",`
  #### 帮助
  - 系统根据提示词，生成如下字段.
  #### 数据存储
  - int类型的枚举值是常用的数据类型，ccfrom是格式化的存储到数据表里.
  - 创建一个int类型的字段，用于存储枚举的数据.
    `);s(this,"MyIcons",`

    Simple Line Icons
    Font Awesome Icons
    Glyphicons
    
  icon-user
  icon-people
  icon-user-female
  icon-user-follow
  icon-user-following
  icon-user-unfollow
  icon-login
  icon-logout
  icon-emotsmile
  icon-phone
  icon-call-end
  icon-call-in
  icon-call-out
  icon-map
  icon-location-pin
  icon-direction
  icon-directions
  icon-compass
  icon-layers
  icon-menu
  icon-list
  icon-options-vertical
  icon-options
  icon-arrow-down
  icon-arrow-left
  icon-arrow-right
  icon-arrow-up
  icon-arrow-up-circle
  icon-arrow-left-circle
  icon-arrow-right-circle
  icon-arrow-down-circle
  icon-check
  icon-clock
  icon-plus
  icon-minus
  icon-close
  icon-event
  icon-exclamation
  icon-organization
  icon-trophy
  icon-screen-smartphone
  icon-screen-desktop
  icon-plane
  icon-notebook
  icon-mustache
  icon-mouse
  icon-magnet
  icon-energy
  icon-disc
  icon-cursor
  icon-cursor-move
  icon-crop
  icon-chemistry
  icon-speedometer
  icon-shield
  icon-screen-tablet
  icon-magic-wand
  icon-hourglass
  icon-graduation
  icon-ghost
  icon-game-controller
  icon-fire
  icon-eyeglass
  icon-envelope-open
  icon-envelope-letter
  icon-bell
  icon-badge
  icon-anchor
  icon-wallet
  icon-vector
  icon-speech
  icon-puzzle
  icon-printer
  icon-present
  icon-playlist
  icon-pin
  icon-picture
  icon-handbag
  icon-globe-alt
  icon-globe
  icon-folder-alt
  icon-folder
  icon-film
  icon-feed
  icon-drop
  icon-drawer
  icon-docs
  icon-doc
  icon-diamond
  icon-cup
  icon-calculator
  icon-bubbles
  icon-briefcase
  icon-book-open
  icon-basket-loaded
  icon-basket
  icon-bag
  icon-action-undo
  icon-action-redo
  icon-wrench
  icon-umbrella
  icon-trash
  icon-tag
  icon-support
  icon-frame
  icon-size-fullscreen
  icon-size-actual
  icon-shuffle
  icon-share-alt
  icon-share
  icon-rocket
  icon-question
  icon-pie-chart
  icon-pencil
  icon-note
  icon-loop
  icon-home
  icon-grid
  icon-graph
  icon-microphone
  icon-music-tone-alt
  icon-music-tone
  icon-earphones-alt
  icon-earphones
  icon-equalizer
  icon-like
  icon-dislike
  icon-control-start
  icon-control-rewind
  icon-control-play
  icon-control-pause
  icon-control-forward
  icon-control-end
  icon-volume-1
  icon-volume-2
  icon-volume-off
  icon-calendar
  icon-bulb
  icon-chart
  icon-ban
  icon-bubble
  icon-camrecorder
  icon-camera
  icon-cloud-download
  icon-cloud-upload
  icon-envelope
  icon-eye
  icon-flag
  icon-heart
  icon-info
  icon-key
  icon-link
  icon-lock
  icon-lock-open
  icon-magnifier
  icon-magnifier-add
  icon-magnifier-remove
  icon-paper-clip
  icon-paper-plane
  icon-power
  icon-refresh
  icon-reload
  icon-settings
  icon-star
  icon-symbol-female
  icon-symbol-male
  icon-target
  icon-credit-card
  icon-paypal
  icon-social-tumblr
  icon-social-twitter
  icon-social-facebook
  icon-social-instagram
  icon-social-linkedin
  icon-social-pinterest
  icon-social-github
  icon-social-google
  icon-social-reddit
  icon-social-skype
  icon-social-dribbble
  icon-social-behance
  icon-social-foursqare
  icon-social-soundcloud
  icon-social-spotify
  icon-social-stumbleupon
  icon-social-youtube
  icon-social-dropbox
  icon-social-vkontakte
  icon-social-steam 
    `);this.PageTitle="AI表单"}Init(){return d(this,null,function*(){const o=new b;o.No=this.RequestVal("FrmID"),yield o.RetrieveFromDBSources();const t=`我要创建一个 ${o.Name} 表单，
     要求如下：
     1. 主键ID, 名称，不需要提供。
     2. 如果提供了日期起，止字段成对出现，需要增加一个两者之差字段.
     3. 如果提供了 status 字段，请在前面增加一个前缀加以区分.
     3. 最大程度的提供字段信息，包括但不限于如下字段：
    `;this.AddGroup("A","AI表单"),this.TextArea("AIFrm","输入提示词",this.WordAlert,"提示词",t,"请点击帮助参考如何输入提示词?"),this.Table("AIFrm.SelectedAttrs","选择字段",this.SelectAttrs,!0,this.GenerAttrs);const c=new F;yield c.Retrieve("FK_MapData",o.No);let r="";for(let n=0;n<c.length;n++){const e=c[n];if(e.UIVisible!=0){if(e.MyDataType==1&&e.LGType!=0){r+="外键字段:"+e.Name+","+e.KeyOfEn+";";continue}if(e.MyDataType==1){r+="文本字段:"+e.Name+","+e.KeyOfEn+";";continue}if(e.MyDataType==6||e.MyDataType==6){r+="日期字段:"+e.Name+","+e.KeyOfEn+";";continue}e.MyDataType==2&&e.LGType==1&&(r+="枚举字段:"+e.Name+","+e.KeyOfEn+";")}}const u=` 
    表单名称为：${o.Name} ;
    有如下字段: ${r}   ;
    请检查表单字段，按照如下要求:
    1. 在数值类型的字段里寻找：一个字段值是通过其他字段值通过表达式计算得来. 比如: 合计=单价*数量
    2. 在日期字段里寻找：日期字段不能输入历史日期. 
    3. 在日期字段里寻找：一个日字段大于等于另外一个日期字段.
    4. 可以在字段上增加的正则表达式. 比如：手机号，邮件，地址.
    5. 根据枚举库：把文本类型配备枚举，采用模糊匹配的模式.
    6. 根据字典库：把文本类型配备外键或者外部数据源，采用模糊匹配的模式.
    7. 在日期类型与数值类型的字段中寻找，数值=日期1-日期2 的规则. 
    8. 根据表单名称：在枚举库与字典库里寻找那些字段没有被补充上给与提示.
    `;this.TextArea("AIAttrs","字段分析",this.DescAIAttrs,"提示词",u,"请点击帮助参考如何输入提示词?"),this.Table("AIAttrs.FX","选择可修复的项目",this.SelectAttrs,!0,this.GenerFX),r="";for(let n=0;n<c.length;n++){const e=c[n];if(e.UIVisible!=0&&!(e.MyDataType==6||e.MyDataType==6)){if(e.MyDataType==1&&e.LGType!=0){r+="外键字段:"+e.Name+","+e.KeyOfEn+";";continue}if(e.MyDataType==1){r+="文本字段:"+e.Name+","+e.KeyOfEn+";";continue}if(e.MyDataType==2&&e.LGType==1){r+="枚举字段:"+e.Name+","+e.KeyOfEn+";";continue}r+="数值字段:"+e.Name+","+e.KeyOfEn+";"}}const i=` 
    我有如下字段:  ${r}
    请根据字段名称，与如下图标名称进行模糊的匹配，把匹配的结果，按照表格提供.
    图标名称如下： ${this.MyIcons};
    `;this.TextArea("Icon","增加图标",this.DescAIAttrs,"提示词",i,"请点击帮助参考如何输入提示词?"),this.Table("Icon.Save","选择可设置的字段图标",this.SelectAttrs,!0,this.GenerIcon),this.AddGroup("B","提示词参考"),this.TextArea("Demo1","车辆表单",this.WordAlert,"提示词",this.AlertCar,"请点击帮助参考如何输入提示词?"),this.Table("Demo1.SelectedAttrs","选择字段",this.SelectAttrs,!0,this.GenerAttrs),this.TextArea("Demo2","员工信息表",this.WordAlert,"提示词",this.AlertEmp,"请点击帮助参考如何输入提示词?"),this.Table("Demo2.SelectedAttrs","选择字段",this.SelectAttrs,!0,this.GenerAttrs),this.TextArea("Demo3","请假单",this.WordAlert,"提示词",this.AlertQingJia,"请点击帮助参考如何输入提示词?"),this.Table("Demo3.SelectedAttrs","选择字段",this.SelectAttrs,!0,this.GenerAttrs)})}GenerAttrs(){return d(this,null,function*(){const o=new m("BP.WF.HttpHandler.WF_Admin_AI");o.AddPara("FrmID",this.RequestVal("FrmID"));let t=this.RequestVal("tb1","AIFrm");(t==null||t==null||t=="")&&(t=this.RequestVal("tb1","Demo1")),(t==null||t==null||t=="")&&(t=this.RequestVal("tb1","Demo2")),(t==null||t==null||t=="")&&(t=this.RequestVal("tb1","Demo3")),o.AddPara("Words",t);const c=yield o.DoMethodReturnJson("AiFrm_GenerAttrs");return JSON.stringify(c)})}GenerFX(){return d(this,null,function*(){const o=new m("BP.WF.HttpHandler.WF_Admin_AI");o.AddPara("FrmID",this.RequestVal("FrmID")),o.AddPara("Words",this.RequestVal("tb1"));const t=yield o.DoMethodReturnJson("CheckFrm_GenerFX");return JSON.stringify(t)})}GenerIcon(){return d(this,null,function*(){const o=new m("BP.WF.HttpHandler.WF_Admin_AI");o.AddPara("FrmID",this.RequestVal("FrmID")),o.AddPara("Words",this.RequestVal("tb1","Icon"));const t=yield o.DoMethodReturnJson("AiFrm_IconGener");return JSON.stringify(t)})}GenerSorts(){return d(this,null,function*(){return Promise.resolve([])})}Save_TextBox_X(o,t,c,r,u){return d(this,null,function*(){if(o.includes("SelectedAttrs")){let i=this.RequestVal("tb1","AIFrm");(i==null||i==null||i=="")&&(i=this.RequestVal("tb1","Demo1")),(i==null||i==null||i=="")&&(i=this.RequestVal("tb1","Demo2")),(i==null||i==null||i=="")&&(i=this.RequestVal("tb1","Demo3"));const n=new m("BP.WF.HttpHandler.WF_Admin_AI");n.AddPara("FrmID",this.RequestVal("FrmID")),n.AddPara("SelectedAttrs",c),n.AddPara("Words",i);const e=yield n.DoMethodReturnString("AiFrm_SaveAttrs");return new p(h.CloseAndReload,e)}if(o.includes("AIAttrs.FX")){const i=new m("BP.WF.HttpHandler.WF_Admin_AI");i.AddPara("FrmID",this.RequestVal("FrmID")),i.AddPara("Vals",c);const n=yield i.DoMethodReturnString("AiFrm_GenerSave");return new p(h.CloseAndReload,n)}if(o.includes("Icon.Save")){const i=new m("BP.WF.HttpHandler.WF_Admin_AI");i.AddPara("FrmID",this.RequestVal("FrmID")),i.AddPara("Vals",c);const n=yield i.DoMethodReturnString("AiFrm_IconSave");return new p(h.CloseAndReload,n)}if(o=="File"){alert("开发中.");const i=new m("BP.WF.HttpHandler.Admin_AI");i.AddFile(this.UploadFile),i.AddPara("FlowNo",this.RequestVal("FrmID"));let n=yield i.DoMethodReturnString("AiFrm_File");return typeof n=="string"&&n.includes("@")&&(n=n.split("@").join(`
`)),new p(h.Message,n)}})}}export{W as GPN_AIFrm};
