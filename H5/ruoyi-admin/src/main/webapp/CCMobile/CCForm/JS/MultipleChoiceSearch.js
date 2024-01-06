var mapExt = null;
var objID = null;
var global = window;
function initMultipleChoiceSearch(obj,mapAttr, oid, objID1, type) {

    global.selectedRows = [];

    objID = objID1;
    mapExt = obj;
    var list = document.getElementById('Blist');
    window.indexedList = new mui.IndexedList(list);

    //设置变量.
    global.FK_MapData = mapExt.FK_MapData;
    global.AttrOfOper = mapExt.AttrOfOper;
    global.selectType = mapExt.GetPara("SelectType");
    global.oid = oid;
    //设置标题.
    $("#TBFCTitle").text(mapAttr.Name);
    //设置查询提示
    $("#TB_TBFC_Key").val('');
    var span = $("#TB_TBFC_Key").siblings().eq(1).children().eq(1);
    span.html("输入"+mapAttr.Name+"的值");

    //点击关键字查询的操作
    $("#TB_TBFC_Key").off("keyup").on("keyup", function () {
        loadMultipleChoiceData();
    });
    // 初始化加载
    var frmEleDBs = new Entities("BP.Sys.FrmEleDBs");
    frmEleDBs.Retrieve("FK_MapData", FK_MapData, "EleID", AttrOfOper, "RefPKVal", oid);
    $.each(frmEleDBs, function (i, o) {
        global.selectedRows.push({
            "No": o.Tag1,
            "Name": o.Tag2,
        });
    });


    var columns = [];

    if(global.selectType=='1'){
        columns.push({field: 'chk', checkbox: true});
    }
    columns.push({
        field: 'No',
        title: '编号'
    });
    columns.push({
        field: 'Name',
        title: '名称'
    });


    //设置bootstrapTable 表格选项
    var options = {
        striped: true,
        singleSelect:global.selectType=='1'?false:true,
        clickToSelect:global.selectType=='1'?true:false,
        cache: false,
        showHeader:true,
        sortOrder: "asc",
        strictSearch: true,
        minimumCountColumns: 2,
        clickToSelect: true,
        sortable: false,
        cardView: false,
        detailView: false,
        uniqueId: "No",
        columns: columns
    };

    //选中行的操作
    options.onClickRow = function (row, element) {
        $(".success").removeClass('success');
        $(element).addClass('success');
        $("#" + objID).val(row.No);
        document.getElementById(objID).value = row.No;
        $("#" + objID.replace('TB_','Span_')).html(row.Name);
        var ens = new Entities("BP.Sys.FrmEleDBs");
        ens.Delete("FK_MapData", mapExt.FK_MapData, "EleID", global.AttrOfOper, "RefPKVal", global.oid);
        SaveFrmEleDB(global.FK_MapData, global.AttrOfOper, global.oid, row.No, row.Name, "");
        changeDoneState(1, "TBFCDone");

        // 填充.
        FullIt(row.No, mapExt.MyPK, objID,type);
    }
    $('#TBFCtreeGrid').bootstrapTable(options);
    $('#TBFCtreeGrid').bootstrapTable('refreshOptions',options);
    //加载表格数据
    loadMultipleChoiceData();

};

//搜索框的设置
function loadMultipleChoiceData() {
    //查询
    var keyVal =  $("#TB_TBFC_Key").val();
    keyVal = keyVal.replace(/'/g,"");
    var dataObj = GenerDB(mapExt.Doc, keyVal, mapExt.DBType, mapExt.FK_DBSrc);
    $('#TBFCtreeGrid').bootstrapTable("load",dataObj);
}

