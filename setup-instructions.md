# Arovita React + Vite Setup Instructions

## 1. Install dependencies

```bash
cd "c:\Users\Balwinder\OneDrive\Desktop\Redesigned-React"
npm install
```

## 2. Copy image and icon files to `public/`

### From `c:\Users\Balwinder\OneDrive\Desktop\Redesigned\images\` → copy all to `public\images\`

Required images:
- arovita-logo-full.png
- teleconsult-phone.png
- nabl-lab-testing.png
- home-sample-collection.png
- hms-control-room.png
- family-blob-nobg.png
- app-phone-hero.png
- doctor-lady-tablet.png
- hand-holding-phone-v3.png
- hms-doctor-portrait.png
- hand-holding-tablet.png
- hms-laptop-dashboard.jpg
- about-doctors-nobg-v2.png
- about-doctor-family.png
- about-two-doctors.png

### From `c:\Users\Balwinder\OneDrive\Desktop\Redesigned\icons\` → copy all to `public\icons\`

Required icons:
- icon-teleconsultation.png
- icon-appointment-booking.png
- icon-lab-diagnostics.png
- icon-pharmacy.png
- icon-digital-records.png
- icon-continuous-care.png
- icon-emergency-sos.png
- icon-connected-ecosystem.png
- icon-cardiology.png
- icon-neurology.png
- icon-orthopedics.png
- icon-pediatrics.png
- icon-ophthalmology.png
- icon-ent.png
- icon-general-medicine.png
- icon-gynaecology.png
- icon-pulmonology.png

### From `c:\Users\Balwinder\OneDrive\Desktop\Redesigned\` root → copy to `public\`

Required root-level files:
- `Group 1000002889.png`  (HMS diagram — used in Home page HMS section)
- `Group 1000002888.png`  (HMS dashboard — used in Hospitals page)
- `Background+Border (2).png`  (HMS dashboard screenshot — used in HMS Demo page)
- `b11f0c20d461270e8a2aa12ee7d95369dcf4a871.jpg`  (Nutrition article image)
- `01b199b81c19e622e0bf4049af5b95e97eb2deff.jpg`  (Medical care article image)
- `ffaa81812d0c4f2c1b5952847bbb30e0587540fc.jpg`   (Mental health article image)
- `0b78463f423935ef7f38aa491abf755639921e70.jpg`   (Heart health article image)
- `70c1f0ded5bdcd79b104872aa8de8fef143fea2b.png`   (NHA / ABHA logo)

### PowerShell quick-copy commands:

```powershell
# Copy images folder
Copy-Item "c:\Users\Balwinder\OneDrive\Desktop\Redesigned\images\*" -Destination "c:\Users\Balwinder\OneDrive\Desktop\Redesigned-React\public\images\" -Recurse -Force

# Copy icons folder
Copy-Item "c:\Users\Balwinder\OneDrive\Desktop\Redesigned\icons\*" -Destination "c:\Users\Balwinder\OneDrive\Desktop\Redesigned-React\public\icons\" -Recurse -Force

# Copy root-level files
$rootFiles = @(
  "Group 1000002889.png",
  "Group 1000002888.png",
  "Background+Border (2).png",
  "b11f0c20d461270e8a2aa12ee7d95369dcf4a871.jpg",
  "01b199b81c19e622e0bf4049af5b95e97eb2deff.jpg",
  "ffaa81812d0c4f2c1b5952847bbb30e0587540fc.jpg",
  "0b78463f423935ef7f38aa491abf755639921e70.jpg",
  "70c1f0ded5bdcd79b104872aa8de8fef143fea2b.png"
)
foreach ($f in $rootFiles) {
  Copy-Item "c:\Users\Balwinder\OneDrive\Desktop\Redesigned\$f" -Destination "c:\Users\Balwinder\OneDrive\Desktop\Redesigned-React\public\" -Force
}
```

## 3. Run the dev server

```bash
npm run dev
```

Then open http://localhost:5173 in your browser.

## Project Structure

```
Redesigned-React/
  public/
    images/          ← copy from original html/../images/
    icons/           ← copy from original html/../icons/
    *.png / *.jpg    ← root-level images copied here
  src/
    main.jsx         ← entry, BrowserRouter
    App.jsx          ← routes + ScrollToTop
    styles/
      global.css     ← shared reset, nav, footer, buttons
      home.css
      patients.css
      hospitals.css
      hms-demo.css
      about.css
    components/
      Navbar.jsx     ← sticky nav, mobile menu, active link
      Footer.jsx
    pages/
      Home/HomePage.jsx + sections/
      Patients/PatientsPage.jsx + sections/
      Hospitals/HospitalsPage.jsx + sections/
      HmsDemo/HmsDemoPage.jsx + sections/
      About/AboutPage.jsx + sections/
```

## Routes

| URL | Page |
|-----|------|
| `/` | Home |
| `/patients` | For Patients |
| `/hospitals` | For Hospitals |
| `/hms-demo` | HMS Demo |
| `/about` | About Us |

## Notes

- All CSS class names are identical to the original HTML — no CSS Modules or Tailwind.
- The article modal on the Home page uses React `useState`.
- The Navbar uses `useLocation` for active link detection.
- `ScrollToTop` component resets scroll position on every route change.
- Images reference `/images/filename` and `/icons/filename` paths which are resolved from the `public/` folder by Vite.
