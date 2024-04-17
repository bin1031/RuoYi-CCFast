<template>
  <i-frame :src="url" />
</template>
<script>
import iFrame from "@/components/iFrame/index";
import Cookies from "js-cookie";
import {JFlowTokenKey,TokenKey} from "@/utils/auth";
//流程列表
export default {
  name: "WFFlowList",
  components: { iFrame },
  data() {
    return {
      // url: `${process.env.VUE_APP_JFLOW_CORE_ADDR}/#/WF/TreeEns?EnName=TreeEns_FlowSort2Flow`
      url: `${process.env.VUE_APP_JFLOW_CORE_ADDR}/#/FEForward?action=FlowTree&token=${Cookies.get(JFlowTokenKey)}&s_token=${Cookies.get(TokenKey)}`
    };
  },
};
</script>
