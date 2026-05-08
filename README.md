# 1337 Check-in Fast Watcher

Extension Chrome pour surveiller la page de check-in de 1337, recharger automatiquement quand aucun slot n'est visible, jouer des alertes sonores et choisir automatiquement la meilleure option visible.

## Utilisation directe

1. Ouvrez le repo GitHub.
2. Cliquez sur le bouton vert `Code`.
3. Cliquez sur `Download ZIP`.

![Téléchargement du repo](assets/screenshots/github-download.png)

4. Extrayez l'archive téléchargée sur votre ordinateur.
5. Ouvrez `chrome://extensions`.
6. Activez `Developer mode` en haut a droite.
7. Cliquez sur `Load unpacked`.
8. Sélectionnez le dossier extrait `1337-checkin-extension`.

![Chargement de l'extension](assets/screenshots/chrome-extensions-load-unpacked.png)

9. Ouvrez `https://admission.1337.ma/candidature/check-in`.
10. Cliquez une fois sur `Enable sound` dans le panneau de l'extension.

![Activation du son sur la page 1337](assets/screenshots/checkin-enable-sound.png)

## Installation Rapide

- Télécharger le repo en ZIP
- Extraire le dossier
- Ouvrir `chrome://extensions`
- Activer `Developer mode`
- Cliquer sur `Load unpacked`
- Choisir le dossier `1337-checkin-extension`
- Ouvrir la page 1337
- Cliquer sur `Enable sound`

## Ce Que Fait L'extension

- Recharge aléatoirement entre 3 et 10 secondes tant qu'aucun slot n'est visible
- Surveille la section exacte du check-in pour détecter les changements en direct
- Joue un petit son de battement avant chaque rechargement automatique
- Joue une alerte sonore plus forte quand un check-in apparaît
- Arrête l'auto-refresh dès qu'un check-in est détecté
- Privilégie `Benguerir`, puis `Jul./Aug.`, puis toute autre option visible disponible

## Fichiers Inclus

- `1337-checkin-extension/` : extension Chrome en mode unpacked
- `1337-checkin-fast-watcher-v1.1.0.zip` : zip prêt à être utilisé
- `1337-checkin-extension/store-assets/` : textes et documents pour une publication

## Notes

- L'installation se fait manuellement, pas via le Chrome Web Store
- Si Chrome coupe le son après une longue période d'inactivité, cliquez à nouveau sur `Enable sound`
