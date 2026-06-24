if (!("finalizeConstruction" in ViewPU.prototype)) {
    Reflect.set(ViewPU.prototype, "finalizeConstruction", () => { });
}
interface Index_Params {
    serverUrl?: string;
    deviceId?: string;
    statusText?: string;
    autoLoop?: boolean;
    pageMode?: string;
    taskText?: string;
    maxStepsText?: string;
    outputText?: string;
    logs?: string[];
    client?: WsAgentClient;
    executor?: ActionExecutor;
    observer?: ObservationProvider;
}
import { ActionExecutor } from "@bundle:edu.csdi.localagent/entry/ets/common/ActionExecutor";
import type { AgentAction, WsMessage } from '../common/AgentTypes';
import { ObservationProvider } from "@bundle:edu.csdi.localagent/entry/ets/common/ObservationProvider";
import { WsAgentClient } from "@bundle:edu.csdi.localagent/entry/ets/common/WsAgentClient";
import type common from "@ohos:app.ability.common";
class Index extends ViewPU {
    constructor(parent, params, __localStorage, elmtId = -1, paramsLambda = undefined, extraInfo) {
        super(parent, __localStorage, elmtId, extraInfo);
        if (typeof paramsLambda === "function") {
            this.paramsGenerator_ = paramsLambda;
        }
        this.__serverUrl = new ObservedPropertySimplePU('ws://lash-syrup-humming.ngrok-free.dev', this, "serverUrl");
        this.__deviceId = new ObservedPropertySimplePU('openharmony-board-01', this, "deviceId");
        this.__statusText = new ObservedPropertySimplePU('Idle', this, "statusText");
        this.__autoLoop = new ObservedPropertySimplePU(true, this, "autoLoop");
        this.__pageMode = new ObservedPropertySimplePU('agent', this, "pageMode");
        this.__taskText = new ObservedPropertySimplePU('打开设置，查询当前板子的存储空间使用情况，然后告诉我。', this, "taskText");
        this.__maxStepsText = new ObservedPropertySimplePU('20', this, "maxStepsText");
        this.__outputText = new ObservedPropertySimplePU('Connect to the PC controller, then submit a task.', this, "outputText");
        this.__logs = new ObservedPropertyObjectPU(['Local Agent started'], this, "logs");
        this.client = new WsAgentClient((message: WsMessage) => {
            this.handleServerMessage(message);
        }, (message: string) => {
            this.appendLog(message);
        });
        this.executor = undefined;
        this.observer = new ObservationProvider();
        this.setInitiallyProvidedValue(params);
        this.finalizeConstruction();
    }
    setInitiallyProvidedValue(params: Index_Params) {
        if (params.serverUrl !== undefined) {
            this.serverUrl = params.serverUrl;
        }
        if (params.deviceId !== undefined) {
            this.deviceId = params.deviceId;
        }
        if (params.statusText !== undefined) {
            this.statusText = params.statusText;
        }
        if (params.autoLoop !== undefined) {
            this.autoLoop = params.autoLoop;
        }
        if (params.pageMode !== undefined) {
            this.pageMode = params.pageMode;
        }
        if (params.taskText !== undefined) {
            this.taskText = params.taskText;
        }
        if (params.maxStepsText !== undefined) {
            this.maxStepsText = params.maxStepsText;
        }
        if (params.outputText !== undefined) {
            this.outputText = params.outputText;
        }
        if (params.logs !== undefined) {
            this.logs = params.logs;
        }
        if (params.client !== undefined) {
            this.client = params.client;
        }
        if (params.executor !== undefined) {
            this.executor = params.executor;
        }
        if (params.observer !== undefined) {
            this.observer = params.observer;
        }
    }
    updateStateVars(params: Index_Params) {
    }
    purgeVariableDependenciesOnElmtId(rmElmtId) {
        this.__serverUrl.purgeDependencyOnElmtId(rmElmtId);
        this.__deviceId.purgeDependencyOnElmtId(rmElmtId);
        this.__statusText.purgeDependencyOnElmtId(rmElmtId);
        this.__autoLoop.purgeDependencyOnElmtId(rmElmtId);
        this.__pageMode.purgeDependencyOnElmtId(rmElmtId);
        this.__taskText.purgeDependencyOnElmtId(rmElmtId);
        this.__maxStepsText.purgeDependencyOnElmtId(rmElmtId);
        this.__outputText.purgeDependencyOnElmtId(rmElmtId);
        this.__logs.purgeDependencyOnElmtId(rmElmtId);
    }
    aboutToBeDeleted() {
        this.__serverUrl.aboutToBeDeleted();
        this.__deviceId.aboutToBeDeleted();
        this.__statusText.aboutToBeDeleted();
        this.__autoLoop.aboutToBeDeleted();
        this.__pageMode.aboutToBeDeleted();
        this.__taskText.aboutToBeDeleted();
        this.__maxStepsText.aboutToBeDeleted();
        this.__outputText.aboutToBeDeleted();
        this.__logs.aboutToBeDeleted();
        SubscriberManager.Get().delete(this.id__());
        this.aboutToBeDeletedInternal();
    }
    private __serverUrl: ObservedPropertySimplePU<string>;
    get serverUrl() {
        return this.__serverUrl.get();
    }
    set serverUrl(newValue: string) {
        this.__serverUrl.set(newValue);
    }
    private __deviceId: ObservedPropertySimplePU<string>;
    get deviceId() {
        return this.__deviceId.get();
    }
    set deviceId(newValue: string) {
        this.__deviceId.set(newValue);
    }
    private __statusText: ObservedPropertySimplePU<string>;
    get statusText() {
        return this.__statusText.get();
    }
    set statusText(newValue: string) {
        this.__statusText.set(newValue);
    }
    private __autoLoop: ObservedPropertySimplePU<boolean>;
    get autoLoop() {
        return this.__autoLoop.get();
    }
    set autoLoop(newValue: boolean) {
        this.__autoLoop.set(newValue);
    }
    private __pageMode: ObservedPropertySimplePU<string>;
    get pageMode() {
        return this.__pageMode.get();
    }
    set pageMode(newValue: string) {
        this.__pageMode.set(newValue);
    }
    private __taskText: ObservedPropertySimplePU<string>;
    get taskText() {
        return this.__taskText.get();
    }
    set taskText(newValue: string) {
        this.__taskText.set(newValue);
    }
    private __maxStepsText: ObservedPropertySimplePU<string>;
    get maxStepsText() {
        return this.__maxStepsText.get();
    }
    set maxStepsText(newValue: string) {
        this.__maxStepsText.set(newValue);
    }
    private __outputText: ObservedPropertySimplePU<string>;
    get outputText() {
        return this.__outputText.get();
    }
    set outputText(newValue: string) {
        this.__outputText.set(newValue);
    }
    private __logs: ObservedPropertyObjectPU<string[]>;
    get logs() {
        return this.__logs.get();
    }
    set logs(newValue: string[]) {
        this.__logs.set(newValue);
    }
    private client: WsAgentClient;
    private executor?: ActionExecutor;
    private observer: ObservationProvider;
    aboutToAppear(): void {
        this.executor = new ActionExecutor(getContext(this) as common.UIAbilityContext);
        setTimeout(() => {
            if (!this.client.isConnected()) {
                this.connect();
            }
        }, 600);
    }
    initialRender() {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 12 });
            Column.width('100%');
            Column.height('100%');
            Column.padding(16);
            Column.backgroundColor('#FFFFFF');
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create();
            Row.width('100%');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('Local Agent');
            Text.fontSize(26);
            Text.fontWeight(FontWeight.Bold);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Blank.create();
        }, Blank);
        Blank.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithLabel(this.pageMode === 'agent' ? 'Settings' : 'Agent');
            Button.height(34);
            Button.onClick(() => {
                this.pageMode = this.pageMode === 'agent' ? 'settings' : 'agent';
            });
        }, Button);
        Button.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.statusText);
            Text.fontSize(13);
            Text.fontColor(this.statusText === 'Connected' ? '#0A6F3C' : '#8A4B00');
            Text.margin({ left: 8 });
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            If.create();
            if (this.pageMode === 'agent') {
                this.ifElseBranchUpdateFunction(0, () => {
                    this.AgentPage.bind(this)();
                });
            }
            else {
                this.ifElseBranchUpdateFunction(1, () => {
                    this.ConnectionPage.bind(this)();
                });
            }
        }, If);
        If.pop();
        Column.pop();
    }
    private AgentPage(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 12 });
            Column.width('100%');
            Column.layoutWeight(1);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TextArea.create({ text: this.taskText, placeholder: 'Enter a task for the GUI agent' });
            TextArea.height(96);
            TextArea.onChange((value: string) => {
                this.taskText = value;
            });
        }, TextArea);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithLabel('Submit');
            Button.height(42);
            Button.width('100%');
            Button.onClick(() => {
                this.submitTask();
            });
        }, Button);
        Button.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('Agent Output');
            Text.fontSize(15);
            Text.fontWeight(FontWeight.Medium);
            Text.width('100%');
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create(this.outputText);
            Text.fontSize(14);
            Text.fontColor('#1F2937');
            Text.padding(12);
            Text.width('100%');
            Text.constraintSize({ minHeight: 110 });
            Text.backgroundColor('#EEF4FF');
            Text.borderRadius(8);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('Execution Log');
            Text.fontSize(15);
            Text.fontWeight(FontWeight.Medium);
            Text.width('100%');
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            List.create();
            List.layoutWeight(1);
            List.width('100%');
            List.backgroundColor('#F2F4F7');
            List.borderRadius(8);
        }, List);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            ForEach.create();
            const forEachItemGenFunction = (_item, index: number) => {
                const item = _item;
                {
                    const itemCreation = (elmtId, isInitialRender) => {
                        ViewStackProcessor.StartGetAccessRecordingFor(elmtId);
                        itemCreation2(elmtId, isInitialRender);
                        if (!isInitialRender) {
                            ListItem.pop();
                        }
                        ViewStackProcessor.StopGetAccessRecording();
                    };
                    const itemCreation2 = (elmtId, isInitialRender) => {
                        ListItem.create(deepRenderFunction, true);
                    };
                    const deepRenderFunction = (elmtId, isInitialRender) => {
                        itemCreation(elmtId, isInitialRender);
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Text.create(item);
                            Text.fontSize(12);
                            Text.fontColor('#222222');
                            Text.padding(8);
                        }, Text);
                        Text.pop();
                        ListItem.pop();
                    };
                    this.observeComponentCreation2(itemCreation2, ListItem);
                    ListItem.pop();
                }
            };
            this.forEachUpdateFunction(elmtId, this.logs, forEachItemGenFunction, (item: string, index: number) => `${index}-${item}`, true, true);
        }, ForEach);
        ForEach.pop();
        List.pop();
        Column.pop();
    }
    private ConnectionPage(parent = null) {
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Column.create({ space: 12 });
            Column.width('100%');
            Column.layoutWeight(1);
        }, Column);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TextInput.create({ text: this.serverUrl, placeholder: 'ws://PC-IP:8088/ws' });
            TextInput.height(44);
            TextInput.onChange((value: string) => {
                this.serverUrl = value;
            });
        }, TextInput);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TextInput.create({ text: this.deviceId, placeholder: 'Device ID' });
            TextInput.height(44);
            TextInput.onChange((value: string) => {
                this.deviceId = value;
            });
        }, TextInput);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 12 });
            Row.width('100%');
            Row.alignItems(VerticalAlign.Center);
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('Max Steps');
            Text.fontSize(14);
            Text.fontColor('#344054');
            Text.layoutWeight(1);
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            TextInput.create({ text: this.maxStepsText, placeholder: '20' });
            TextInput.width(120);
            TextInput.height(44);
            TextInput.onChange((value: string) => {
                this.maxStepsText = value;
            });
        }, TextInput);
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 8 });
            Row.width('100%');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithLabel('Connect');
            Button.onClick(() => {
                this.connect();
            });
        }, Button);
        Button.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithLabel('Disconnect');
            Button.onClick(() => {
                this.disconnect();
            });
        }, Button);
        Button.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Button.createWithLabel('Observe Once');
            Button.onClick(() => {
                this.observeAndUpload(undefined);
            });
        }, Button);
        Button.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Row.create({ space: 8 });
            Row.width('100%');
        }, Row);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Toggle.create({ type: ToggleType.Checkbox, isOn: this.autoLoop });
            Toggle.onChange((isOn: boolean) => {
                this.autoLoop = isOn;
            });
        }, Toggle);
        Toggle.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('Auto observe/action loop');
            Text.fontSize(13);
            Text.fontColor('#333333');
        }, Text);
        Text.pop();
        Row.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            Text.create('This board agent connects to the PC controller over WebSocket, captures local screenshots, executes actions through system APIs, and reports results.');
            Text.fontSize(13);
            Text.fontColor('#555555');
        }, Text);
        Text.pop();
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            List.create();
            List.layoutWeight(1);
            List.width('100%');
            List.backgroundColor('#F2F4F7');
            List.borderRadius(8);
        }, List);
        this.observeComponentCreation2((elmtId, isInitialRender) => {
            ForEach.create();
            const forEachItemGenFunction = (_item, index: number) => {
                const item = _item;
                {
                    const itemCreation = (elmtId, isInitialRender) => {
                        ViewStackProcessor.StartGetAccessRecordingFor(elmtId);
                        itemCreation2(elmtId, isInitialRender);
                        if (!isInitialRender) {
                            ListItem.pop();
                        }
                        ViewStackProcessor.StopGetAccessRecording();
                    };
                    const itemCreation2 = (elmtId, isInitialRender) => {
                        ListItem.create(deepRenderFunction, true);
                    };
                    const deepRenderFunction = (elmtId, isInitialRender) => {
                        itemCreation(elmtId, isInitialRender);
                        this.observeComponentCreation2((elmtId, isInitialRender) => {
                            Text.create(item);
                            Text.fontSize(12);
                            Text.fontColor('#222222');
                            Text.padding(8);
                        }, Text);
                        Text.pop();
                        ListItem.pop();
                    };
                    this.observeComponentCreation2(itemCreation2, ListItem);
                    ListItem.pop();
                }
            };
            this.forEachUpdateFunction(elmtId, this.logs, forEachItemGenFunction, (item: string, index: number) => `${index}-${item}`, true, true);
        }, ForEach);
        ForEach.pop();
        List.pop();
        Column.pop();
    }
    private async connect(): Promise<void> {
        this.statusText = 'Connecting';
        try {
            await this.client.connect(this.serverUrl, this.deviceId);
            this.statusText = 'Connected';
            this.outputText = 'Connected. Submit a task to start the agent loop.';
            this.appendLog('connected');
        }
        catch (err) {
            this.statusText = 'Error';
            this.outputText = `Connect failed: ${JSON.stringify(err)}`;
            this.appendLog(`connect failed: ${JSON.stringify(err)}`);
        }
    }
    private async disconnect(): Promise<void> {
        await this.client.disconnect();
        this.statusText = 'Idle';
        this.outputText = 'Disconnected.';
    }
    private async submitTask(): Promise<void> {
        const task = this.taskText.trim();
        if (task.length === 0) {
            this.outputText = 'Task is empty.';
            return;
        }
        if (!this.client.isConnected()) {
            this.outputText = 'WebSocket is not connected. Open Settings and connect first.';
            return;
        }
        const maxSteps = Number(this.maxStepsText) > 0 ? Number(this.maxStepsText) : 20;
        try {
            this.outputText = `Submitted: ${task}`;
            await this.client.sendTaskRequest(task, maxSteps);
            this.appendLog(`task submitted: ${task}`);
        }
        catch (err) {
            this.outputText = `Submit failed: ${JSON.stringify(err)}`;
            this.appendLog(`submit failed: ${JSON.stringify(err)}`);
        }
    }
    private handleServerMessage(message: WsMessage): void {
        this.appendLog(`server ${message.type}`);
        if (message.type === 'task_update') {
            this.statusText = message.status === 'running' ? 'Connected' : this.statusText;
            this.outputText = message.message ?? JSON.stringify(message);
            return;
        }
        if (message.type === 'task_done') {
            this.statusText = 'Connected';
            this.outputText = `${message.status ?? 'done'}: ${message.message ?? ''}`;
            return;
        }
        if (message.type === 'observe') {
            if (this.autoLoop) {
                this.observeAndUpload(message.task_id);
            }
            return;
        }
        if (message.type === 'action' && message.action) {
            this.executeAndReport(message.action, message.task_id);
            return;
        }
        if (message.type === 'stop') {
            this.statusText = 'Stopped';
            this.appendLog(`task stopped: ${message.reason ?? ''}`);
        }
    }
    private async observeAndUpload(taskId?: string): Promise<void> {
        try {
            this.statusText = 'Observing';
            const observation = await this.observer.capture(this.deviceId, taskId);
            await this.client.sendObservation(observation);
            this.statusText = 'Connected';
            this.appendLog(`observation uploaded ${observation.width}x${observation.height}`);
        }
        catch (err) {
            this.statusText = 'Error';
            this.outputText = `Observe failed: ${JSON.stringify(err)}`;
            this.appendLog(`observe failed: ${JSON.stringify(err)}`);
            try {
                await this.client.sendLog(`observe failed: ${JSON.stringify(err)}`);
            }
            catch (_) {
            }
        }
    }
    private async executeAndReport(action: AgentAction, taskId?: string): Promise<void> {
        try {
            this.statusText = 'Acting';
            this.outputText = `Executing ${action.action}`;
            this.appendLog(`action ${action.action}: ${JSON.stringify(action)}`);
            if (!this.executor) {
                this.executor = new ActionExecutor(getContext(this) as common.UIAbilityContext);
            }
            const result = await this.executor.execute(action);
            await this.client.sendResult(result, taskId);
            this.statusText = 'Connected';
            this.outputText = `Action result: ${result.status} ${result.message}`;
            this.appendLog(`result ${result.status}: ${result.message}`);
        }
        catch (err) {
            this.statusText = 'Error';
            this.outputText = `Action failed: ${JSON.stringify(err)}`;
            this.appendLog(`action failed: ${JSON.stringify(err)}`);
        }
    }
    private appendLog(message: string): void {
        const time = new Date().toLocaleTimeString();
        this.logs = [`${time} ${message}`, ...this.logs].slice(0, 100);
    }
    rerender() {
        this.updateDirtyElements();
    }
    static getEntryName(): string {
        return "Index";
    }
}
registerNamedRoute(() => new Index(undefined, {}), "", { bundleName: "edu.csdi.localagent", moduleName: "entry", pagePath: "pages/Index", pageFullPath: "entry/src/main/ets/pages/Index", integratedHsp: "false", moduleType: "followWithHap" });
