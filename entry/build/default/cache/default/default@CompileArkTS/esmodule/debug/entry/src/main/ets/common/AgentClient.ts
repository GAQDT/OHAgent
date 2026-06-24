import http from "@ohos:net.http";
import type { AgentAction, AgentResult, DeviceState } from './AgentTypes';
export class AgentClient {
    private baseUrl: string = '';
    constructor(baseUrl: string) {
        this.baseUrl = this.normalize(baseUrl);
    }
    updateBaseUrl(baseUrl: string): void {
        this.baseUrl = this.normalize(baseUrl);
    }
    async register(state: DeviceState): Promise<string> {
        const body = await this.post('/agent/register', state);
        return body.length > 0 ? body : 'registered';
    }
    async pollAction(deviceId: string): Promise<AgentAction | undefined> {
        const response = await this.get(`/agent/next_action?device_id=${encodeURIComponent(deviceId)}`);
        if (response.length === 0 || response === 'null') {
            return undefined;
        }
        return JSON.parse(response) as AgentAction;
    }
    async reportResult(result: AgentResult): Promise<string> {
        const body = await this.post('/agent/result', result);
        return body.length > 0 ? body : 'reported';
    }
    async uploadState(state: DeviceState): Promise<string> {
        const body = await this.post('/agent/state', state);
        return body.length > 0 ? body : 'state uploaded';
    }
    private normalize(url: string): string {
        let trimmed = url.trim();
        if (trimmed.endsWith('/')) {
            trimmed = trimmed.substring(0, trimmed.length - 1);
        }
        return trimmed;
    }
    private async get(path: string): Promise<string> {
        return await this.request(path, http.RequestMethod.GET);
    }
    private async post(path: string, payload: object): Promise<string> {
        return await this.request(path, http.RequestMethod.POST, JSON.stringify(payload));
    }
    private async request(path: string, method: http.RequestMethod, extraData?: string): Promise<string> {
        if (this.baseUrl.length === 0) {
            throw new Error('Server URL is empty');
        }
        const client = http.createHttp();
        try {
            const response = await client.request(`${this.baseUrl}${path}`, {
                method,
                header: {
                    'Content-Type': 'application/json'
                },
                extraData,
                connectTimeout: 5000,
                readTimeout: 5000
            });
            return typeof response.result === 'string' ? response.result : JSON.stringify(response.result);
        }
        finally {
            client.destroy();
        }
    }
}
