// Auto-generated snapshot from alrigroup/un1ca-carbon GitHub Issues
export const FALLBACK_ISSUES = [
  {
    "id": 6541329107,
    "number": 17,
    "title": "Hdr10+ issue (Cannot view hdr videos and cannot record them)",
    "state": "open",
    "html_url": "https://github.com/alrigroup/un1ca-carbon/issues/17",
    "created_at": "2026-11-22T10:32:00Z",
    "comments": 3,
    "user": {
      "login": "Io2349io",
      "avatar_url": "https://avatars.githubusercontent.com/u/210281793?v=4"
    },
    "labels": [
      {
        "id": 12734494914,
        "name": "bug"
      }
    ],
    "body": "### Description\nOn **UN1CA Carbon 1.2.1 (`dm1q` / GZIF base)**, HDR10 and HDR10+ tone mapping and Wide Color Gamut are broken across the system:\n- **HDR10+ Video Recording:** Stock Camera records HDR10+ videos without crashing, but the preview and saved video appear completely washed-out / flat (like ungraded Log footage) because tone mapping never engages.\n- **HDR10+ Video Playback:** Playing any HDR10 / HDR10+ content (in Gallery, YouTube, etc.) stays locked in SDR (`hdrSdrRatio 1.0`) with flat colors.\n\n### Diagnostic Findings (`SM-S911B` / `dm1q`)\nDespite hardware, vendor blobs, and props reporting full support, the One UI 9.0 / Android 17 framework fails to engage Wide Color Gamut and HDR tone mapping:\n1. **System Properties (`getprop`):**\n   - `ro.surface_flinger.has_HDR_display=true`\n   - `ro.surface_flinger.has_wide_color_display=true`\n2. **Display Capabilities (`dumpsys display` & DRM Info):**\n   - `mSupportedHdrTypes=[2, 3, 4]` (HDR10, HLG, HDR10+ supported across all refresh rates)\n   - `supportedColorModes=[0, 7, 9]`\n   - `isForceSdr=false`\n   - **Widevine CDM:** `L1` (HDCP 2.3)\n   - **DRM Info reports `Wide Color Gamut: false`** and `hdrSdrRatio` remains stuck at `1.0`.\n3. **Vendor & Calibration Files:**\n   - `/vendor/lib64/` HDR libraries (`libhdr10plus.so`, `libhdr_tm.so`, `libhdrdynamic.so`, `libsdmcore.so`) and `/vendor/etc/display/qdcm_calib_data_DM1_*.json` are all intact.\n   - Note: `SEC_FLOATING_FEATURE_MMFW_SUPPORT_HDR10_PLUS`, `SEC_FLOATING_FEATURE_LCD_SUPPORT_HDR10_PLUS`, and `SEC_FLOATING_FEATURE_CAMERA_SUPPORT_HDR10_PLUS` are also missing in `/system/etc/floating_feature.xml`.\n\n### Expected Behavior\n- `Wide Color Gamut` should report `true`, and `SurfaceFlinger` / `HWC` should dynamically adjust `hdrSdrRatio` and tone-map Rec.2020 10-bit content during HDR10+ playback and camera recording.\n\n### Device & ROM Information\n- **Device Model:** Samsung Galaxy S23 (`SM-S911B` / `dm1q`)\n- **ROM Version:** UN1CA Carbon 1.2.1 (and official GZIF firmware flashed before the rom)\n\n[log.txt](https://github.com/user-attachments/files/35230604/log.txt)"
  },
  {
    "id": 6431448065,
    "number": 16,
    "title": "SystemUI crash loop (PrivacyDisplay NPE) & Software crashes on launch",
    "state": "closed",
    "html_url": "https://github.com/alrigroup/un1ca-carbon/issues/16",
    "created_at": "2026-11-16T21:43:19Z",
    "comments": 1,
    "user": {
      "login": "qxzeria",
      "avatar_url": "https://avatars.githubusercontent.com/u/195557452?v=4"
    },
    "labels": [],
    "body": "Here is a quick bug report for UN1CA Carbon v1.2, which forced me to roll back to v1.1 since the OS is currently unusable for daily operation. I did not even get a proper chance to test other features of the ROM because background crashes happen on every single boot. Even without touching the Privacy Display toggle, the screen repeatedly turns off and on by itself during boot while SystemUI crashes in the background. After manually turning the screen off and back on, the flickering temporarily stops, but lock screen elements such as the clock, date, and widgets completely disappear along with the Quick Settings controls.\n\n\n1. SystemUI Crash Loop and Secure Mode UI (PrivacyDisplay)\n\nAfter booting into v1.2, com.android.systemui crashes 5 consecutive times within 17 seconds (Process-Runtime 2.7s to 4.8s while Keyguard-Locked is true), causing the screen flickering on boot, triggering RescueParty, and forcing the device into Secure Mode SystemUI (No controls and missing lock screen clock/widgets). Tapping the Quick Settings edit button or opening the power menu also immediately crashes SystemUI. Also the power menu seems but i cannot use it, i cant even trigger a reboot with buttons instead of \"adb reboot\".\n\nFrom the dropbox stack traces, the crash is triggered through two paths: automatically during boot via CurrentTilesInteractorImpl -> TilesAvailabilityInteractor.getUnavailableTiles -> QSFactoryImpl.createTile, and manually when opening the QS editor via TileServiceInteractor.produceFilteredEditTile. Both instantiate ScreenPrivacyDetailViewModel, which calls PrivacyDisplayManager.getPrivacyDisplayCustomAppList(). \n\nThe RemoteException stack trace confirms that the actual NullPointerException (Attempt to invoke virtual method getClass() on a null object reference) occurs on the server side inside WindowManagerService.getPrivacyDisplayCustomAppList in services.jar and is propagated over Binder. Adding a null check in WindowManagerService or completely disabling/excluding the unsupported PrivacyDisplay tile from QSFactoryImpl and TilesAvailabilityInteractor on dm1q will fix the boot screen flickering, the crash loop, and the edit button crash.\n\n\n2. Stock Camera Crash on Launch (SemSpeechRecognizer)\n\nSamsung Camera (com.sec.android.app.camera v17.0.00.43) crashes 1.0 to 1.6 seconds after launch. Handler message SemSpeechRecognizer.delayedStartBargeIn calls PDTAudioTask.init -> AudioTask.getAudioRecord, throwing java.lang.UnsupportedOperationException: Cannot create AudioRecord at android.media.AudioRecord.Builder.build due to incompatible audio \nsource/HAL parameters for barge-in voice recognition on dm1q.\n\n\n3. Additional dmesg Observations\n\nKernel logs show repeated servicemanager warnings from system_app and platform_app failing to locate android.hardware.graphics.allocator.IAllocator/default, android.hardware.thermal.IThermal/default, vendor.qti.hardware.perf2.IPerf/default, and vendor.samsung.hardware.nfc_aidl.ISehNfc/default in the VINTF manifest.\n\nThis release is completely broken in its current state. Leaving an uninitialized null reference in a system-level component instead of disabling the unsupported feature cleanly causes total UI chaos. Good luck with the hotfix—prioritizing the missing HAL drivers and fixing or removing the Privacy Display tile should definitely come first. Also, the background changes as the last screen you're on before you turn off the screen which i cant understand why. And the Camera LOG video and HDR features are still not working even though they were listed as fixed in the changelog, which I managed to verify right before the system drowned in bootloops. \n\nHeres the logs and screenshots about the situation that might helps. \n\n<img width=\"945\" height=\"2048\" alt=\"image\" src=\"https://github.com/user-attachments/assets/b3eeec16-e00e-44ad-948b-beb8671e2224\" />\n\n<img width=\"945\" height=\"2048\" alt=\"image\" src=\"https://github.com/user-attachments/assets/5c4a36e8-c8e6-4d42-9d0e-6e41c985db21\" />\n\n[after v1.2.zip](https://github.com/user-attachments/files/34939826/after.v1.2.zip)\n\n[log.txt](https://github.com/user-attachments/files/34939832/log.txt)"
  },
  {
    "id": 6384035601,
    "number": 15,
    "title": "System-wide binder starvation causing ServiceANR, Freecess UFZ freezes, and PermissionController crash under load",
    "state": "closed",
    "html_url": "https://github.com/alrigroup/un1ca-carbon/issues/15",
    "created_at": "2026-11-14T02:37:52Z",
    "comments": 2,
    "user": {
      "login": "qxzeria",
      "avatar_url": "https://avatars.githubusercontent.com/u/195557452?v=4"
    },
    "labels": [],
    "body": "While running sustained multi-tasking and hardware stress tests on the Samsung Galaxy S23 (SM-S911B) running the custom GoRhanHee-Kernel, several cascading framework, binder, and resource management failures occur under heavy CPU saturation and pipeline bursts\n\n\n\nPermissionController Crash (FATAL EXCEPTION): com.google.android.permissioncontroller (PID 23459) crashes with an ActivityNotFoundException due to an unhandled Health Connect intent (act=android.health.connect.action.REQUEST_HEALTH_PERMISSIONS) during rapid runtime permission requests under heavy system load.\n\nInput Dispatch Timeout (WindowManager ANR): Low-level hardware utility apps like KonaBessNext trigger Input dispatching timed out ANRs (Waited 10000ms for MotionEvent) because total CPU core saturation starves the main thread during micro-stutters.\n\nBinder Starvation & Freecess Throttling (ServiceANR / UFZ): Foreground hardware pipeline bursts exhaust system-wide binder thread pools. Persistent background daemons and applications (GMS, Telegram, Brave, Sahibinden, SoundAssistant) miss their IPC dispatch deadlines, triggering continuous ServiceANR logs and forced UFZ (User Frustration Zapping) throttling via Samsung's FreecessController.\n\n\nLogs (also full report is below)\n\n```\n11-14 03:56:55.291  3617  5785 D FreecessController: UFZ : com.samsung.android.soundassistant(10388) [6834] reason: ServiceANR\n11-14 04:11:28.740  3617  7438 D FreecessController: UFZ : com.google.android.gms(10310) [17449, 27150] reason: ServiceANR\n11-14 04:13:06.596 23459 23459 E AndroidRuntime: FATAL EXCEPTION: main\n11-14 04:13:06.596 23459 23459 E AndroidRuntime: Process: com.google.android.permissioncontroller, PID: 23459\n11-14 04:13:06.596 23459 23459 E AndroidRuntime: android.content.ActivityNotFoundException: No Activity found to handle Intent { act=android.health.connect.action.REQUEST_HEALTH_PERMISSIONS flg=0x8000 xflg=0x4 (has extras) }\n11-14 04:13:06.596 23459 23459 E AndroidRuntime:        at com.android.permissioncontroller.permission.ui.model.GrantPermissionsViewModel.handleHealthConnectPermissions(GrantPermissionsViewModel.kt:1126)\n11-14 04:15:19.717  3617  4163 I WindowManager: ANR in Window{5ada3bd u0 com.ireddragonicy.konabessnext/com.ireddragonicy.konabessnext.ui.MainActivity}. Reason:Input dispatching timed out (5ada3bd com.ireddragonicy.konabessnext/com.ireddragonicy.konabessnext.ui.MainActivity is not responding. Waited 10000ms for MotionEvent).\n11-14 04:20:36.877  3617  7467 D FreecessController: UFZ : com.sahibinden(10338) [13370] reason: ServiceANR\n11-14 04:20:43.129  3617  8115 D FreecessController: UFZ : com.brave.browser(10341) [27323] reason: ServiceANR\n\n```\n\nSteps to Reproduce\n\n1. Launch multiple memory-intensive applications alongside persistent background services (e.g., Google Play Services, Telegram, Chrome)\n\n2. Rapidly switch between active apps while triggering heavy hardware pipelines (especially camera launches, background permission prompts, and low-level tuning utilities like KonaBessNext)\n\n3. Monitor `logcat` for `ServiceANR`, `FreecessController` (`UFZ`), `Input dispatching timed out`, and `PermissionController` fatal exceptions\n\n\nP.S. Pushing custom kernel limits on high-load multi-tasking workflows would always brings these deep framework scheduling and binder bottlenecks to the surface. Hopefully, sharing these detailed traces helps track down the root cause or tune the scheduler parameters for future builds!\n\nFiles MIGHT be help you :)\n[dmesg.txt](https://github.com/user-attachments/files/34837264/dmesg.txt)\n[logcat.txt](https://github.com/user-attachments/files/34837280/logcat.txt)"
  },
  {
    "id": 6383783209,
    "number": 14,
    "title": "Audio HAL service crashes with SIGABRT (std::runtime_error: error in init audio route and audio mixer) on custom kernel GoRhanHee-Kernel-ab #15",
    "state": "closed",
    "html_url": "https://github.com/alrigroup/un1ca-carbon/issues/14",
    "created_at": "2026-11-14T02:14:00Z",
    "comments": 3,
    "user": {
      "login": "qxzeria",
      "avatar_url": "https://avatars.githubusercontent.com/u/195557452?v=4"
    },
    "labels": [],
    "body": "While running the GoRhanHee-Kernel-ab custom kernel on the Samsung Galaxy S23 (dm1q), the /vendor/bin/hw/android.hardware.audio.service_64 process persistently crashes with signal 6 (SIGABRT) \"repeatedly\" during system initialization or when audio/SoundTrigger components query device properties.  \n\n\n Critical Error Message:'terminating with uncaught exception of type St13runtime_error: error in init audio route and audio mixer'   \n\nCrash Behavior: The audio subsystem instantly aborts upon boot or when audio components are queried, leading to persistent audio failure or bootloops.\n\nCrash Point & Call Stack (Tombstone Dump)Process PID: 2064 / 2386 (Thread TID: 2439 under HwBinder:2380_2 / TID 2064)   \n\nLibraries Involved: /vendor/lib64/libar-pal.so (Qualcomm Platform Audio Layer) and sound_trigger.primary.kalama.so   Trigger Function: Invoked via stdev_get_properties -> pal_get_param -> ResourceManager::ResourceManager() during the audio route and mixer initialization phase, throwing an uncaught std::runtime_error that aborts the process.   \n\n\nBuild fingerprint: 'samsung/dm1qxxx/dm1q:...'\nRevision: '0'\nABI: 'arm64'\nProcess pid: 2064 / tid: 2064\nUid: 1041 (u:r:hal_audio_default:s0)\nSignal 6 (SIGABRT), code -1 (SI_QUEUE)\nAbort message: 'terminating with uncaught exception of type St13runtime_error: error in init audio route and audio mixer'\n\nbacktrace:\n  #00 pc 00000000000c0a78  /apex/com.android.runtime/lib64/bionic/libc.so (abort+168)\n  #01 pc 000000000002ab4c  /apex/com.android.runtime/lib64/bionic/libc.so (scandir+28)\n  #02 pc 000000000009ec9c  /apex/com.android.runtime/lib64/libstdc++.so (__cxa_bad_cast+2)\n  #03 pc 000000000009ee30  /apex/com.android.runtime/lib64/libstdc++.so (std::terminate()+68)\n  #04 pc 000000000009ee8c  /apex/com.android.runtime/lib64/libstdc++.so (__cxxabiv1::std_type_terminate()+12)\n  #05 pc 0000000000097be0  /apex/com.android.runtime/lib64/libstdc++.so (__cxa_throw+112)\n  #06 pc 00000000000490c4  /vendor/lib64/hw/sound_trigger.primary.kalama.so (pal_get_param+2044)\n  #07 pc 00000000000100d0  /vendor/lib64/libar-pal.so (ResourceManager::ResourceManager()+232)\n[cite: 26, 27]\n\nOccurrence Frequency: The exact same failure reproduces consistently across all 13 collected tombstone logs.\n\n- Stack Trace Summary:\n  06 pc /vendor/lib64/hw/sound_trigger.primary.kalama.so (pal_get_param)\n  07 pc /vendor/lib64/libar-pal.so (ResourceManager::ResourceManager())\n\n\n\nTechnical Analysis & Root Causes**\n1. **Vendor and Kernel / Driver Mismatch (`kalama` & `GoRhanHee-Kernel-ab`):**\n   * The ALSA sound card, audio routes, or mixer controls defined at the custom kernel level do not match the naming schemes and expectations of `/vendor/lib64/libar-pal.so` or `audio.primary.kalama.so`. When the mixer initialization routine fails to map these controls, the `runtime_error` is triggered. The exception is thrown during the initialization of the PAL Resource Manager triggered by sound trigger property queries (`stdev_get_properties` -> `pal_get_param`), pointing to a configuration or hardware layer mismatch during audio service startup.\n\n2. **Missing or Incompatible Configuration Files (`mixer_paths.xml` / `pal.xml`):**\n   * `libar-pal.so` fails to locate expected XML nodes or parameters under `/vendor/etc/` or `/odm/etc/` (such as `mixer_paths*.xml`, `pal.xml`, and platform XML files), preventing the creation of the `ResourceManager` instance.\n\n3. **SoundTrigger and Audio Services Synchronization Failure:**\n   * Hotword/SoundTrigger components trying to execute `stdev_get_properties` via `sound_trigger.primary.kalama.so` fail because the underlying PAL layer cannot initialize properly during boot.\n\nSteps to Reproduce & Verification**\n1. Flash `GoRhanHee-Kernel-ab` custom kernel (`5.15.216-android13-8-GoRhanHee-Kernel-ab`) on Samsung Galaxy S23 (`dm1q`).\n2. Boot the device into the system environment.\n3. Monitor logcat or tombstones (`tombstone_XX`) for audio service crashes and observe the persistent audio failure (`android.hardware.audio.service_64`).\n4. Check `dmesg` to verify whether kernel sound modules (`snd-soc-kalama`, WCD, WSA, etc.) are fully and correctly loaded.\n\n\nProposed Remediation**\n* **Kernel & Driver Alignment:** Review and align the ALSA sound card driver architecture, audio routes, and mixer controls in `GoRhanHee-Kernel-ab` with stock vendor audio abstraction requirements.\n* **Configuration Verification:** Ensure that vendor audio XML configurations (`mixer_paths.xml`, `pal.xml`) inside `/vendor/etc/` match the modifications made in the custom kernel's sound subsystem.\n\n\nExtras: All the tombstones are here. Wishing you good luck and patience with the project! I've completely forgotten about bug reporting and started using the ROM as my daily driver. :DD Messing with GoRhanHee kernel is so painful on this project, maybe you can try another one for testing or optimize drivers. If you get stuck on any other technical issue, I'm always here to help.\n\nIts all for now.\n\n[tombstones.zip](https://github.com/user-attachments/files/34836366/tombstones.zip)"
  },
  {
    "id": 6205459109,
    "number": 13,
    "title": "Help",
    "state": "closed",
    "html_url": "https://github.com/alrigroup/un1ca-carbon/issues/13",
    "created_at": "2026-11-04T15:07:39Z",
    "comments": 3,
    "user": {
      "login": "iCowboyz",
      "avatar_url": "https://avatars.githubusercontent.com/u/352504104?v=4"
    },
    "labels": [],
    "body": "Hi, and thanks for the work on UN1CA Carbon IX.\n\nI want to install v1.1 on my Galaxy S23 but I can't unlock the bootloader. \nThe \"OEM unlocking\" toggle does not appear at all in Developer options.\n\nDevice info:\n- Model: SM-S911B (dm1q)\n- Android 16 / One UI 8.5\n- Build number: BP4A.251205.006.S911BXXSAFZI1\n- Baseband: S911BXXSAFZE1\n- CSC: ZTO (Brazil, unbranded)\n- Security patch: September 2026\n- Knox 3.13, SELinux Enforcing\n\nWhat I already tried / checked:\n- Developer options enabled, rebooted afterwards\n- Connected to Wi-Fi, signed in to a Samsung account, automatic date/time on\n- Device is not financed or under MDM\n\nQuestions:\n1. Is my firmware (S911BXXSAFZI1) already Bit A, so I can follow Scenario A? \n2. Is there a confirmed way to unlock the bootloader on One UI 8.5 when the \n   OEM unlocking toggle is missing?\n3. If not, is there a safe path (e.g. a specific firmware/Odin package) that \n   brings back the toggle without hard-bricking or tripping anything beyond \n   Knox?\n\nI have not flashed anything yet and don't want to try downgrades or random \npackages before getting a confirmed answer. Thanks!"
  },
  {
    "id": 6078129822,
    "number": 12,
    "title": "HDR and LOG mode tone mapping fails, ISP driver mismatch, locks ISO to maximum, ruining color saturation",
    "state": "closed",
    "html_url": "https://github.com/alrigroup/un1ca-carbon/issues/12",
    "created_at": "2026-10-28T11:35:43Z",
    "comments": 5,
    "user": {
      "login": "qxzeria",
      "avatar_url": "https://avatars.githubusercontent.com/u/195557452?v=4"
    },
    "labels": [
      {
        "id": 12734494914,
        "name": "bug"
      }
    ],
    "body": "While testing the camera features on the One UI 9 / Android 17 port for the S23, I've encountered a persistent issue with HDR video recording:\n\n​HDR Tone Mapping & Color Failure: When switching to HDR mode in video/pro video, the tone mapping completely fails. Instead of expanding dynamic range and boosting colors, the preview and recorded footage look heavily washed out, desaturated, and greyish (similar to a broken profile).\n\n​ISO Gain Bug: Upon enabling HDR or challenging lighting conditions, the camera automatically forces ISO to maximum (ISO 6400) instead of intelligently balancing shutter speed or exposure, introducing heavy noise and ruining saturation.\n\n\n​Steps to Reproduce:\n​Open Camera -> Switch to Video or Pro Video mode.\n​Enable HDR (UHD 60fps).\n​Notice the washed-out tone mapping and abnormal ISO 6400 lock in indoor/low-light environments.\n\n​Logs & Artifacts:\n​Attached screenshot showing washed-out preview and ISO 6400 lock during HDR recording.\n​Proposed Remediation:\n​Investigate Camera HAL / ISP processing pipelines and sensor vendor libraries to fix HDR tone mapping curves and prevent auto-gain from locking ISO at maximum under One UI 9 SDK.\n\nOff-Topic Info: I'm the one who also find imsservice loop bug, if my username would be updated with my current im using, i would be so glad. Best regards.\n\n<img width=\"1080\" height=\"2340\" alt=\"Image\" src=\"https://github.com/user-attachments/assets/75118999-7f23-46d8-8b66-d1086c8f5383\" />\n\n<img width=\"1080\" height=\"2340\" alt=\"Image\" src=\"https://github.com/user-attachments/assets/548e92a2-a498-4728-aacb-f55fef30cdbd\" />"
  },
  {
    "id": 6071664479,
    "number": 11,
    "title": "fix(power): Heavy background battery drain caused by imsservice and sdhms sensor wakelock loops",
    "state": "closed",
    "html_url": "https://github.com/alrigroup/un1ca-carbon/issues/11",
    "created_at": "2026-10-28T02:53:55Z",
    "comments": 2,
    "user": {
      "login": "alexsanderalri",
      "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
    },
    "labels": [
      {
        "id": 12734494914,
        "name": "bug"
      }
    ],
    "body": "### Description (Reported on XDA thread #25 by @fludd)\nUsers report severe background battery drain (~525 mAh) in standby:\n1. **IMS Service WakeLock & Alarms:** `com.sec.internal.ims.imsservice.alarmmanager` continuously loops 200+ times. Logcat confirms it is caught in an infinite `imsserviceswitcheur` / RCS sync loop.\n2. **Sensor WakeLock:** `com.sec.android.sdhms` (Samsung Device Health Management Service) causing physical activity permission polling wakelocks that only cease when sensor permissions are revoked.\n\n### Attached Logs & Artifacts\n* Reference: XDA Thread post [#90793220](https://xdaforums.com/t/rom-17-0-oneui-9-0-dm1q-s911b-un1ca-carbon-ix-v1-1-bit-a.4805565/post-90793220).\n* BetterBatteryStats reports: Alarm loops on IMS service; excessive partial wakelocks in standby.\n\n### Proposed Remediation\n1. Investigate `imsservice.apk` and carrier configuration tables (`carrier_config` / `cscfeature.xml`) to prevent unsupported RCS/VoLTE European carrier switch retries from getting stuck in infinite alarm loops.\n2. Optimize `sdhms` background polling timers and enforce appropriate doze / standby process freezer profiles."
  },
  {
    "id": 6071657987,
    "number": 10,
    "title": "fix(playstore): Google Play System Update disappears after reboot and fails to persist",
    "state": "closed",
    "html_url": "https://github.com/alrigroup/un1ca-carbon/issues/10",
    "created_at": "2026-10-28T02:53:20Z",
    "comments": 2,
    "user": {
      "login": "alexsanderalri",
      "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
    },
    "labels": [
      {
        "id": 12734494914,
        "name": "bug"
      }
    ],
    "body": "### Description\nWhen a Google Play System Update is downloaded from Settings > About phone > Software information or via Google Play:\n1. The system prompts to restart the device to finish installing the update.\n2. Upon restart, the One UI loading screen displays, but after reaching the launcher, the update is not retained.\n3. Checking Software information shows the old Play System update date, requiring the update to be downloaded again in an endless loop.\n\n### Technical Context & Affected Components\n* **APEX / Mainline Subsystem:** `/data/apex/active`, `/system/apex`, and dynamic partition staging.\n* In unlocked bootloader environments or modified `system_ext` / `system` partitions, apexd signature verification or `init` mount flags for active APEX packages might abort staging upon verifying cryptographic rollback indices.\n\n### Proposed Remediation\n* Inspect `apexd` logs during boot via `logcat -b all -d | grep -i apexd`.\n* Ensure proper SELinux contexts and permissions on `/data/apex/` and ensure Mainline module staging directories are not prematurely wiped or rejected by verified boot policies."
  },
  {
    "id": 6071654002,
    "number": 8,
    "title": "fix(systemui): Power menu icons inconsistency: Reboot to Recovery and Flight Mode visual mismatch",
    "state": "closed",
    "html_url": "https://github.com/alrigroup/un1ca-carbon/issues/8",
    "created_at": "2026-10-28T02:52:58Z",
    "comments": 2,
    "user": {
      "login": "alexsanderalri",
      "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
    },
    "labels": [
      {
        "id": 12734494914,
        "name": "bug"
      }
    ],
    "body": "### Description\nIn the Advanced Power Menu (global actions dialog):\n* The **Reboot to Recovery** icon and **Flight Mode** (Airplane mode) icon do not match the visual design language of the rest of the buttons.\n* They are rendered noticeably smaller, lack the standard circular background framing (`sec_power_menu_icon_background`), and use inconsistent icon colors compared to Power Off and Restart.\n\n### Technical Context & Affected Components\n* `SystemUI.apk` / `framework-res.apk` global actions layout and drawables.\n* Power menu custom items injected for recovery reboot.\n* Needs vector drawables with proper padding, bounding circles, and One UI 9 theme tinting."
  },
  {
    "id": 6071652816,
    "number": 7,
    "title": "feat(settings): Enable AI-powered semantic search in Settings app (SecSettingsIntelligence)",
    "state": "closed",
    "html_url": "https://github.com/alrigroup/un1ca-carbon/issues/7",
    "created_at": "2026-10-28T02:52:52Z",
    "comments": 3,
    "user": {
      "login": "alexsanderalri",
      "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
    },
    "labels": [
      {
        "id": 12734494924,
        "name": "enhancement"
      }
    ],
    "body": "### Description\nIn current builds, the search feature inside the Settings application uses standard keyword string matching rather than the AI-powered semantic search available on newer One UI generations (such as the Galaxy S26 series). Users requested enabling AI search in v1.2.\n\n### Technical Context & Affected Components\n* `SecSettingsIntelligence.apk`: Responsible for search indexing and natural language parsing.\n* `SamsungAiCore.apk` and on-device embedding providers: Requires hooking into local semantic search embeddings.\n* Feature flags in `SecSettings` enabling the AI search bar provider."
  },
  {
    "id": 6071647200,
    "number": 6,
    "title": "feat(bootanim): Add authentic One UI stock boot animation option to Carbon Settings switcher",
    "state": "closed",
    "html_url": "https://github.com/alrigroup/un1ca-carbon/issues/6",
    "created_at": "2026-10-28T02:52:21Z",
    "comments": 3,
    "user": {
      "login": "alexsanderalri",
      "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
    },
    "labels": [
      {
        "id": 12734494924,
        "name": "enhancement"
      }
    ],
    "body": "### Description\nCurrently, the boot animation switcher in **Settings > UN1CA Carbon Settings** toggles between the custom **UN1CA Carbon** animation and the **AOSP/Rezoss** animation. Users requested the addition of an option for the original, authentic Samsung One UI boot animation.\n\n### Technical Context & Affected Components\n* `vendors_rezoss/mods_rezoss/system/etc/unica/rezoss_bootanimation.sh` (handles dynamic switching).\n* `branding_settings/SecSettings.apk` -> `BootAnimationPreferenceController.smali` and preference entry arrays.\n* Requires restoring or linking stock `/system/media/bootsamsung.qmg` and `bootsamsungloop.qmg` and allowing the daemon script to fallback to Samsung's native `bootanimation` binary or QMG player when the `stock` profile is active."
  },
  {
    "id": 6071645975,
    "number": 5,
    "title": "fix(ui): Remove unsupported Privacy Display option from Settings and Quick Settings panel",
    "state": "closed",
    "html_url": "https://github.com/alrigroup/un1ca-carbon/issues/5",
    "created_at": "2026-10-28T02:52:14Z",
    "comments": 2,
    "user": {
      "login": "alexsanderalri",
      "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
    },
    "labels": [
      {
        "id": 12734494914,
        "name": "bug"
      }
    ],
    "body": "### Description\nThe **Privacy Display** option is currently visible in the Settings app (under Display) and as a tile in the Quick Settings dropdown panel. Because the Galaxy S23 hardware lacks specialized privacy-angle polarization display hardware, the toggle has no effect and causes user confusion.\n\n### Technical Context & Affected Files\n* `SecSettings.apk` -> `res/xml/sec_display_settings.xml` (remove or conditionally hide the preference).\n* `SystemUI.apk` -> Quick Settings tile list (`default_tiles` in `frameworks/base/packages/SystemUI` resources).\n* Floating Feature definition: Ensure privacy display hardware flag is set to `false` for `dm1q`."
  },
  {
    "id": 6071644291,
    "number": 4,
    "title": "feat(ai): Port and integrate Samsung Now Brief (Now Bar) feature in v1.3",
    "state": "closed",
    "html_url": "https://github.com/alrigroup/un1ca-carbon/issues/4",
    "created_at": "2026-10-28T02:52:04Z",
    "comments": 2,
    "user": {
      "login": "alexsanderalri",
      "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
    },
    "labels": [
      {
        "id": 12734494924,
        "name": "enhancement"
      }
    ],
    "body": "### Description\nThe current UN1CA Carbon release lacks the **Now Brief** (Now Bar / contextual brief card) feature found on newer One UI builds. Users requested this feature to be included in v1.2.\n\n### Technical Context & Requirements\n* **Components:** `SecSmartSuggestions.apk`, `AODService`, and SystemUI notification keyguard expansion.\n* Requires enabling the corresponding Samsung Floating Feature flag (`SEC_FLOATING_FEATURE_COMMON_CONFIG_NOW_BRIEF` or similar) and bundling the requisite neural brief background services and smali hooks in framework."
  },
  {
    "id": 6071639859,
    "number": 3,
    "title": "feat(camera): Port Galaxy S26 camera post-processing pipeline to resolve noise, haziness, and color grading",
    "state": "closed",
    "html_url": "https://github.com/alrigroup/un1ca-carbon/issues/3",
    "created_at": "2026-10-28T02:51:39Z",
    "comments": 3,
    "user": {
      "login": "alexsanderalri",
      "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
    },
    "labels": [
      {
        "id": 12734494924,
        "name": "enhancement"
      }
    ],
    "body": "### Description\nCamera image processing in the current build exhibits significant chromatic and luminance noise, washed-out/dull color rendition, and noticeable haziness/fogging in day and low-light shots. Since the Galaxy S26 base model utilizes essentially the same 50MP primary sensor hardware (Samsung ISOCELL GN3 family), users requested backporting the enhanced Galaxy S26 camera tuning algorithms and post-processing pipeline into UN1CA Carbon v1.2.\n\n### Technical Context & Affected Components\n* **Hardware:** Galaxy S23 Base (`SM-S911B` / `dm1q`) with Samsung `S5KGN3` 50MP main wide sensor and Sony `IMX564` ultra-wide sensor.\n* **Libraries:** `/vendor/lib64/libcamera_algo.so`, `libchromatix_*.so`, and Snapdragon 8 Gen 2 ISP tuning XMLs.\n* **Application:** `SamsungCamera.apk` smali post-processing pipelines and multi-frame noise reduction (MFNR) modules.\n\n### Proposed Roadmap & Implementation Plan\n1. Extract ISP tuning parameters, noise profile matrices, and ISP chromatic aberration tables from S26 base firmware.\n2. Port S26 camera algorithms while maintaining Qualcomm Snapdragon 8 Gen 2 ISP compatibility.\n3. Update `SamsungCamera.apk` feature flags to activate updated HDR/denoise pipelines."
  },
  {
    "id": 6071638327,
    "number": 2,
    "title": "fix(settings): Persistent unremovable red notification badge on Display Settings",
    "state": "closed",
    "html_url": "https://github.com/alrigroup/un1ca-carbon/issues/2",
    "created_at": "2026-10-28T02:51:30Z",
    "comments": 2,
    "user": {
      "login": "alexsanderalri",
      "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
    },
    "labels": [
      {
        "id": 12734494914,
        "name": "bug"
      }
    ],
    "body": "### Description\nIn the main screen of the Samsung Settings app (`SecSettings.apk`), the **Display** category menu item permanently displays a red notification dot (badge) that never disappears, even after entering the menu and viewing every option.\n\n### Technical Context & Root Cause\n* Samsung's `SecSettings` dynamically checks for unviewed / new feature flags (e.g. `pref_key_visited` or badge controllers).\n* One or more features injected into `sec_display_settings.xml` (such as newly added display transparency sliders, refresh rate controllers, or the non-functional Privacy Display toggle) lack initialization logic to mark the badge as read upon opening the preference screen.\n\n### Proposed Remediation\n1. Inspect `SecDisplaySettings.smali` and associated controllers in `com.samsung.android.settings.display.controller` to identify which specific preference key is triggering the badge.\n2. Ensure badge state is marked as visited or suppress the unneeded new-feature badge attribute in XML."
  }
];

export const FALLBACK_COMMENTS_BY_NUMBER = {
  "17": [
    {
      "id": 7562488010,
      "created_at": "2026-12-09T19:02:23Z",
      "body": "Thanks a lot for the extremely detailed report, @Io2349io — and for taking the time to gather all the diagnostics. 🙏\n\nThe `getprop`, `dumpsys display`, DRM Info output and the `log.txt` were exactly what we needed. They make it clear that this is not a missing blob or a hardware limitation, but a framework/property wiring issue:\n\n- `mSupportedHdrTypes=[2, 3, 4]` and `supportedColorModes=[0, 7, 9]` confirm the panel/HWC path advertises HDR10/HLG/HDR10+ and wide color correctly.\n- The vendor HDR/calibration stack (`libhdr10plus.so`, `libhdr_tm.so`, `libhdrdynamic.so`, `libsdmcore.so`, `qdcm_calib_data_DM1_*.json`) is intact.\n- Yet Wide Color Gamut still reports `false` and `hdrSdrRatio` stays pinned at `1.0`, so tone mapping never engages.\n- The missing `SEC_FLOATING_FEATURE_MMFW_SUPPORT_HDR10_PLUS`, `SEC_FLOATING_FEATURE_LCD_SUPPORT_HDR10_PLUS` and `SEC_FLOATING_FEATURE_CAMERA_SUPPORT_HDR10_PLUS` entries in `/system/etc/floating_feature.xml` strongly point to why the One UI 9.0 / Android 17 framework doesn't enable the HDR10+ pipeline.\n\nWe've triaged this and it's now tracked as a bug for **UN1CA Carbon**. We're planning to address the behavior in the **next version**, covering:\n\n- restoring the missing `HDR10_PLUS` floating-feature flags so SurfaceFlinger/HWC and the camera engage the HDR10+ path;\n- making Wide Color Gamut report correctly (`true`) and letting `hdrSdrRatio`/tone mapping track Rec.2020 10-bit content during playback and recording;\n- validating both HDR10+ video recording (preview + saved file) and HDR10+/HLG playback.\n\nThanks again for the thorough write-up — reports like this make the fix much faster.",
      "user": {
        "login": "alexsanderalri",
        "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
      }
    },
    {
      "id": 7565949764,
      "created_at": "2026-12-09T21:11:02Z",
      "body": "I can give the libraries for the old HDR 2023 engine(Samsung Removed some hdr steps on photos and videos). Thx for reading and trying to fix the hdr bug 🙏",
      "user": {
        "login": "Io2349io",
        "avatar_url": "https://avatars.githubusercontent.com/u/210281793?v=4"
      }
    },
    {
      "id": 7589632829,
      "created_at": "2026-12-10T14:39:48Z",
      "body": "of course, send me on telegram https://t.me/alexsanderalri plesae",
      "user": {
        "login": "alexsanderalri",
        "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
      }
    }
  ],
  "16": [
    {
      "id": 6932807367,
      "created_at": "2026-11-16T23:42:02Z",
      "body": "Thank you for the thorough bug report and log traces. Both critical issues reported have been pinpointed, resolved, and released in the **UN1CA Carbon IX v1.2.1 Hotfix**:\n\n### 🛠️ Root Causes & Fixes Applied in v1.2.1:\n1. **SystemUI Crash Loop & Quick Settings Edit Crash (PrivacyDisplay NPE):**\n   * **Root Cause:** When the Privacy Display red-dot badge removal patch was refactored in v1.2, the null-pointer guard in `WindowManagerService` (`services.jar`) was inadvertently omitted. Because the Galaxy S23 Base (`dm1q`) lacks physical Privacy Display hardware, `mPrivacyDisplayController` is null. Calling `getClass()` on it triggered a server-side `NullPointerException` over Binder whenever `ScreenPrivacyDetailViewModel` / `TilesAvailabilityInteractor` enumerated QS tiles during boot and edit mode, triggering Android RescueParty reboot loops.\n   * **Fix:** Restored `0001-Guard-null-Privacy-Display-controller.patch` in `services.jar`. `getPrivacyDisplayCustomAppList(I)` now returns an empty `ArrayList` safely when `mPrivacyDisplayController` is null, `requestPrivacyDisplayEnable` restores Binder identity without invoking a null controller, and `setAppPolicy` returns early. Red-dot badge remains 100% eliminated.\n\n2. **Stock Camera Crash on Launch (`UnsupportedOperationException: Cannot create AudioRecord`):**\n   * **Root Cause:** When `CscFeature_Camera_CamcorderDoNotPauseMusic = TRUE` was active or concurrent audio was busy, `AudioRecord$Builder.build()` threw `UnsupportedOperationException`, which escaped the original `catch (IllegalArgumentException)` block in `com.samsung.android.speech.AudioTask`.\n   * **Fix:** Added `0006-Guard-AudioTask-AudioRecord-concurrent-capture.patch` in `framework.jar` wrapping the builder in a generalized exception handler. The voice-command module degrades gracefully without killing `com.sec.android.app.camera` when background music or concurrent audio capture is restricted.\n\n---\n\n### 📦 Official Hotfix v1.2.1 Release:\nThe hotfix release is live with verified builds, SLSA v2 manifest, and forensic logs:\n👉 **Official Release:** [UN1CA Carbon IX v1.2.1 Release Notes & Downloads](https://github.com/alrigroup/un1ca-carbon/releases/tag/IX-v1.2.1)\n👉 **Direct ZIP Download:** [UN1CA_Carbon_IX_1.2.1_dm1q_GZIF.zip](https://drive.google.com/file/d/1uz2626y9vmr4lhf3B3-ja9JbFrRYWu69/view?usp=drive_link)\n👉 **Package Checksum (SHA-256):** `6c5298303896cccb3eabf9676d67fb8bbed584703d9ae4dfb774ca0b8c45ead3`",
      "user": {
        "login": "alexsanderalri",
        "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
      }
    }
  ],
  "15": [
    {
      "id": 6881068398,
      "created_at": "2026-11-14T16:58:17Z",
      "body": "Hello @qxzeria,\n\nThank you again for opening Issue #15 and sharing the comprehensive dmesg and logcat reports regarding binder thread pool saturation, Freecess UFZ throttling, and the `PermissionController` `ActivityNotFoundException` related to Health Connect!\n\nYour logs are extremely helpful for tuning the scheduler parameters and framework scheduling under heavy multitasking workloads on the S23 (`dm1q`). We are actively reviewing these binder and intent routing bottlenecks for our upcoming pipeline adjustments.\n\nYour dedication and detailed bug hunting are greatly appreciated by the whole team!",
      "user": {
        "login": "alexsanderalri",
        "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
      }
    },
    {
      "id": 6906765721,
      "created_at": "2026-11-16T03:51:04Z",
      "body": "Resolved in UN1CA Carbon IX v1.2 release via commit ba4dbc8 (aligned Qualcomm WALT scheduler topology, resolving binder starvation, UFZ freezes, and delivering 5ms frame pacing).",
      "user": {
        "login": "alexsanderalri",
        "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
      }
    }
  ],
  "14": [
    {
      "id": 6870209103,
      "created_at": "2026-11-14T02:28:30Z",
      "body": "I realized I forgot to include these additional crash details earlier, so I wanted to share them as an extra reference in case they help with the investigation. \n\n#1 (tombstone_00 - android.hardware.audio.service_64):\n\n terminating with uncaught exception of type St13runtime_error: error in init audio route and audio mixer\n\nAffected Module: /vendor/lib64/libar-pal.so (ResourceManager::ResourceManager) and Qualcomm PAL (Platform Audio Layer) libraries.\n\nThe audio service fails to initialize hardware audio routes or the audio mixer during startup. This typically happens when audio configuration files under /vendor/etc/ (such as audio_policy_configuration.xml, mixer_paths.xml, etc.) are missing, corrupted, or incompatible with the binary files (libar-pal.so, audio.primary.kalama.so). This is frequently triggered by a mismatch between the vendor and system partitions in custom kernel (GoRhanHee-Kernel) builds or custom ROM modifications.\n\n#2 (tombstone_01 - samsungpowersoundplay):\n\nSignal 11 (SIGSEGV), code 1 (SEGV_MAPERR), fault addr 0x0000000000000000 (Null pointer dereference)\n\nAffected Modules: /system/lib64/libaudioclient.so (AudioTrack::setParameters) and /system/bin/samsungpowersoundplay.\n\nWhile attempting to play the boot sound (stv_boot_sound / IAMF format boot audio), the process tries to assign parameters via AudioTrack. However, because the core audio service (audio.service_64) has already crashed and failed to initialize the audio hardware, the AudioTrack object returns an invalid/null pointer, causing a memory access violation (SIGSEGV) and terminating the process.\n\nI suggest to investigate Syntax errors or missing tags within audio configuration files under /vendor/etc/ or /odm/etc/ (audio_policy_configuration.xml, audio_effects.xml, mixer_paths.xml) that will trigger a crash in libar-pal.so's ResourceManager class.\nAlso we can restore the original stock audio libraries and audio_policy_configuration.xml from the stock vendor image into /vendor/etc/\n\n\nP.S. Also, tinkering with the GoRhanHee kernel on this project can be quite painful—maybe switching to another kernel for testing or optimizing the drivers in a future v1.3 release could make things smoother!",
      "user": {
        "login": "qxzeria",
        "avatar_url": "https://avatars.githubusercontent.com/u/195557452?v=4"
      }
    },
    {
      "id": 6881068124,
      "created_at": "2026-11-14T16:58:16Z",
      "body": "Hello @qxzeria,\n\nThank you very much for reporting Issue #14 and providing the detailed tombstone dumps regarding the `android.hardware.audio.service_64` crash (`SIGABRT` / `std::runtime_error` in `pal_get_param` / `ResourceManager`)! \n\nWe have just updated our baseline kernel package in UN1CA Carbon IX v1.2 to **GoRhanHee v2026.11.02 (Linux 5.15.220)**, which incorporates updated audio PAL alignments and synchronized DLKM modules (`vendor_dlkm` / `system_dlkm`) for the `kalama` platform. \n\nThanks again for your continuous and invaluable contributions as our daily-driver tester!",
      "user": {
        "login": "alexsanderalri",
        "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
      }
    },
    {
      "id": 6906765142,
      "created_at": "2026-11-16T03:51:02Z",
      "body": "Resolved in UN1CA Carbon IX v1.2 release via commit 05c72a0 (stabilized audio HAL mixer paths, PAL routing, and SoundAlive 2025 profile).",
      "user": {
        "login": "alexsanderalri",
        "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
      }
    }
  ],
  "13": [
    {
      "id": 6784419856,
      "created_at": "2026-11-11T01:37:25Z",
      "body": "Hi @iCowboyz,\n\nFirst, apologies for the delay in getting back to you — we've had a very heavy workload over the past few weeks!\n\nUnfortunately, we have bad news regarding your device's situation:\n\n1. **Bootloader Unlock Policy after Bit 8:**  \n   Samsung permanently restricted and disabled new bootloader unlocks on official stock firmwares starting from **Bit 9 and Bit A**. The OEM unlocking toggle is completely removed by Samsung in these revisions.\n\n2. **How others run Bit A (One UI 9):**  \n   The only users who can run Bit A custom ROMs (like UN1CA Carbon) are those who **unlocked their bootloader while still on Bit 8 or earlier**, and then upgraded to Bit A using a specially modified/patched Odin package (with a patched bootloader) designed to keep the bootloader unlocked across the transition.\n\n3. **Your Current Situation:**  \n   Since your device is on pure official stock **Bit A** (`S911BXXSAFZI1`) with a locked bootloader, and Samsung's hardware eFuses strictly forbid downgrading back to Bit 8 (`Fused A > Binary 8`), **it is currently impossible to unlock the bootloader on your device**.\n\nPlease beware of any paid services or tools claiming to unlock Bit A stock devices or downgrade bootloaders — there is currently no known exploit or method to bypass this hardware lock. We're very sorry we couldn't bring better news!",
      "user": {
        "login": "alexsanderalri",
        "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
      }
    },
    {
      "id": 6784449278,
      "created_at": "2026-11-11T01:39:16Z",
      "body": "As a side note: if your primary goal is gaining root privileges (e.g. KernelSU or similar), there are occasional temporary root / tethered exploit tools being researched that leverage kernel/userspace vulnerabilities directly on specific stock firmware builds without an unlocked bootloader.\n\nWe don't maintain or track those specific exploits ourselves, but we recommend checking specialized reverse-engineering / Android security communities (such as dedicated Telegram research channels and specialized XDA threads) to see if an exploit exists for your exact patch level.",
      "user": {
        "login": "alexsanderalri",
        "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
      }
    },
    {
      "id": 6906764639,
      "created_at": "2026-11-16T03:50:59Z",
      "body": "Resolved in UN1CA Carbon IX v1.2 release via commit ba4dbc8 (upstreamed GoRhanHee kernel to Linux 5.15.220 with KernelSU-Next build 33452, SuSFS v2.3.0, and NoMount v2.2.0).",
      "user": {
        "login": "alexsanderalri",
        "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
      }
    }
  ],
  "12": [
    {
      "id": 6496402578,
      "created_at": "2026-10-29T12:15:55Z",
      "body": "Thank you for the detailed report and screenshots, @qxzeria!\n\nWe have officially mapped this bug into our internal **v1.2 engineering roadmap**:\n1. **Tone Mapping Failure:** The HDR10+ / LOG gamma transfer function curve mismatch on the Qualcomm Spectra ISP for the ISOCELL S5KGN3 sensor under One UI 9 SDK.\n2. **Abnormal ISO 6400 Lock:** Auto-exposure algorithm over-amplifying sensor gain instead of balancing shutter speed in HDR video modes.\n\nAlso noted regarding your username attribution: all credits and acknowledgements in the project documentation, release notes, and XDA thread will be attributed directly to **@qxzeria** (for both this HDR issue and the earlier `imsservice` alarm loop discovery)! 🚀",
      "user": {
        "login": "alexsanderalri",
        "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
      }
    },
    {
      "id": 6503242368,
      "created_at": "2026-10-29T17:05:56Z",
      "body": "Resolved in commit `78fa9f6` on branch `dev-carbon-ix-v1.2`:\n- Aligned 60FPS camcorder modes on S23 Base (ISOCELL S5KGN3) to standard 8-bit multi-frame HDR (`hdr10=\"false\"` at 60fps), resolving the Qualcomm Spectra ISP PQ tone mapping desaturation failure and eliminating the abnormal ISO 6400 ceiling lock.\n- 10-bit HDR10+ recording remains enabled and functional at native 30fps and 24fps modes.",
      "user": {
        "login": "alexsanderalri",
        "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
      }
    },
    {
      "id": 6546056218,
      "created_at": "2026-10-31T16:26:35Z",
      "body": "Milestone Update: This fix has been staged and committed to branch `dev-carbon-ix-v1.3` for the official upcoming **UN1CA Carbon IX v1.3** release! 🚀",
      "user": {
        "login": "alexsanderalri",
        "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
      }
    },
    {
      "id": 6560450798,
      "created_at": "2026-11-01T16:09:19Z",
      "body": "Thanks a lot for staging and committing the fix! 🚀\n\nTake your time with the 1.3 release—no need to rush, quality and stability should definitely come first. I've really adopted and been enjoying this project, and I've noted down a few various bugs along the way, especially on HAL, ISP and kernel drivers, unfortunately. I'd be happy to help fix them and assist in stabilizing everything for the official 1.3 release. \n\nLet me know how you'd like to proceed or if you need me to open any specific issues/PRs!",
      "user": {
        "login": "qxzeria",
        "avatar_url": "https://avatars.githubusercontent.com/u/195557452?v=4"
      }
    },
    {
      "id": 6906764160,
      "created_at": "2026-11-16T03:50:57Z",
      "body": "Resolved in UN1CA Carbon IX v1.2 release via commit 78fa9f6 and 908b4b7 (aligned 60FPS camcorder to 8-bit multi-frame HDR to eliminate tone-mapping collapse and ISO ceiling lock).",
      "user": {
        "login": "alexsanderalri",
        "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
      }
    }
  ],
  "11": [
    {
      "id": 6503323952,
      "created_at": "2026-10-29T17:09:30Z",
      "body": "Resolved in commit `42d1cb1` on branch `dev-carbon-ix-v1.2`:\n- Throttled unprovisioned IMS carrier switch loops by setting `persist.radio.imsserviceswitch=false` and `ro.telephony.ims.alarm_throttle=true` in init.\n- Injected framework CSC hook `CscFeature_IMS_EnableAutoRetry = FALSE` to eliminate recurring `imsservice.alarmmanager` alarm triggers.\n- Revoked `ACTIVITY_RECOGNITION` and `BODY_SENSORS` permissions from `SamsungDeviceHealthManagerService` (`sdhms`), stopping 24/7 background sensor hub polling during sleep while preserving core battery health regulation.\n- Special thanks to @qxzeria for the forensic BetterBatteryStats reporting and logcat tracing!",
      "user": {
        "login": "alexsanderalri",
        "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
      }
    },
    {
      "id": 6546056018,
      "created_at": "2026-10-31T16:26:34Z",
      "body": "Milestone Update: This fix has been staged and committed to branch `dev-carbon-ix-v1.3` for the official upcoming **UN1CA Carbon IX v1.3** release! 🚀",
      "user": {
        "login": "alexsanderalri",
        "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
      }
    }
  ],
  "10": [
    {
      "id": 6545329566,
      "created_at": "2026-10-31T15:22:13Z",
      "body": "Resolved in commit `6f6c1e9` on branch `dev-carbon-ix-v1.2`:\n- Root Cause Identified: `core_unica/mods/deknox/customize.sh` was unconditionally overwriting `/system/bin/apexd` and `/system/bin/gsid` with legacy Android 36 (Android 16) binaries from an older device (`a73xqxx`). The outdated daemon failed to parse and activate staged Android 17 (SDK 37) APEX sessions during reboot, triggering a silent rollback to preinstalled factory modules.\n- Fix Applied: Prevented overwriting `apexd`, `gsid`, and `service.incremental.so` on `dm*q` devices, retaining the genuine native Android 17 APEX daemon from the base firmware. Google Play System Updates will now verify and mount persistently across reboots.",
      "user": {
        "login": "alexsanderalri",
        "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
      }
    },
    {
      "id": 6546055764,
      "created_at": "2026-10-31T16:26:33Z",
      "body": "Milestone Update: This fix has been staged and committed to branch `dev-carbon-ix-v1.3` for the official upcoming **UN1CA Carbon IX v1.3** release! 🚀",
      "user": {
        "login": "alexsanderalri",
        "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
      }
    }
  ],
  "8": [
    {
      "id": 6483675393,
      "created_at": "2026-10-28T23:43:57Z",
      "body": "Resolved in commit `6a764bc` on branch `dev-carbon-ix-v1.2`:\n- Injected 60dp circular layered drawables with centered 28dp white vectors (`sec_globalactions_icon_airplane` and `sec_globalactions_icon_recovery`).\n- Updated `RezossPowerMenuStrategy.smali` to dynamically resolve icons at runtime via `getIdentifier()`.\n- Visual size, circular framing, and color contrast now 100% align with Samsung One UI 9 native power menu actions.",
      "user": {
        "login": "alexsanderalri",
        "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
      }
    },
    {
      "id": 6546055306,
      "created_at": "2026-10-31T16:26:30Z",
      "body": "Milestone Update: This fix has been staged and committed to branch `dev-carbon-ix-v1.3` for the official upcoming **UN1CA Carbon IX v1.3** release! 🚀",
      "user": {
        "login": "alexsanderalri",
        "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
      }
    }
  ],
  "7": [
    {
      "id": 6545373215,
      "created_at": "2026-10-31T15:26:10Z",
      "body": "Resolved in commit `0c04f43` on branch `dev-carbon-ix-v1.2`:\n- Integrated `MediaSearch.apk`, `SemanticSearchCore.apk`, and TFLite neural models (`dec_adaptor`, `dec_event`, `enc_image`, `enc_text`).\n- Ingested multi-language semantic embeddings into `SecSettingsIntelligence.apk` and patched `Rune.smali` for 400-dimension vector natural language search.\n- Activated `SEC_FLOATING_FEATURE_MSCH_SUPPORT_NLSEARCH = TRUE` to enable on-device natural language AI search in the Settings app.",
      "user": {
        "login": "alexsanderalri",
        "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
      }
    },
    {
      "id": 6546055102,
      "created_at": "2026-10-31T16:26:29Z",
      "body": "Milestone Update: This fix has been staged and committed to branch `dev-carbon-ix-v1.3` for the official upcoming **UN1CA Carbon IX v1.3** release! 🚀",
      "user": {
        "login": "alexsanderalri",
        "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
      }
    },
    {
      "id": 6906763693,
      "created_at": "2026-11-16T03:50:55Z",
      "body": "Resolved in UN1CA Carbon IX v1.2 release via commit 308cdc2 (integrated MediaSearch, SemanticSearchCore, and 400-dimension neural embeddings in SecSettingsIntelligence).",
      "user": {
        "login": "alexsanderalri",
        "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
      }
    }
  ],
  "6": [
    {
      "id": 6508277583,
      "created_at": "2026-10-29T21:03:51Z",
      "body": "Resolved in commit `b534ae6` on branch `dev-carbon-ix-v1.2`:\n- Added official Samsung One UI boot animation package (`bootanimation_samsung.zip` at 1080x2340 30fps) with the luminous Samsung wordmark fade-in and breathing loop.\n- Expanded `BootAnimationPreferenceController.smali` in SecSettings to 3 choices:\n  1. `UN1CA Carbon` (`carbon`)\n  2. `Samsung One UI (Stock)` (`stock`)\n  3. `Android 17 (AOSP)` (`rezoss`)\n- Updated `rezoss_bootanimation.sh` runtime switcher to seamlessly activate the stock Samsung animation on request.",
      "user": {
        "login": "alexsanderalri",
        "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
      }
    },
    {
      "id": 6546054890,
      "created_at": "2026-10-31T16:26:28Z",
      "body": "Milestone Update: This fix has been staged and committed to branch `dev-carbon-ix-v1.3` for the official upcoming **UN1CA Carbon IX v1.3** release! 🚀",
      "user": {
        "login": "alexsanderalri",
        "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
      }
    },
    {
      "id": 6906763217,
      "created_at": "2026-11-16T03:50:53Z",
      "body": "Resolved in UN1CA Carbon IX v1.2 release via commit 7aff32a (integrated authentic Samsung One UI shining wordmark and pulse loop bootanimation as selectable option in Carbon Settings).",
      "user": {
        "login": "alexsanderalri",
        "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
      }
    }
  ],
  "5": [
    {
      "id": 6467419671,
      "created_at": "2026-10-28T11:08:45Z",
      "body": "Resolved in commit `9a23964` on `dev-carbon-ix-v1.2`:\n- Completely removed all Privacy Display emulation overlays and Quick Settings tile hooks from `SystemUI.apk`.\n- Removed Privacy Display toggle from `SecSettings.apk`.",
      "user": {
        "login": "alexsanderalri",
        "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
      }
    },
    {
      "id": 6546054671,
      "created_at": "2026-10-31T16:26:27Z",
      "body": "Milestone Update: This fix has been staged and committed to branch `dev-carbon-ix-v1.3` for the official upcoming **UN1CA Carbon IX v1.3** release! 🚀",
      "user": {
        "login": "alexsanderalri",
        "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
      }
    }
  ],
  "4": [
    {
      "id": 6545373010,
      "created_at": "2026-10-31T15:26:09Z",
      "body": "Resolved in commit `0c04f43` on branch `dev-carbon-ix-v1.2`:\n- Bundled `Moments.apk` along with default permissions and sysconfig.\n- Activated Floating Features: `SEC_FLOATING_FEATURE_COMMON_CONFIG_AI_VERSION = 20253`, `SEC_FLOATING_FEATURE_FRAMEWORK_SUPPORT_PERSONALIZED_DATA_CORE = TRUE`, and `SEC_FLOATING_FEATURE_FRAMEWORK_SUPPORT_AI_BRIEF_FOR_UT = TRUE`.\n- Now Brief cards and lockscreen summaries will now be fully operational on One UI 9.",
      "user": {
        "login": "alexsanderalri",
        "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
      }
    },
    {
      "id": 6546054470,
      "created_at": "2026-10-31T16:26:25Z",
      "body": "Milestone Update: This fix has been staged and committed to branch `dev-carbon-ix-v1.3` for the official upcoming **UN1CA Carbon IX v1.3** release! 🚀",
      "user": {
        "login": "alexsanderalri",
        "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
      }
    }
  ],
  "3": [
    {
      "id": 6503241853,
      "created_at": "2026-10-29T17:05:55Z",
      "body": "Resolved in commit `78fa9f6` on branch `dev-carbon-ix-v1.2`:\n- Unlocked 4K 120 FPS (`BACK_CAMCORDER_RESOLUTION_FEATURE_MAP_3840X2160_120FPS`) in Pro Video and Slow Motion.\n- Enabled continuous background audio playback while recording (`CscFeature_Camera_CamcorderDoNotPauseMusic = TRUE`).\n- Enabled superfine JPEG compression quality (`CscFeature_Camera_DefaultQuality = superfine`).\n- Enabled camera activation during voice calls (`CscFeature_Camera_EnableCameraDuringCall = TRUE`).",
      "user": {
        "login": "alexsanderalri",
        "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
      }
    },
    {
      "id": 6546054252,
      "created_at": "2026-10-31T16:26:24Z",
      "body": "Milestone Update: This fix has been staged and committed to branch `dev-carbon-ix-v1.3` for the official upcoming **UN1CA Carbon IX v1.3** release! 🚀",
      "user": {
        "login": "alexsanderalri",
        "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
      }
    },
    {
      "id": 6906762794,
      "created_at": "2026-11-16T03:50:51Z",
      "body": "Resolved in UN1CA Carbon IX v1.2 release via commit 78fa9f6 and 908b4b7 (unlocked 4K 120 FPS Pro Video, superfine JPEG compression, continuous background audio, and preserved HDR10+/LOG toggles).",
      "user": {
        "login": "alexsanderalri",
        "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
      }
    }
  ],
  "2": [
    {
      "id": 6467419136,
      "created_at": "2026-10-28T11:08:43Z",
      "body": "Resolved in commit `9a23964` on `dev-carbon-ix-v1.2`:\n- Purged Rezoss Privacy Display smali injection patches from SecSettings.\n- Removed `privacy_display` preferences and `pd_inset` from `sec_display_settings.xml`.\n- Enforced `SEC_FLOATING_FEATURE_LCD_CONFIG_PRIVACY_DISPLAY=0`.\n- Cleaned badge layout on `top_level_display` in `sec_top_level_settings.xml`.",
      "user": {
        "login": "alexsanderalri",
        "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
      }
    },
    {
      "id": 6546054022,
      "created_at": "2026-10-31T16:26:23Z",
      "body": "Milestone Update: This fix has been staged and committed to branch `dev-carbon-ix-v1.3` for the official upcoming **UN1CA Carbon IX v1.3** release! 🚀",
      "user": {
        "login": "alexsanderalri",
        "avatar_url": "https://avatars.githubusercontent.com/u/263267091?v=4"
      }
    }
  ]
};
