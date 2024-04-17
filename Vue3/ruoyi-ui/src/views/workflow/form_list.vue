<template>
  <i-frame :src="url" />
</template>
<script>
import iFrame from "@/components/iFrame/index";
import Cookies from "js-cookie";
import {JFlowTokenKey,TokenKey} from "@/utils/auth";
//表单列表
export default {
  name: "WFFromList",
  components: { iFrame },
  data() {
    return {
      // url: `${process.env.VUE_APP_JFLOW_CORE_ADDR}/#/WF/TreeEns?EnName=TreeEns_FrmSort2Frm`
      url: `${process.env.VUE_APP_JFLOW_CORE_ADDR}/#/FEForward?action=FrmTree&token=${Cookies.get(JFlowTokenKey)}&s_token=${Cookies.get(TokenKey)}`
    };
  },
};
</script>
