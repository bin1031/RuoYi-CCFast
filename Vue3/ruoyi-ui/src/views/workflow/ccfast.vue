<template>
  <i-frame :src="url" />
</template>
<script>
import iFrame from "@/components/iFrame/index";
import Cookies from "js-cookie";
import {JFlowTokenKey,TokenKey} from "@/utils/auth";
import {getRequestParams} from "@/utils/index";

//低代码
export default {
  name: "ccfast",
  components: { iFrame },
  data() {
    return {
      url :`${process.env.VUE_APP_JFLOW_CORE_ADDR}/#/FEForward?action=CCFast&token=${Cookies.get(JFlowTokenKey)}&s_token=${Cookies.get(TokenKey)}`
    };
  },
};
</script>
