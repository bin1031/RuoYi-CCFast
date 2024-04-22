<template>
  <i-frame :src="url" />
</template>
<script>
import iFrame from "@/components/iFrame/index";
import Cookies from "js-cookie";
import {JFlowTokenKey,TokenKey} from "@/utils/auth";

//草稿列表
export default {
  name: "caogao",
  components: { iFrame },
  data() {
    return {
      url: `${process.env.VUE_APP_JFLOW_CORE_ADDR}/#/FEForward?action=GL_Draft&token=${Cookies.get(JFlowTokenKey)}&s_token=${Cookies.get(TokenKey)}`
    };
  },
};
</script>
