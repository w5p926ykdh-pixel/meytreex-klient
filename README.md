# Meytreex Klient

A cross-platform, customizable Matrix client with a lightweight built-in arcade.

**Development preview:** the initial UI and Matrix connection foundation are under construction. This is not a security-audited or production-ready messenger. Matrix Rust crypto initialization is wired in, but device verification, key backup/recovery, secure platform storage, encrypted media and real-device testing remain release requirements.

## Stack
- React + TypeScript + Vite shared UI
- matrix-js-sdk with Rust/WASM crypto
- Capacitor shells for iOS and Android
- Tauri 2 shells for Windows, macOS and Linux
- Canvas 2D mini-game surface
- Separate experimental eCos target

## Run
Requires Node.js 20+.

    npm install
    npm run dev
    npm run build

## Mobile
    npm run build
    npx cap add ios
    npx cap add android
    npx cap sync

Open the iOS workspace in Xcode or Android in Android Studio. ARM64 and ARM32 support depends on ABI filters and compatible native dependencies. Signing is not configured.

## Desktop
Install Rust and native prerequisites, then run npm run tauri:dev or npm run tauri:build. Tauri targets Windows, macOS and Linux. Signing/notarization is not configured.

## eCos
The full graphical client is not a realistic eCos target: embedded deployments do not share the browser/WebView and runtime assumptions of desktop/mobile. platforms/ecos reserves a minimal experimental C target. A real port needs a selected board/BSP, TLS/network stack, constrained Matrix subset and audited cryptography. No messaging or E2EE is claimed there.

## Security checklist
- Test Matrix crypto, cross-signing, device verification and key backup on each platform.
- Store sessions in Keychain, Android Keystore, Windows Credential Manager, macOS Keychain or Linux Secret Service.
- Add encrypted attachments, threat modelling, security review and backup/restore tests.
- Never log passwords, access tokens or decrypted message content.

The base app aims to remain far below 800 MB by avoiding bundled media and large game engines. Measure each release artifact before making a hard size guarantee. Feature ideas may be inspired by other Matrix clients, but this project does not copy proprietary code, assets or branding.
