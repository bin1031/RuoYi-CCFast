<template>
  <i-frame :src="url" />
</template>
<script>
import iFrame from "@/components/iFrame/index";
import Cookies from "js-cookie";
import {JFlowTokenKey,TokenKey} from "@/utils/auth";
//流程待办页面
export default {
  name: "WFTodo",
  components: { iFrame },
  data() {
    return {
      url: `${process.env.VUE_APP_JFLOW_CORE_ADDR}/#/FEForward?action=GL_TodoList&token=${Cookies.get(JFlowTokenKey)}&s_token=${Cookies.get(TokenKey)}`
    };
  },
};
</script>
