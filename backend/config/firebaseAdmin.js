import admin from "firebase-admin";

const {
  FIREBASE_PROJECT_ID,
  FIREBASE_CLIENT_EMAIL,
  FIREBASE_PRIVATE_KEY,
  FIREBASE_PRIVATE_KEY_BASE64,
} = process.env;

const normalizePrivateKey = (key) => {
  if (!key) return "";
  const trimmed = key.trim();
  const unquoted =
    (trimmed.startsWith('"') && trimmed.endsWith('"')) ||
    (trimmed.startsWith("'") && trimmed.endsWith("'"))
      ? trimmed.slice(1, -1)
      : trimmed;
  return unquoted.replace(/\\n/g, "\n");
};

const decodeBase64Key = (b64) => {
  if (!b64) return "";
  try {
    return Buffer.from(b64, "base64").toString("utf8");
  } catch {
    return "";
  }
};

if (!admin.apps.length) {
  const rawKey =
    FIREBASE_PRIVATE_KEY ||
    decodeBase64Key(FIREBASE_PRIVATE_KEY_BASE64);

  if (!FIREBASE_PROJECT_ID || !FIREBASE_CLIENT_EMAIL || !rawKey) {
    console.warn(
      "Firebase Admin not initialized: missing FIREBASE_PROJECT_ID / FIREBASE_CLIENT_EMAIL / FIREBASE_PRIVATE_KEY or FIREBASE_PRIVATE_KEY_BASE64"
    );
  } else {
    admin.initializeApp({
      credential: admin.credential.cert({
        projectId: FIREBASE_PROJECT_ID,
        clientEmail: FIREBASE_CLIENT_EMAIL,
        privateKey: normalizePrivateKey(rawKey),
      }),
    });
  }
}

export default admin;
