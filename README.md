# Prompt Generator — Android App

## Cara paling mudah: build APK otomatis di GitHub (tanpa install apa pun)
1. Buat repo baru di GitHub, upload semua isi folder ini (termasuk folder `.github`).
2. Buka tab **Actions** → workflow **Build APK** jalan otomatis (atau klik *Run workflow*).
3. Setelah hijau (±5 menit), buka run-nya → bagian **Artifacts** → unduh `prompt-generator-apk`.
4. Ekstrak zip, pindahkan `app-debug.apk` ke HP, lalu install (izinkan "install dari sumber tidak dikenal").

## Build lokal (butuh Node 20, JDK 21, Android SDK)
```
npm install
npm run build:web
npx cap add android
npx cap sync android
cd android && ./gradlew assembleDebug
```
APK: `android/app/build/outputs/apk/debug/app-debug.apk`

Ubah tampilan/logika di `src/index.html`, lalu build ulang.
API key Gemini tetap diisi di dalam aplikasi seperti di versi web.
