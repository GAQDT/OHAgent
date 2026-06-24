import { ActionExecutor } from '../common/ActionExecutor';
import { AgentAction, WsMessage } from '../common/AgentTypes';
import { ObservationProvider } from '../common/ObservationProvider';
import { WsAgentClient } from '../common/WsAgentClient';
import common from '@ohos.app.ability.common';

@Entry
@Component
struct Index {
  @State serverUrl: string = 'ws://lash-syrup-humming.ngrok-free.dev';
  @State deviceId: string = 'openharmony-board-01';
  @State statusText: string = 'Idle';
  @State autoLoop: boolean = true;
  @State pageMode: string = 'agent';
  @State taskText: string = '打开设置，查询当前板子的存储空间使用情况，然后告诉我。';
  @State maxStepsText: string = '20';
  @State outputText: string = 'Connect to the PC controller, then submit a task.';
  @State logs: string[] = ['Local Agent started'];

  private client: WsAgentClient = new WsAgentClient(
    (message: WsMessage) => {
      this.handleServerMessage(message);
    },
    (message: string) => {
      this.appendLog(message);
    }
  );
  private executor?: ActionExecutor;
  private observer: ObservationProvider = new ObservationProvider();

  aboutToAppear(): void {
    this.executor = new ActionExecutor(getContext(this) as common.UIAbilityContext);
    setTimeout(() => {
      if (!this.client.isConnected()) {
        this.connect();
      }
    }, 600);
  }

  build() {
    Column({ space: 12 }) {
      Row() {
        Text('Local Agent')
          .fontSize(26)
          .fontWeight(FontWeight.Bold)
        Blank()
        Button(this.pageMode === 'agent' ? 'Settings' : 'Agent')
          .height(34)
          .onClick(() => {
            this.pageMode = this.pageMode === 'agent' ? 'settings' : 'agent';
          })
        Text(this.statusText)
          .fontSize(13)
          .fontColor(this.statusText === 'Connected' ? '#0A6F3C' : '#8A4B00')
          .margin({ left: 8 })
      }
      .width('100%')

      if (this.pageMode === 'agent') {
        this.AgentPage()
      } else {
        this.ConnectionPage()
      }
    }
    .width('100%')
    .height('100%')
    .padding(16)
    .backgroundColor('#FFFFFF')
  }

  @Builder
  private AgentPage() {
    Column({ space: 12 }) {
      TextArea({ text: this.taskText, placeholder: 'Enter a task for the GUI agent' })
        .height(96)
        .onChange((value: string) => {
          this.taskText = value;
        })

      Button('Submit')
        .height(42)
        .width('100%')
        .onClick(() => {
          this.submitTask();
        })

      Text('Agent Output')
        .fontSize(15)
        .fontWeight(FontWeight.Medium)
        .width('100%')

      Text(this.outputText)
        .fontSize(14)
        .fontColor('#1F2937')
        .padding(12)
        .width('100%')
        .constraintSize({ minHeight: 110 })
        .backgroundColor('#EEF4FF')
        .borderRadius(8)

      Text('Execution Log')
        .fontSize(15)
        .fontWeight(FontWeight.Medium)
        .width('100%')

      List() {
        ForEach(this.logs, (item: string, index: number) => {
          ListItem() {
            Text(item)
              .fontSize(12)
              .fontColor('#222222')
              .padding(8)
          }
        }, (item: string, index: number) => `${index}-${item}`)
      }
      .layoutWeight(1)
      .width('100%')
      .backgroundColor('#F2F4F7')
      .borderRadius(8)
    }
    .width('100%')
    .layoutWeight(1)
  }

  @Builder
  private ConnectionPage() {
    Column({ space: 12 }) {
      TextInput({ text: this.serverUrl, placeholder: 'ws://PC-IP:8088/ws' })
        .height(44)
        .onChange((value: string) => {
          this.serverUrl = value;
        })

      TextInput({ text: this.deviceId, placeholder: 'Device ID' })
        .height(44)
        .onChange((value: string) => {
          this.deviceId = value;
        })

      Row({ space: 12 }) {
        Text('Max Steps')
          .fontSize(14)
          .fontColor('#344054')
          .layoutWeight(1)
        TextInput({ text: this.maxStepsText, placeholder: '20' })
          .width(120)
          .height(44)
          .onChange((value: string) => {
            this.maxStepsText = value;
          })
      }
      .width('100%')
      .alignItems(VerticalAlign.Center)

      Row({ space: 8 }) {
        Button('Connect')
          .onClick(() => {
            this.connect();
          })
        Button('Disconnect')
          .onClick(() => {
            this.disconnect();
          })
        Button('Observe Once')
          .onClick(() => {
            this.observeAndUpload(undefined);
          })
      }
      .width('100%')

      Row({ space: 8 }) {
        Toggle({ type: ToggleType.Checkbox, isOn: this.autoLoop })
          .onChange((isOn: boolean) => {
            this.autoLoop = isOn;
          })
        Text('Auto observe/action loop')
          .fontSize(13)
          .fontColor('#333333')
      }
      .width('100%')

      Text('This board agent connects to the PC controller over WebSocket, captures local screenshots, executes actions through system APIs, and reports results.')
        .fontSize(13)
        .fontColor('#555555')

      List() {
        ForEach(this.logs, (item: string, index: number) => {
          ListItem() {
            Text(item)
              .fontSize(12)
              .fontColor('#222222')
              .padding(8)
          }
        }, (item: string, index: number) => `${index}-${item}`)
      }
      .layoutWeight(1)
      .width('100%')
      .backgroundColor('#F2F4F7')
      .borderRadius(8)
    }
    .width('100%')
    .layoutWeight(1)
  }

  private async connect(): Promise<void> {
    this.statusText = 'Connecting';
    try {
      await this.client.connect(this.serverUrl, this.deviceId);
      this.statusText = 'Connected';
      this.outputText = 'Connected. Submit a task to start the agent loop.';
      this.appendLog('connected');
    } catch (err) {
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
    } catch (err) {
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
    } catch (err) {
      this.statusText = 'Error';
      this.outputText = `Observe failed: ${JSON.stringify(err)}`;
      this.appendLog(`observe failed: ${JSON.stringify(err)}`);
      try {
        await this.client.sendLog(`observe failed: ${JSON.stringify(err)}`);
      } catch (_) {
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
    } catch (err) {
      this.statusText = 'Error';
      this.outputText = `Action failed: ${JSON.stringify(err)}`;
      this.appendLog(`action failed: ${JSON.stringify(err)}`);
    }
  }

  private appendLog(message: string): void {
    const time = new Date().toLocaleTimeString();
    this.logs = [`${time} ${message}`, ...this.logs].slice(0, 100);
  }
}
