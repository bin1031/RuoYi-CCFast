<template>
  <div class="login">

    <el-form ref="loginForm" :model="loginForm" :rules="loginRules" class="login-form">
      <el-row :gutter="20">
          <el-col :span="12">
            <div class="left-col">
                <span style="line-height: 27px;">测试账号: <br>admin（管理员）<br>guobaogeng（财务人员）<br>
                  liping（人力资源部经理）<br>zhoutianjiao（开发部技术人员）<br>密码均为：admin123</span>
                  <br>
                  <br>
                <span>技术支持：18660153393（tel，wx）</span>
                <br>
                <br>
                <span style="font-size: 16px;font-weight: 600;color: #e0f2fe;">选对开发平台，大于10倍努力！</span>
              </div>
          </el-col>
          <el-col :span="12" style="padding: 25px 25px 5px 25px;">
              <h3 class="title">RuoYi-ccfast 若依驰骋BPM低代码</h3>
              <el-form-item prop="username">
                <el-input
                  v-model="loginForm.username"
                  type="text"
                  auto-complete="off"
                  placeholder="账号"
                >
                  <svg-icon slot="prefix" icon-class="user" class="el-input__icon input-icon" />
                </el-input>
              </el-form-item>
              <el-form-item prop="password">
                <el-input
                  v-model="loginForm.password"
                  type="password"
                  auto-complete="off"
                  placeholder="密码"
                  @keyup.enter.native="handleLogin"
                >
                  <svg-icon slot="prefix" icon-class="password" class="el-input__icon input-icon" />
                </el-input>
              </el-form-item>
              <el-form-item prop="code" v-if="captchaEnabled">
                <el-input
                  v-model="loginForm.code"
                  auto-complete="off"
                  placeholder="验证码"
                  style="width: 63%"
                  @keyup.enter.native="handleLogin"
                >
                  <svg-icon slot="prefix" icon-class="validCode" class="el-input__icon input-icon" />
                </el-input>
                <div class="login-code">
                  <img :src="codeUrl" @click="getCode" class="login-code-img"/>
                </div>
              </el-form-item>
              <el-checkbox v-model="loginForm.rememberMe" style="margin:0px 0px 25px 0px;">记住密码</el-checkbox>
              <el-form-item style="width:100%;">
                <el-button
                  :loading="loading"
                  size="medium"
                  type="primary"
                  style="width:100%;"
                  @click.native.prevent="handleLogin"
                >
                  <span v-if="!loading">登 录</span>
                  <span v-else>登 录 中...</span>
                </el-button>
                <div style="float: right;" v-if="register">
                  <router-link class="link-type" :to="'/register'">立即注册</router-link>
                </div>
              </el-form-item>
          </el-col>
      </el-row>
    </el-form>
    <!--  底部  -->
    <div class="el-login-footer">
    </div>

    <!-- 驰骋新建菜单对话框 -->
    <el-dialog title="感谢您体验驰骋低代码BPM，请您为我们Gitee开源项目点个star，谢谢!" :direction="direction" :visible.sync="starVisible" size="40%" >
      <template v-if="starVisible">
        <el-table
          v-loading="loading"
          :data="dataSource"
          style="width: 100%;"
        >
          <el-table-column label="项目名称" align="center" prop="MC"  />
          <el-table-column label="Gitee项目地址" align="center" prop="Url" >
            <template slot-scope="scope">
              <span><a :href="scope.row.Url" target="_blank">下载项目、点击STAR</a> </span>
            </template>
          </el-table-column>
        </el-table>
        <div style="padding-left: 20px">
          <div>
            1.点star后，请点击重新检测</br>
            <font color="red">2.商务演示，请直接联系我们:18660153393(同wx)</font>
          </div>
          <Button style="margin-top: 10px" type="primary" @click="reCheck">重新检测</Button>
        </div>
      </template>
    </el-dialog>
  </div>

</template>

<script>
import { getCodeImg } from "@/api/login";
import Cookies from "js-cookie";
import { encrypt, decrypt } from '@/utils/jsencrypt'
import {
  checkGiteeStarred,
  getAccess_token,
  getGiteeCode,
  getGitees,
  getGiteeUrl,
  removeGiteeCode
} from "@/Toolkit/giteeStar";
import {AppConfig} from "@/Toolkit/AppConfig";

export default {
  name: "Login",
  data() {
    return {
      title: process.env.VUE_APP_TITLE,
      codeUrl: "",
      starVisible :false, //点star弹出框
      direction: 'ttb',
      // dataSource : [{'MC':'JFLOW','Url':'http://www.baidu.com'},{'MC':'CCFLOW','Url':'http://www.baidu.com'},{'MC':'JFLOW','Url':'http://www.baidu.com'},{'MC':'CCFLOW','Url':'http://www.baidu.com'}],
      dataSource : [],
      loginForm: {
        username: "admin",
        password: "admin123",
        rememberMe: false,
        code: "",
        uuid: "",
      },
      loginRules: {
        username: [
          { required: true, trigger: "blur", message: "请输入您的账号" }
        ],
        password: [
          { required: true, trigger: "blur", message: "请输入您的密码" }
        ],
        code: [{ required: true, trigger: "change", message: "请输入验证码" }]
      },
      loading: false,
      // 验证码开关
      captchaEnabled: false,
      // 注册开关
      register: false,
      redirect: undefined,
      currentDate: new Date().getDate(), // 获取当前日期
    };
  },
  watch: {
    $route: {
      handler: function(route) {
        this.redirect = route.query && route.query.redirect;
      },
      immediate: true
    }
  },
  mounted() {
    // const istart=AppConfig.client_start;
    // console.info(istart)
    // if (istart == '1' &&  window.location.href.indexOf("vip")==-1 ) {
    //   this.watchStart();
    //
    // }
  },
  created() {
    this.getCode();
    this.getCookie();
    this.nologin();
  },

  methods: {
    getCode() {
      getCodeImg().then(res => {
        this.captchaEnabled = res.captchaEnabled === undefined ? true : res.captchaEnabled;
        if (this.captchaEnabled) {
          this.codeUrl = "data:image/gif;base64," + res.img;
          this.loginForm.uuid = res.uuid;
        }
      });
    },
    getCookie() {
      const username = Cookies.get("username");
      const password = Cookies.get("password");
      const rememberMe = Cookies.get('rememberMe')
      this.loginForm = {
        username: username === undefined ? this.loginForm.username : username,
        password: password === undefined ? this.loginForm.password : decrypt(password),
        rememberMe: rememberMe === undefined ? false : Boolean(rememberMe)
      };
    },
    async handleLogin() {
      const isstart=AppConfig.client_start;
      if (isstart != '1' || window.location.href.indexOf("vip")>0 ) {
        this.tologin();
        return;
      }
      debugger
      // const giteeStar = Cookies.get("giteeStar");
      const giteeStar =localStorage.getItem('giteeStar')
      console.log(giteeStar)
      // 判断star，先检测cookie
      if (giteeStar == '1' ) {
        this.tologin();
      } else {
        this.newStart();
      }
    },
    reCheck() {
      localStorage.setItem('giteeStar', '1');
      this.handleLogin();
    },
    async newStart() {
        let toStar =  ['JFlow', 'ccflow', 'CCFast', 'Ruoyi-CCFast'];;
        this.dataSource = await getGitees();
        this.starVisible = true;
    },
    tologin(){
      this.$refs.loginForm.validate(valid => {
        if (valid) {
          this.loading = true;
          if (this.loginForm.rememberMe) {
            Cookies.set("username", this.loginForm.username, { expires: 30 });
            Cookies.set("password", encrypt(this.loginForm.password), { expires: 30 });
            Cookies.set('rememberMe', this.loginForm.rememberMe, { expires: 30 });
          } else {
            Cookies.remove("username");
            Cookies.remove("password");
            Cookies.remove('rememberMe');
          }
          this.$store.dispatch("Login", this.loginForm).then(() => {
            this.$router.push({ path: this.redirect || "/" }).catch(()=>{});
          }).catch(() => {
            this.loading = false;
            if (this.captchaEnabled) {
              this.getCode();
            }
          });
        }
      });
    },
    nologin(){
      this.$store.dispatch("noLogin").then(() => {
      }).catch(() => {

      });
    }
    // isOdd() {// 判断当前日期是否为奇数
    //   // console.log("ddddddddddddddddddddd:"+this.currentDate % 2 !== 0)
    //   return this.currentDate % 2 !== 0;
    // },
    // tostart(){
    //   const istat=AppConfig.client_start;
    //   if (istat != '1') {
    //     return;
    //   }
    //   debugger
    //   // const giteeStar = Cookies.get("giteeStar");
    //   const giteeStar =localStorage.getItem('giteeStar')
    //   console.log(giteeStar)
    //   // 判断star，先检测cookie
    //   if (giteeStar == '1' ) {
    //    return;
    //   }
    //   //触发gitee
    //   //1. 判断是否是演示环境.
    //   const url = window.location.href.toLowerCase();
    //   const h = this.$createElement;
    //   this.$msgbox({
    //     title: '',
    //     message: h('p', null, [
    //       h('h2', null,[h('b', null,'感谢您体验驰骋低代码BPM:')] ),
    //       h('h4', { style: 'color: teal' }, '1. 请为我们Gitee开源项目点star，需要授权Gitee.'),
    //       h('h4', { style: 'color: teal' }, '2. 不想点star请联系我们开绿色通道加微信:18660153393.'),
    //       h('h4', { style: 'color: teal' }, '3. ccfast不想这样做，都在卷，没办法，感谢理解.'),
    //       h('h4', { style: 'color: teal' }, '4. 对产品不喜欢，退出后可以取消star.')
    //     ]),
    //     showCancelButton: true,
    //     confirmButtonText: '确定',
    //     cancelButtonText: '取消',
    //   }).then(action => {
    //     const url = getGiteeUrl();
    //     console.log(url)
    //     window.location.href = url;
    //   });
    // },
    // async watchStart() {
    //   const url = window.location.href;
    //   // const giteeStar = Cookies.get("giteeStar");
    //   const giteeStar =localStorage.getItem('giteeStar');
    //   debugger
    //   //应对gitee回调
    //   const gcode =getGiteeCode();
    //   console.log(gcode)
    //   if (giteeStar!= '1') {
    //     let toStar = [];
    //     const access_token = Cookies.get("gitee_access_token");
    //     if (access_token!=null && access_token!= '' && access_token!= 'undefined') {
    //       toStar =await  checkGiteeStarred(access_token);
    //     } else {
    //       if (gcode!=null && gcode!= '') {
    //         const access_token = await getAccess_token(gcode);
    //         console.log(access_token)
    //         toStar =await  checkGiteeStarred(access_token);
    //       }
    //     }
    //     if (toStar.length > 0) {
    //       this.dataSource = toStar;
    //       this.starVisible = true;
    //     } else {
    //       if (gcode != null && gcode != '') {
    //         //去除code，重新加载页面
    //         // const url =  removeGiteeCode();
    //         // console.log(url)
    //         if (url.indexOf("localhost") != -1) {
    //           window.location.href = "http://localhost/?start=1";
    //         } else {
    //           window.location.href = "http://ry.ccbpm.cn/?start=1";
    //         }
    //       }
    //       this.tostart();
    //     }
    //   } else {
    //     if (gcode!=null && gcode!= '') {
    //       //去除code，重新加载页面
    //       // const url =await removeGiteeCode();
    //       // console.log(url)
    //       if (url.indexOf("localhost") != -1) {
    //         window.location.href = "http://localhost/?start=1";
    //       } else {
    //         window.location.href = "http://ry.ccbpm.cn/?start=1";
    //       }
    //     }else{
    //       if(url.indexOf("start=1")!=-1 || url.indexOf("start%3D1")!=-1){
    //         this.tologin();
    //       }
    //     }
    //   }
    // },
  }
};
</script>

<style rel="stylesheet/scss" lang="scss">
.left-col{
  background-color: #1890ff;
  height: 303px;
  background-image: url("../assets/images/left_bac.png");
  color: #fff;
  font-size: 14px;
  padding: 30px 10px 0px 80px;
  background-size: cover;
}

.login {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100%;
  background-image: url("../assets/images/login-background.jpg");
  background-size: cover;
}
.title {
  margin: 0px auto 30px auto;
  text-align: center;
  color: #707070;
}

.login-form {
  border-radius: 6px;
  background: #ffffff;
  width: 800px;
  .el-input {
    height: 38px;
    input {
      height: 38px;
    }
  }
  .input-icon {
    height: 39px;
    width: 14px;
    margin-left: 2px;
  }
}
.login-tip {
  font-size: 13px;
  text-align: center;
  color: #bfbfbf;
}
.login-code {
  width: 33%;
  height: 38px;
  float: right;
  img {
    cursor: pointer;
    vertical-align: middle;
  }
}
.el-login-footer {
  height: 40px;
  line-height: 40px;
  position: fixed;
  bottom: 0;
  width: 100%;
  text-align: center;
  color: #fff;
  font-family: Arial;
  font-size: 12px;
  letter-spacing: 1px;
}
.login-code-img {
  height: 38px;
}
</style>
