<template>
  <i-frame :src="url"/>
</template>
<script>
import iFrame from "@/components/iFrame/index";
import Cookies from "js-cookie";
import {JFlowTokenKey,TokenKey} from "@/utils/auth";

//参与并运行中的流程
export default {
  name: "WFStart",
  components: {iFrame},
  data() {
    return {
      // url: `${process.env.VUE_APP_JFLOW_CORE_ADDR}/#/WF/GenerList?EnName=GL_Runing`
      url: `${process.env.VUE_APP_JFLOW_CORE_ADDR}/#/FEForward?action=GL_Running&token=${Cookies.get(JFlowTokenKey)}&s_token=${Cookies.get(TokenKey)}`
    };
  },
};
</script>
