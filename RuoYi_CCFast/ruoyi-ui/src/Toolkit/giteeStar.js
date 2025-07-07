import axios from 'axios';
import Cookies from "js-cookie";
import {AppConfig} from "@/Toolkit/AppConfig";
import {getJFlowToken} from "@/utils/auth";
import request from "@/utils/request";


const client_id = AppConfig.client_id ;
const client_secret = AppConfig.client_secret ;
const owner_name = 'opencc';
// const repo_names = ['JFlow', 'ccflow',  'CCFast'];
const repo_names = ['JFlow', 'ccflow', 'CCFast', 'Ruoyi-CCFast'];
const  VITE_GLOB_API_URL = AppConfig.AppHost;


//要将#替换为%23
export function getRedirect_uri2() {
  const url = window.location.href;
  if (url.indexOf('localhost') > 0) {
    return 'http://localhost';
  } else {
    return 'http://ry.ccbpm.cn';
  }
}

export function getGiteeUrl() {
  return 'https://gitee.com/oauth/authorize?client_id=' + client_id + '&redirect_uri=' + getRedirect_uri2() + '&response_type=code&scope=user_info';
}


export function getGiteeCode() {
  const regex = /code%3D([^&#]*)/;
  const match = window.location.href.match(regex);
  console.info(match)
  if (match) {
    const code = match[1];
    return code;
  } else {
    return null;
  }
}

export async function getAccess_token(gcode) {
  const formData={
    grant_type:'authorization_code',
    code: gcode,
    client_id: client_id,
      redirect_uri: getRedirect_uri2(),
      client_secret: client_secret
  }
  let token = '';
  await request({
    url: 'WF/API/GetGiteeToken',
    headers: {
      isToken: false
    },
    method: 'post',
    data: formData
  }).then(res => {
    console.info(res)
     token = res.access_token;
     Cookies.set("gitee_access_token", token)
   }).catch(() => {});
  return token;
}
export async function getGitees() {
  const repo_url = 'https://gitee.com/opencc/';
  const toStar = [];
  for (let i = 0; i < repo_names.length; i++) {
    const repo_name = repo_names[i];
    const item = {
      No: i,
      MC: repo_name,
      Url: repo_url + repo_name,
    };
    toStar.push(item);
  }
  return toStar;
}
export async function checkGiteeStarred(token) {
  console.info(token)
  const repo_url = 'https://gitee.com/opencc/';
  const toStar = [];
  for (let i = 0; i < repo_names.length; i++) {
    const repo_name = repo_names[i];
    const formData={
      owner_name:owner_name,
        repo_name: repo_name,
        access_token: token
    }
    console.info(formData)
    await request({
      url: 'WF/API/CheckGiteeStarred',
      headers: {
        isToken: false
      },
      method: 'post',
      data: formData
    }).then(res => {
      console.info(res)
      if (res.indexOf("statusCode:204")>=0) {
      }else{
        const item = {
          No: i,
          MC: repo_name,
          Url: repo_url + repo_name,
        };
        toStar.push(item);
      }
    }).catch(() => {});
  }
  console.info(toStar.length)
  if (toStar.length == 0) {
    Cookies.set("giteeStar", '1')
    localStorage.setItem('giteeStar', '1')
  }
  return toStar;
}

export async function removeGiteeCode() {
  const url = window.location.href;
  // let regex = /code%3D([^&#]*)/;
  // if(url.indexOf("code=")>=0){
  //    regex = /code=([^&#]*)/;
  // }
  // const match = window.location.href.match(regex);
  // if (match) {
  //   const code = match[0];
  //   return url.replace(code, '');
  // } else {
  //  return "";
  // }
  return "http://ry.ccbpm.cn/";
}
