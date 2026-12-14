Hush noise mixer, phone app version
===================================

It needs to be online once over https. After that it is saved on the phone
and works anywhere, with or without internet.

1. Put it online (free, easiest: GitHub Pages)
   - On github.com create a new public repository, e.g. "hush".
   - "Add file" > "Upload files": drag in everything inside this folder
     (index.html, sw.js, manifest.webmanifest, the icons and the sounds folder).
     Commit.
   - Settings > Pages > Source: "Deploy from a branch", branch "main", folder "/ (root)".
     After a minute it is live at https://YOUR-USERNAME.github.io/hush/

   Or host it on your own server. It must be https for offline mode to work,
   e.g. "tailscale serve" gives you an https address on your tailnet.

2. Install it on the phone
   - Open the address on the phone and wait until the bottom of the page says
     "Saved on this device. Hush works offline." (about 25 MB).
   - iPhone: Safari > Share > Add to Home Screen.
     Android: Chrome > menu > Add to home screen / Install app.

3. Use it from the home-screen icon. It opens full screen, offline.

Updating later: after changing any file, edit sw.js and change
const V='hush-v1' to 'hush-v2'. Phones pick up the new version the next time
the app is opened online.
