<template>
  <i-frame :src="url" />
</template>
<script>
import iFrame from "@/components/iFrame/index";
export default {
  name: "WFFlowList",
  components: { iFrame },
  data() {
    return {
      url: `${process.env.VUE_APP_JFLOW_CORE_ADDR}/#/WF/TreeEns?EnName=TreeEns_FlowSort2Flow`
    };
  },
};
</script>
