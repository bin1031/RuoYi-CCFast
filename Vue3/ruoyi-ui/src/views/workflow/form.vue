<template>
  <i-frame :src="url" />
</template>
<script>
import iFrame from "@/components/iFrame/index";
import Cookies from "js-cookie";
import {JFlowTokenKey,TokenKey} from "@/utils/auth";
import {getRequestParams} from "@/utils/index";

//表单实体
export default {
  name: "form",
  components: { iFrame },
  data() {
    return {
      url :`${process.env.VUE_APP_JFLOW_CORE_ADDR}/#/FEForward?action=MyForm&FrmID=${getRequestParams('id')}&token=${Cookies.get(JFlowTokenKey)}&s_token=${Cookies.get(TokenKey)}`
    };
  },
};
</script>
