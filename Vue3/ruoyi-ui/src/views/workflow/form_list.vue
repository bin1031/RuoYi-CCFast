<template>
  <i-frame :src="url" />
</template>
<script>
import iFrame from "@/components/iFrame/index";
export default {
  name: "WFFromList",
  components: { iFrame },
  data() {
    return {
      url: `${process.env.VUE_APP_JFLOW_CORE_ADDR}/#/WF/TreeEns?EnName=TreeEns_FrmSort2Frm`
    };
  },
};
</script>
