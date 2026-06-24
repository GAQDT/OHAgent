import UIAbility from "@ohos:app.ability.UIAbility";
import type Want from "@ohos:app.ability.Want";
import type window from "@ohos:window";
export default class EntryAbility extends UIAbility {
    onWindowStageCreate(windowStage: window.WindowStage): void {
        windowStage.loadContent('pages/Index', (err) => {
            if (err.code) {
                console.error(`Load content failed: ${JSON.stringify(err)}`);
            }
        });
    }
    onNewWant(want: Want): void {
        console.info(`LocalAgent received want: ${JSON.stringify(want)}`);
    }
}
