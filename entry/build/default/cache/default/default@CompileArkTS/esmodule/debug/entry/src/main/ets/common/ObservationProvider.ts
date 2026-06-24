import screenshot from "@ohos:screenshot";
import image from "@ohos:multimedia.image";
import type { Observation } from './AgentTypes';
import { arrayBufferToBase64 } from "@bundle:edu.csdi.localagent/entry/ets/common/Base64";
export class ObservationProvider {
    async capture(deviceId: string, taskId?: string): Promise<Observation> {
        const pixelMap = await screenshot.save();
        const info = await pixelMap.getImageInfo();
        const packer = image.createImagePacker();
        const jpeg = await packer.packToData(pixelMap, {
            format: 'image/jpeg',
            quality: 80
        });
        await pixelMap.release();
        return {
            type: 'observation',
            task_id: taskId,
            device_id: deviceId,
            screenshot: arrayBufferToBase64(jpeg),
            image_format: 'jpeg',
            width: info.size.width,
            height: info.size.height,
            foreground: true,
            timestamp: Date.now()
        };
    }
}
