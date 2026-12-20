# Sleep pods: demo website

A 4-page static information website for a Japanese-style sleeping pod, made for the Tantra Mantra Robotics (Salaria Intelligence) qualification task.

Pages:
- `index.html`: what the pod is and where it fits
- `pod.html`: size, features, how a stay works, assumptions
- `market.html`: capsule hotels from Japan to India, pod startups on Shark Tank India, sources
- `contact.html`: enquiry form (checks the details and shows them back; sends nothing)

Plain HTML, CSS and JavaScript. No build step. Run locally with `python3 -m http.server` in this folder.

## Assumptions

- The brief gave no pod specs, so the size, build and features are a planned first model based on common capsule pod designs, not tested figures.
- Guest prices (₹299 for 3 hours, ₹999 for 12 hours) are a planning guess set near public figures: ₹999 for 12 hours at the Mumbai Central railway pods at launch (2021) and about ₹1,000 for 12 hours reported for NapTapGo.
- The app, kiosk and operator board are planned features and are not part of this demo.
- No logo was available while building, so the colours are placeholders. Change the six values at the top of `assets/style.css` to match the logo.
- Facts about other companies come only from the public sources listed on the Pods in India page. Where no source states something, the site says so.
