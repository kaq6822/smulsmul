---
title: Privacy Policy
type: privacy
effectiveDate: 2026-12-31
---

This Privacy Policy applies to **ColorWalk** (the "App"), a mobile application provided free of charge (with in-app advertising) by **smulsmul** (Representative: Beomjun Kang; the "Service Provider"). The Service Provider values your privacy and complies with applicable data protection laws.

## 1. Information we collect

The App can be used **without creating an account**, and we do not ask for or collect directly identifying information such as your name, email address, or phone number.

The following information may be collected automatically when you download and use the App:

| Category | Items | Purpose |
|---|---|---|
| Device and environment | Operating system and version, device brand and model, platform, language setting, app version, app store, approximate region such as country and area | Service delivery, usage analytics |
| Usage data | Screens visited, date and time of visits, time spent on each screen, total time spent in the App, records of feature use such as adding photos and saving memos (color name, color similarity, memo length, and the photo number assigned by the App; not the contents of photos or memos) | Usage analytics, service improvement |
| Diagnostics | Crash logs, stack traces, device state at the time of a crash | Bug fixing, stability improvement |
| Identifiers | App Instance ID, Firebase installation ID, and similar random identifiers generated per app installation | Deduplicating statistics, reproducing errors |
| Advertising identifiers | Android Advertising ID (AAID), iOS Identifier for Advertisers (IDFA) | Serving ads and measuring their performance (see Section 4) |
| Map requests | IP address, addresses of the map tiles for the area shown on screen, time of the request, app and device request information (such as User-Agent) | Displaying the map (only when you open the map in the App; see Section 3) |
| Demographics and interests | Age range, gender, and interest categories estimated by Google | Audience analysis, service improvement (see Section 4) |

### About IP addresses

Your IP address is transmitted to third-party services when the App connects to the internet, but Google Analytics **does not log or store IP addresses.** In Google Analytics they are used only momentarily to infer approximate country- or region-level location, and are then discarded.

This applies to Google Analytics only. How the advertising service (Google AdMob) and the map service (OpenFreeMap) handle IP addresses is governed by their own policies; the map service is described in Section 3.

### Location information

The App includes a **photo map** that lets you revisit where your photos were taken (from version 1.5.0). Location used for this feature is handled as follows:

- Saving locations is **off by default**. The App requests location permission only when you turn on "Save photo locations" yourself.
- While it is on, the App checks your location once when you take a photo in the App (coordinates calculated by your device using GPS, Wi-Fi, cell towers, and similar signals, or, if that fails, a location from the last 5 minutes) and saves it with that photo. The App does not check your location when you are not using it and does not request background location permission.
- Photo locations and routes are **stored only on your device** (see Section 2 for device backups). The Service Provider does not receive them, and the App does not pass these coordinates to its analytics, crash reporting, or advertising services.
- All other features of the App keep working if you decline the permission or leave this setting off. Turning this setting off or revoking the permission does not delete locations already saved; you can delete them as described in Section 6.

Separately, the approximate country- and region-level information described above is used for aggregate usage statistics and ad delivery. If you grant location permission, Google's advertising service may use your device's approximate location to serve ads.

### Nature of the identifiers

These identifiers are **pseudonymous** — they are not linked to directly identifying information such as your name, email address, or phone number. However, because they distinguish individual app installations or devices, they are not fully anonymous, and the Service Provider treats them with the same care as personal information. If you reset your advertising identifier in your device settings, the app instance identifier is reset along with it.

## 2. Information processed on your device

- Photos and daily records you capture or select are **stored only on your device** (see below for device backups). They are never uploaded to the Service Provider's servers or shared externally.
- **Photos chosen from your gallery**: While "Save photo locations" is on, the App reads the location written in a JPEG photo and saves it with that photo's record in the App. While it is off, that location is not saved. The time the photo was taken is saved with its record regardless of this setting. In either case, the GPS location written in the file is removed from the JPEG copy the App keeps. Other formats such as PNG and damaged files are stored as they are, so if the original contained a location, the copy on your device may still contain it. The original in your gallery is not changed.
- **Google Timeline file**: You can choose a Google Timeline file that you exported yourself to fill in locations for photos that have none. This works even when "Save photo locations" is off. The App reads the file only on your device, saves only the locations of your photos and the routes for days that have photos, and deletes the temporary copy it made once the import finishes. The App does not access your Google account.
- **Device backups**: If you use iCloud or Android device backup, records stored in the App (including photo locations and routes) may be included in your own backup. Photos may be included in iCloud backups and are excluded from Android cloud backups. Backups are handled by Apple or Google according to your device settings, and the Service Provider cannot access them.
- The App may request **camera and photo library permissions** in order to take or import photos. These permissions are used only when you use those features, and the remaining features continue to work if you decline.
- The App may also request **notification permission** for the daily reminder that tells you the color of the day. This is requested only when you turn the reminder on yourself, either in the settings screen or when the App offers it after you find the color of the day (from version 1.5.1); it is off by default, and the notification is **scheduled and shown entirely on your device**. No information is sent to any server to deliver it, and the notification content does not include your photos or records. The remaining features continue to work if you decline.

## 3. Third-party services

The App uses the following third-party services for usage analytics, crash reporting, app configuration, map display, and advertising. Each has its own privacy policy:

| Service | Purpose | Privacy documentation |
|---|---|---|
| Google Analytics | Usage analytics | <https://support.google.com/analytics/answer/6004245> |
| Firebase Crashlytics | Crash reporting | <https://firebase.google.com/support/privacy> |
| Firebase Remote Config | Checking app settings such as the map server address | <https://firebase.google.com/support/privacy> |
| OpenFreeMap | Displaying the map | <https://openfreemap.org/privacy/> |
| Google AdMob | In-app advertising | <https://policies.google.com/technologies/ads> |
| Google overall | — | <https://policies.google.com/privacy> |

Only the data described in Section 1 and under "About the map service" below is transmitted to these services, and the Service Provider uses it solely to operate and improve the App and to serve advertising. Google prohibits its customers from sending personally identifiable information (PII) to Google Analytics, and the Service Provider does not transmit any directly identifying information.

### About the map service

- When you open the map in the App, your device connects to the map servers of **OpenFreeMap** (operated by Hyperknot Software Kft., Hungary) to download the map. Your IP address, the addresses of the map tiles for the area shown on screen, the time of the request, and app and device request information are transmitted.
- **Your photos, memos, and the coordinates saved with your photos are not transmitted.** However, because the map opens around the places where your photos were taken, the tile addresses can reveal the approximate area you are viewing.
- According to OpenFreeMap's policy (updated December 17, 2026), its logs of normal requests do not keep IP addresses or tile addresses, while error logs may contain them when a request fails. Access and error logs are deleted after 7 days. IP addresses may be logged temporarily to investigate attacks or abuse; those logs are deleted once the investigation ends, and are kept for no more than 30 days. The map servers are located in Germany and Finland, and Cloudflare is used for delivery.
- When you open the map, the App checks **Firebase Remote Config** for the map server address to use. A Firebase installation ID and information such as your country, language, time zone, operating system, and app are used in this process; the locations of your photos and the area you are viewing are not transmitted.
- If the App changes to a different map provider, this policy will be updated accordingly.
- If you do not open the map, the App does not connect to the map servers.

## 4. Advertising

The App is provided free of charge and displays in-app advertising through **Google AdMob** to cover operating costs. The ads shown are **banner ads** displayed on screen and **rewarded ads** that you choose to watch in exchange for a reward.

### Personalized advertising

- The App uses **personalized advertising**. Google and its advertising partners may serve ads matched to your interests based on your advertising identifier and your app usage.
- The identifiers used for this are the **Android Advertising ID (AAID)** and the **iOS Identifier for Advertisers (IDFA)**. You can reset either identifier or limit its use at any time in your device settings.
- On iOS, the App requests **App Tracking Transparency** permission. If you do not allow it, the IDFA is not used, and all features of the App remain fully usable.

### Users in the European Economic Area (EEA), the UK, and similar regions

- Where prior consent is required, the App presents a consent form through Google's **User Messaging Platform (UMP)** to request your consent to the collection and use of personal data for ad personalization.
- **If consent is not obtained, the App does not request ads.**
- You can change your choices at any time via **"Privacy choices" in the App's settings screen** (which manages your advertising privacy choices). That option is shown to users in regions where prior consent is required.

### Google signals (Analytics Advertising Features)

The App uses **Google signals data collection**, one of the Google Analytics Advertising Features.

- **Feature in use**: Google signals data collection. For users who are signed in to a Google account and have turned on **Ads Personalization**, statistical reports are enriched with the age range, gender, and interest categories that Google estimates from the information it holds.
- **How identifiers are used**: The Service Provider and Google use first-party identifiers such as the App Instance ID and Firebase installation ID, and Google may additionally use its own advertising identifiers, including those described above. The Service Provider does not identify individual users through this feature and only views the results as aggregated statistics from which no individual can be recognized.

### How to opt out of advertising

You may opt out of personalized advertising at any time by any of the following means:

- **In the App**: "Privacy choices" in ColorWalk's settings screen, which manages your advertising privacy choices (shown to users in regions where prior consent is required)
- **iOS**: Settings → Privacy & Security → Tracking, and turn off tracking permission for ColorWalk
- **Android**: Settings → Google → All services → Ads, and delete or reset your advertising ID
- **At the Google account level**: Turn off Ads Personalization in Google Ad Settings — <https://myadcenter.google.com>
- **Analytics opt-out** (for web browsers) — <https://tools.google.com/dlpage/gaoptout/>

If you opt out, ads may still appear, but they will be general ads that are not based on your interests.

## 5. Disclosure of information

The Service Provider does not sell or rent your information. Automatically collected information may be disclosed in the following cases:

- When required by law, or in response to a subpoena or similar lawful legal process
- When the Service Provider believes in good faith that disclosure is necessary to protect its rights, protect your safety or the safety of others, investigate misuse, or respond to a government request
- When sharing with trusted service providers who work on the Service Provider's behalf, do not use the disclosed information independently, and have agreed to adhere to the rules set out in this policy

## 6. Data retention and deletion

- **Crash data**: Firebase Crashlytics keeps crash stack traces and associated identifiers (including Crashlytics installation UUIDs and Firebase installation IDs) for **90 days** before beginning the process of removing them from live and backup systems.
- **Analytics data**: In Google Analytics, event-level data is deleted automatically after **2 months** and user-level data after **14 months**. Aggregated statistical reporting data, which cannot identify an individual, is not subject to that retention period and may be kept.
- **App configuration data**: Firebase keeps Firebase installation IDs until the Service Provider requests their deletion, and removes them from live and backup systems within 180 days of that request.
- **Map request logs**: Kept for the periods described under "About the map service" in Section 3.
- **Advertising data**: Retention and deletion of data processed using advertising identifiers is governed by Google's advertising policies; see the Google documentation linked in Section 3 for details.
- **On-device data**: Photos and records stored on your device can be deleted at any time using "Delete All Data" in the App's settings screen, and they are removed from your device together with the App if you uninstall it. Copies already included in your iCloud or Google backup can be managed in that backup's settings.
- **On-device location data**: To delete only locations and keep your photos, use "Delete all saved locations" in the App's settings; to delete the location of a single photo, use "Remove location" on the photo's detail screen. Maps you have viewed are kept on your device, up to about 50 MB, so that they do not have to be downloaded again; they are deleted when you use "Delete all saved locations" (shown when there are saved locations) or "Delete All Data".
- If you wish to delete information you provided directly to the Service Provider by email, contact us at the address below and we will respond within a reasonable time.

## 7. Your rights

You may exercise the following rights at any time:

- **Opt out of collection**: Uninstalling the App stops all collection of information by the App. You can use the standard uninstall process available on your device or through the app marketplace.
- **Delete on-device data**: Use "Delete All Data" in the App's settings screen to remove photos, memos, and stats stored on your device without uninstalling the App.
- **Withdraw permissions**: You can revoke camera, photo library, location, and notification permissions at any time in your device settings.
- **Opt out of personalized advertising**: You can opt out at any time using the methods described under "How to opt out of advertising" in Section 4.
- **Access, correction, deletion, and suspension of processing**: Contact us at the address below and we will respond within the period required by applicable law.

## 8. Children's privacy

- Under the Korean Personal Information Protection Act, the Service Provider does not knowingly collect personal information from **children under the age of 14**.
- Under the U.S. Children's Online Privacy Protection Act (COPPA), the Service Provider does not use the App to knowingly solicit data from, or market to, **children under the age of 13**.
- The App is not primarily directed to children. If the Service Provider discovers that a child below these ages has provided personal information, it will be deleted immediately. If you are a parent or guardian and become aware that your child has provided personal information, please contact us so that we can take the necessary action.

## 9. Security

The Service Provider applies physical, electronic, and procedural safeguards to protect the information it processes and maintains. However, no method of transmission over the internet or electronic storage is 100% secure, so absolute security cannot be guaranteed.

## 10. Changes to this policy

This policy may be updated from time to time. The Service Provider will notify you of any changes by posting the updated policy on this page. Your continued use of the App after a change takes effect constitutes acceptance of the updated policy. Please review this page periodically.

## 11. Your consent

By using the App, you consent to the processing of your information as set out in this policy and as amended by the Service Provider.

## 12. Contact

For questions about this policy, complaints, or remedy requests regarding the handling of personal information, please contact:

- Data Protection Officer: Beomjun Kang (Representative)
- Email: **smulsmul2020@gmail.com**

## 13. Dispute resolution (Republic of Korea)

If you need counseling or remedies for infringement of personal information, you may contact the following organizations:

| Organization | Phone | Website |
|---|---|---|
| Personal Information Dispute Mediation Committee | +82-1833-6972 | <https://www.kopico.go.kr> |
| Korea Internet & Security Agency Privacy Center | 118 (within Korea) | <https://privacy.kisa.or.kr> |
| Supreme Prosecutors' Office Cyber Investigation Division | 1301 (within Korea) | <https://www.spo.go.kr> |
| National Police Agency Cyber Bureau | 182 (within Korea) | <https://ecrm.police.go.kr> |
