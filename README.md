# Sébastien Daguin — Développeur iOS

Portfolio bilingue construit avec Astro à partir du thème Kavelle. Le carrousel et la galerie présentent Noctis, NoctisAI et MyNews. Chaque fiche donne accès à l’application sur l’App Store ou au dépôt GitHub.

## Développement

```sh
npm ci
npm run dev
```

La version française se trouve à `/` et la version anglaise à `/en/`. `npm run build` produit le site statique dans `dist/`. `npm run preview` permet de parcourir cette version compilée.

## Contenu

Le catalogue, l’ordre des projets et les textes des fiches dans les deux langues se trouvent dans `src/projects.ts`. Les autres textes sont dans `src/content.json` pour le français et `src/content.en.json` pour l’anglais.

Le formulaire ouvre un brouillon dans la messagerie du visiteur. Pour activer l’envoi direct dans les deux langues, renseigner la clé publique Formgong dans `form.access_key` de `src/content.json` avant de compiler le site. Une adresse de contact reste accessible dans les deux modes.

## Crédits

Thème [Kavelle de Formgong](https://github.com/formgong-hq/kavelle-astro), sous licence MIT. Les photographies d’architecture du thème illustrent l’accueil. Les polices Italiana et DM Sans sont hébergées dans `public/fonts/`, avec leurs licences.
