# OpenHarmony Local Agent

Lightweight OpenHarmony-side proxy app for CSDI topic 2 task 4.

## Purpose

This app is a device-side endpoint for a GUI-Agent architecture:

- upload local device/app state to a server
- poll the server for the next action
- execute or classify the action
- report execution results
- keep an on-device audit log

Ordinary OpenHarmony apps cannot globally capture the screen or inject input into
other apps without system privileges. Therefore, this prototype reports global
actions such as `click`, `swipe`, `input`, `back`, `home`, and `screenshot` as
`permission_required`. A production version should pair this UI app with a
system-signed service, accessibility capability, or shell/hdc companion.

## API

The app expects a server with these endpoints:

- `POST /agent/register`
- `POST /agent/state`
- `GET /agent/next_action?device_id=<id>`
- `POST /agent/result`

Example action response:

```json
{
  "id": "step-1",
  "action": "click",
  "x": 320,
  "y": 640
}
```

Example result:

```json
{
  "id": "step-1",
  "status": "permission_required",
  "message": "click requires system signature, accessibility, or a companion privileged service to affect other apps.",
  "timestamp": 1781590000000
}
```

## Build

```powershell
cd D:\codes\CSDI\OpenHarmonyLocalAgent
& "D:\Program Files\DevEco Studio\tools\node\node.exe" `
  "D:\Program Files\DevEco Studio\tools\hvigor\bin\hvigorw.js" `
  --mode module -p product=default assembleHap --analyze=normal --parallel --incremental --daemon
```

Output:

```text
entry\build\default\outputs\default\entry-default-unsigned.hap
```

## Install

```powershell
$hdc="D:\codes\CSDI\SDK\windows\toolchains\hdc.exe"
& $hdc install -r D:\codes\CSDI\OpenHarmonyLocalAgent\entry\build\default\outputs\default\entry-default-unsigned.hap
```

If unsigned installation is rejected, open the project in DevEco Studio and
configure a debug signing config, then install the signed HAP.

