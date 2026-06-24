import webSocket from "@ohos:net.webSocket";
import type { AgentResult, HeartbeatMessage, LogMessage, Observation, RegisterMessage, ResultMessage, TaskRequestMessage, WsMessage } from './AgentTypes';
export type MessageHandler = (message: WsMessage) => void;
export type LogHandler = (message: string) => void;
export class WsAgentClient {
    private socket?: webSocket.WebSocket;
    private connected: boolean = false;
    private connecting: boolean = false;
    private manualDisconnect: boolean = false;
    private serverUrl: string = '';
    private deviceId: string = '';
    private heartbeatTimer: number = -1;
    private reconnectTimer: number = -1;
    private reconnectAttempt: number = 0;
    private readonly reconnectDelays: number[] = [1000, 2000, 5000, 10000, 30000];
    private onMessage?: MessageHandler;
    private onLog?: LogHandler;
    constructor(onMessage: MessageHandler, onLog: LogHandler) {
        this.onMessage = onMessage;
        this.onLog = onLog;
    }
    isConnected(): boolean {
        return this.connected;
    }
    async connect(serverUrl: string, deviceId: string): Promise<void> {
        this.serverUrl = this.toWsUrl(serverUrl, deviceId);
        this.deviceId = deviceId;
        this.manualDisconnect = false;
        this.clearReconnectTimer();
        await this.openSocket();
    }
    async disconnect(): Promise<void> {
        this.manualDisconnect = true;
        this.stopHeartbeat();
        this.clearReconnectTimer();
        this.connecting = false;
        this.connected = false;
        if (this.socket) {
            await this.socket.close();
        }
        this.socket = undefined;
    }
    async sendObservation(observation: Observation): Promise<void> {
        await this.sendJson(observation);
    }
    async sendResult(result: AgentResult, taskId?: string): Promise<void> {
        const payload: ResultMessage = {
            type: 'result',
            task_id: taskId,
            id: result.id,
            status: result.status,
            message: result.message,
            timestamp: result.timestamp
        };
        await this.sendJson(payload);
    }
    async sendLog(message: string): Promise<void> {
        const payload: LogMessage = {
            type: 'log',
            device_id: this.deviceId,
            message,
            timestamp: Date.now()
        };
        await this.sendJson(payload);
    }
    async sendTaskRequest(task: string, maxSteps: number): Promise<void> {
        const payload: TaskRequestMessage = {
            type: 'task_request',
            device_id: this.deviceId,
            task,
            max_steps: maxSteps,
            timestamp: Date.now()
        };
        await this.sendJson(payload);
    }
    private bindEvents(socket: webSocket.WebSocket): void {
        socket.on('open', () => {
            if (this.socket !== socket) {
                return;
            }
            this.connected = true;
            this.connecting = false;
            this.reconnectAttempt = 0;
            this.clearReconnectTimer();
            this.startHeartbeat();
            this.log(`websocket open ${this.serverUrl}`);
            const payload: RegisterMessage = {
                type: 'register',
                device_id: this.deviceId,
                info: {
                    app: 'edu.csdi.localagent',
                    mode: 'route-a-system-api',
                    timestamp: Date.now()
                }
            };
            this.sendJson(payload).catch((err: Error) => {
                this.log(`register failed ${JSON.stringify(err)}`);
            });
        });
        socket.on('message', (err, value: string | ArrayBuffer) => {
            if (err) {
                this.log(`websocket message error ${JSON.stringify(err)}`);
                return;
            }
            const text = typeof value === 'string' ? value : '';
            if (text.length === 0) {
                this.log('websocket received non-text message');
                return;
            }
            try {
                const message = JSON.parse(text) as WsMessage;
                if (this.onMessage) {
                    this.onMessage(message);
                }
            }
            catch (e) {
                this.log(`failed to parse websocket message ${JSON.stringify(e)}`);
            }
        });
        socket.on('close', () => {
            this.log('websocket closed');
            this.handleConnectionLost(socket);
        });
        socket.on('error', (err) => {
            this.log(`websocket error ${JSON.stringify(err)}`);
            this.handleConnectionLost(socket);
        });
    }
    private async openSocket(): Promise<void> {
        if (this.connected || this.connecting || this.manualDisconnect) {
            return;
        }
        this.connecting = true;
        const socket = webSocket.createWebSocket();
        this.socket = socket;
        this.bindEvents(socket);
        try {
            await socket.connect(this.serverUrl, { proxy: 'no-proxy' });
        }
        catch (err) {
            this.connecting = false;
            this.connected = false;
            this.log(`websocket connect failed ${JSON.stringify(err)}`);
            this.scheduleReconnect();
            throw new Error(JSON.stringify(err));
        }
    }
    private handleConnectionLost(socket: webSocket.WebSocket): void {
        if (this.socket !== socket) {
            return;
        }
        this.connected = false;
        this.connecting = false;
        this.stopHeartbeat();
        this.scheduleReconnect();
    }
    private startHeartbeat(): void {
        this.stopHeartbeat();
        this.heartbeatTimer = setInterval(() => {
            if (!this.connected) {
                return;
            }
            const heartbeat: HeartbeatMessage = {
                type: 'heartbeat',
                device_id: this.deviceId,
                timestamp: Date.now()
            };
            this.sendJson(heartbeat).catch((err: Error) => {
                this.log(`heartbeat failed ${JSON.stringify(err)}`);
                if (this.socket) {
                    this.handleConnectionLost(this.socket);
                }
            });
        }, 5000);
    }
    private stopHeartbeat(): void {
        if (this.heartbeatTimer >= 0) {
            clearInterval(this.heartbeatTimer);
            this.heartbeatTimer = -1;
        }
    }
    private scheduleReconnect(): void {
        if (this.manualDisconnect || this.reconnectTimer >= 0 || this.serverUrl.length === 0) {
            return;
        }
        const index = Math.min(this.reconnectAttempt, this.reconnectDelays.length - 1);
        const delay = this.reconnectDelays[index];
        this.reconnectAttempt += 1;
        this.log(`websocket reconnect in ${delay}ms`);
        this.reconnectTimer = setTimeout(() => {
            this.reconnectTimer = -1;
            this.openSocket().catch(() => {
            });
        }, delay);
    }
    private clearReconnectTimer(): void {
        if (this.reconnectTimer >= 0) {
            clearTimeout(this.reconnectTimer);
            this.reconnectTimer = -1;
        }
    }
    private async sendJson(payload: object): Promise<void> {
        if (!this.socket || !this.connected) {
            throw new Error('WebSocket is not connected');
        }
        await this.socket.send(JSON.stringify(payload));
    }
    private toWsUrl(serverUrl: string, deviceId: string): string {
        let url = serverUrl.trim();
        if (url.startsWith('http://')) {
            url = `ws://${url.substring(7)}`;
        }
        else if (url.startsWith('https://')) {
            url = `wss://${url.substring(8)}`;
        }
        if (url.endsWith('/')) {
            url = url.substring(0, url.length - 1);
        }
        if (url.indexOf('/ws') < 0) {
            url = `${url}/ws`;
        }
        const separator = url.indexOf('?') >= 0 ? '&' : '?';
        return `${url}${separator}device_id=${encodeURIComponent(deviceId)}`;
    }
    private log(message: string): void {
        if (this.onLog) {
            this.onLog(message);
        }
    }
}
