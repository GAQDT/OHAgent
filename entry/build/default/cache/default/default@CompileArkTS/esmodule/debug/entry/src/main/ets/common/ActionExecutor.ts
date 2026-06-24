import inputEventClient from "@ohos:multimodalInput.inputEventClient";
import { Action as TouchAction, SourceType, ToolType } from "@ohos:multimodalInput.touchEvent";
import type { Touch, TouchEvent } from "@ohos:multimodalInput.touchEvent";
import { KeyCode } from "@ohos:multimodalInput.keyCode";
import type common from "@ohos:app.ability.common";
import type Want from "@ohos:app.ability.Want";
import type { AgentAction, AgentResult } from './AgentTypes';
export class ActionExecutor {
    private context: common.UIAbilityContext;
    constructor(context: common.UIAbilityContext) {
        this.context = context;
    }
    async execute(action: AgentAction): Promise<AgentResult> {
        const now = Date.now();
        try {
            switch (action.action) {
                case 'ping':
                    return this.result(action.id, 'ok', 'ping acknowledged');
                case 'wait':
                    await this.sleep(action.duration ?? 1000);
                    return this.result(action.id, 'ok', 'wait completed');
                case 'done':
                    return this.result(action.id, action.status ?? 'success', 'task done');
                case 'app_start':
                    await this.startApp(action);
                    return this.result(action.id, 'ok', `started ${action.bundleName}`);
                case 'click':
                    await this.tap(action.x ?? 0, action.y ?? 0);
                    return this.result(action.id, 'ok', `clicked ${action.x},${action.y}`);
                case 'swipe':
                    await this.swipe(action.from ?? [0, 0], action.to ?? [0, 0], action.duration ?? 500);
                    return this.result(action.id, 'ok', `swiped ${JSON.stringify(action.from)} -> ${JSON.stringify(action.to)}`);
                case 'back':
                    this.injectKey(KeyCode.KEYCODE_BACK);
                    return this.result(action.id, 'ok', 'back pressed');
                case 'home':
                    this.injectKey(KeyCode.KEYCODE_HOME);
                    return this.result(action.id, 'ok', 'home pressed');
                case 'input':
                    return this.result(action.id, 'unsupported', 'text input is not implemented yet; use focused input method integration next.');
                default:
                    return this.result(action.id, 'unsupported', `Unsupported action: ${action.action}`);
            }
        }
        catch (err) {
            return {
                id: action.id,
                status: 'error',
                message: JSON.stringify(err),
                timestamp: now
            };
        }
    }
    private async tap(x: number, y: number): Promise<void> {
        const now = Date.now();
        this.injectTouch(TouchAction.DOWN, x, y, now);
        await this.sleep(80);
        this.injectTouch(TouchAction.UP, x, y, now);
    }
    private async swipe(from: number[], to: number[], duration: number): Promise<void> {
        const now = Date.now();
        const steps = 8;
        this.injectTouch(TouchAction.DOWN, from[0], from[1], now);
        for (let i = 1; i < steps; i++) {
            await this.sleep(Math.max(10, Math.floor(duration / steps)));
            const ratio = i / steps;
            const x = Math.round(from[0] + (to[0] - from[0]) * ratio);
            const y = Math.round(from[1] + (to[1] - from[1]) * ratio);
            this.injectTouch(TouchAction.MOVE, x, y, now);
        }
        await this.sleep(Math.max(10, Math.floor(duration / steps)));
        this.injectTouch(TouchAction.UP, to[0], to[1], now);
    }
    private injectTouch(action: TouchAction, x: number, y: number, pressedTime: number): void {
        const now = Date.now();
        const touch: Touch = {
            id: 0,
            pressedTime,
            screenX: x,
            screenY: y,
            windowX: x,
            windowY: y,
            pressure: 1,
            width: 8,
            height: 8,
            tiltX: 0,
            tiltY: 0,
            toolX: x,
            toolY: y,
            toolWidth: 8,
            toolHeight: 8,
            rawX: x,
            rawY: y,
            toolType: ToolType.FINGER
        };
        const event: TouchEvent = {
            id: now,
            deviceId: 0,
            actionTime: now,
            screenId: 0,
            windowId: 0,
            action,
            touch,
            touches: [touch],
            sourceType: SourceType.TOUCH_SCREEN
        } as TouchEvent;
        inputEventClient.injectTouchEvent({ touchEvent: event });
    }
    private async startApp(action: AgentAction): Promise<void> {
        const want: Want = {
            bundleName: action.bundleName ?? '',
            abilityName: action.abilityName ?? '',
            moduleName: action.moduleName
        };
        await this.context.startAbility(want);
    }
    private injectKey(keyCode: KeyCode): void {
        inputEventClient.injectKeyEvent({
            keyEvent: {
                isPressed: true,
                keyCode,
                keyDownDuration: 50,
                isIntercepted: false
            }
        });
        inputEventClient.injectKeyEvent({
            keyEvent: {
                isPressed: false,
                keyCode,
                keyDownDuration: 50,
                isIntercepted: false
            }
        });
    }
    private result(id: string, status: string, message: string): AgentResult {
        return {
            id,
            status,
            message,
            timestamp: Date.now()
        };
    }
    private sleep(ms: number): Promise<void> {
        return new Promise((resolve) => setTimeout(resolve, ms));
    }
}
