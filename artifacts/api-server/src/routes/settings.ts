import { Router, type IRouter } from "express";

const router: IRouter = Router();

let settingsStore = {
  general: { siteName: "Skydo Meeting Room", maxSessionDuration: 120, allowGuestAccess: false },
  video: { defaultResolution: "720p", allowVirtualBackground: true, allowSecondCamera: true, allowScreenShare: true },
  audio: { muteOnJoin: true, noiseCancellation: true },
  chat: { enabled: true, allowFileUpload: true, maxFileSize: 10 },
  emojis: { enabled: true, allowedReactions: ["👍", "👏", "❤️", "😊", "🙋"] },
  theme: { primaryColor: "#1e3a5f", logoUrl: "", darkMode: false },
  meeting: { requireApproval: true, defaultSeatLimit: 50, cloudRecordingLimit: 10, localRecordingEnabled: true, cloudRecordingEnabled: true },
};

router.get("/", (_req, res) => res.json(settingsStore));

router.put("/", (req, res) => {
  settingsStore = { ...settingsStore, ...req.body };
  return res.json(settingsStore);
});

export default router;
