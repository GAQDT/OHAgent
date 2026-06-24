export interface AgentAction {
  id: string;
  action: string;
  status?: string;
  x?: number;
  y?: number;
  text?: string;
  from?: number[];
  to?: number[];
  duration?: number;
  reason?: string;
  bundleName?: string;
  abilityName?: string;
  moduleName?: string;
}

export interface AgentResult {
  id: string;
  status: string;
  message: string;
  timestamp: number;
}

export interface DeviceState {
  deviceId: string;
  app: string;
  foreground: boolean;
  timestamp: number;
  note: string;
}

export interface WsMessage {
  type: string;
  device_id?: string;
  task_id?: string;
  status?: string;
  reason?: string;
  action?: AgentAction;
  server_time?: string;
  info?: DeviceInfo;
  message?: string;
}

export interface DeviceInfo {
  app: string;
  mode: string;
  timestamp: number;
}

export interface RegisterMessage {
  type: string;
  device_id: string;
  info: DeviceInfo;
}

export interface LogMessage {
  type: string;
  device_id: string;
  message: string;
  timestamp: number;
}

export interface ResultMessage {
  type: string;
  task_id?: string;
  id: string;
  status: string;
  message: string;
  timestamp: number;
}

export interface Observation {
  type: string;
  task_id?: string;
  device_id: string;
  screenshot: string;
  image_format: string;
  width: number;
  height: number;
  foreground: boolean;
  timestamp: number;
}

export interface TaskRequestMessage {
  type: string;
  device_id: string;
  task: string;
  max_steps: number;
  timestamp: number;
}

export interface HeartbeatMessage {
  type: string;
  device_id: string;
  timestamp: number;
}
