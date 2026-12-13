gdjs.MainMenuCode = {};
gdjs.MainMenuCode.localVariables = [];
gdjs.MainMenuCode.idToCallbackMap = new Map();
gdjs.MainMenuCode.GDMenu_9595BGObjects1= [];
gdjs.MainMenuCode.GDMenu_9595BGObjects2= [];
gdjs.MainMenuCode.GDBtn_9595PlayObjects1= [];
gdjs.MainMenuCode.GDBtn_9595PlayObjects2= [];


gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDBtn_95959595PlayObjects1Objects = Hashtable.newFrom({"Btn_Play": gdjs.MainMenuCode.GDBtn_9595PlayObjects1});
gdjs.MainMenuCode.eventsList0 = function(runtimeScene) {

{

gdjs.copyArray(runtimeScene.getObjects("Btn_Play"), gdjs.MainMenuCode.GDBtn_9595PlayObjects1);

let isConditionTrue_0 = false;
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.cursorOnObject(gdjs.MainMenuCode.mapOfGDgdjs_9546MainMenuCode_9546GDBtn_95959595PlayObjects1Objects, runtimeScene, true, false);
if (isConditionTrue_0) {
isConditionTrue_0 = false;
isConditionTrue_0 = gdjs.evtTools.input.isMouseButtonReleased(runtimeScene, "Left");
}
if (isConditionTrue_0) {
{gdjs.evtTools.runtimeScene.replaceScene(runtimeScene, "level1", false);
}
}

}


{


let isConditionTrue_0 = false;
{
}

}


{


let isConditionTrue_0 = false;
{
}

}


};

gdjs.MainMenuCode.func = function(runtimeScene) {
runtimeScene.getOnceTriggers().startNewFrame();

gdjs.MainMenuCode.GDMenu_9595BGObjects1.length = 0;
gdjs.MainMenuCode.GDMenu_9595BGObjects2.length = 0;
gdjs.MainMenuCode.GDBtn_9595PlayObjects1.length = 0;
gdjs.MainMenuCode.GDBtn_9595PlayObjects2.length = 0;

gdjs.MainMenuCode.eventsList0(runtimeScene);
gdjs.MainMenuCode.GDMenu_9595BGObjects1.length = 0;
gdjs.MainMenuCode.GDMenu_9595BGObjects2.length = 0;
gdjs.MainMenuCode.GDBtn_9595PlayObjects1.length = 0;
gdjs.MainMenuCode.GDBtn_9595PlayObjects2.length = 0;


return;

}

gdjs['MainMenuCode'] = gdjs.MainMenuCode;
