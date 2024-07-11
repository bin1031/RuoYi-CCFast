<template>
  <i-frame :src="url" />
</template>
<script>
import iFrame from "@/components/iFrame/index";
import Cookies from "js-cookie";
import {JFlowTokenKey,TokenKey} from "@/utils/auth";

//主页图表
export default {
  name: "DataV",
  components: { iFrame },
  data() {
    return {
      // url: `${process.env.VUE_APP_JFLOW_CORE_ADDR}/#/WF/GenerList?EnName=GL_CC`
      url: `${process.env.VUE_APP_JFLOW_CORE_ADDR}/#/FEForward?action=DataV&token=${Cookies.get(JFlowTokenKey)}&s_token=${Cookies.get(TokenKey)}`
    };
  },
};
</script>
