<template>
</template>
<script>
import Cookies from "js-cookie";
import {JFlowTokenKey,TokenKey} from "@/utils/auth";
import {getRequestParams} from "@/utils/index";
export default {
  name: "flow",
  created() {
    const id=getRequestParams('id');
    const url=`${process.env.VUE_APP_JFLOW_CORE_ADDR}/#/WF/MyFlow?FlowNo=${id}&token=${Cookies.get(JFlowTokenKey)}&s_token=${Cookies.get(TokenKey)}`;
    window.open(url,'_blank');
  },
};
</script>
