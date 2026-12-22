# il-mio-2027

**Bro** — web app personale per obiettivi, mini-step e punti.

## Icona ufficiale Bro Goal (v36)

- Asset originale corretto: `design/icon/BroGoal-source.jpg` (1254×1254 JPEG sRGB, senza canale alpha; il file fornito aveva il nero al posto della trasparenza).
- Esterno del tile reso trasparente con maschera ricavata dal contorno reale; tile ricentrato senza riscalare il disegno.
- PWA trasparente: `favicon-32-v36.png`, `favicon-64-v36.png`, `bro-icon-192-v36.png`, `bro-icon-512-v36.png` (RGBA).
- PWA/iOS opachi full-bleed: `bro-icon-512-maskable-v36.png`, `apple-touch-icon-v36.png`, `AppIcon-BroGoal-1024.png`. Nessuna cornice navy: attorno al tile viene esteso il colore del tile stesso, poi il sistema applica la sua maschera.
- Manifest: tre voci (192 any, 512 any, 512 maskable). Cache service worker: `ilmio2027-v36`.
- L’icona di sistema è fissa Bro Goal; l’avatar resta solo dentro l’app e nello splash. Il progetto iOS nativo SwiftUI v5.9 usa l’AppIcon opaco 1024×1024 senza alpha.
