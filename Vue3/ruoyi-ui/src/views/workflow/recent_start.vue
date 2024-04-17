<template>
  <i-frame :src="url" />
</template>
<script>
import iFrame from "@/components/iFrame/index";
import Cookies from "js-cookie";
import {JFlowTokenKey,TokenKey} from "@/utils/auth";
//近期发起的流程
export default {
  name: "WFRencentStart",
  components: { iFrame },
  data() {
    return {
      // url: `${process.env.VUE_APP_JFLOW_CORE_ADDR}/#/WF/GenerList?EnName=GL_RecentStart`
      url: `${process.env.VUE_APP_JFLOW_CORE_ADDR}/#/FEForward?action=GL_RecentStart&token=${Cookies.get(JFlowTokenKey)}&s_token=${Cookies.get(TokenKey)}`
    };
  },
};
</script>
