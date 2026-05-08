# 1337 Check-in Fast Watcher

Extension Chrome pour surveiller la page de check-in de 1337, recharger automatiquement quand aucun slot n'est visible, jouer des alertes sonores et choisir automatiquement la meilleure option visible.

## Utilisation directe

1. Téléchargez `1337-checkin-fast-watcher-v1.1.0.zip` depuis le repo ou une release GitHub.
2. Extrayez le zip.
3. Ouvrez `chrome://extensions`.
4. Activez `Developer mode`.
5. Cliquez sur `Load unpacked`.
6. Sélectionnez le dossier extrait `1337-checkin-extension`.
7. Ouvrez `https://admission.1337.ma/candidature/check-in`.
8. Cliquez une fois sur `Enable sound` dans le panneau de l'extension.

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
