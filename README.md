# FIFA ARENA ⚽

Application React de gestion de football réalisée pour le TP 9 noté — FIFA.

## Démarrage

Prérequis : Node.js et npm.

```bash
npm install
npm start
```

L'application sera disponible sur http://localhost:3000.

## Compte de démonstration

- **Utilisateur :** `admin`
- **Mot de passe :** `admin123`

Vous pouvez aussi créer un compte depuis la page Inscription.

## Technologies

- React 18 avec Create React App
- Redux classique : `createStore`, `combineReducers`, `useSelector`, `useDispatch`
- Redux Thunk
- Logger middleware personnalisé
- React Router DOM
- Lucide React pour les icônes
- CSS responsive et animations

## Fonctionnalités

- Authentification locale : connexion, inscription et déconnexion
- Dashboard avec statistiques et cinq prochaines rencontres
- Gestion CRUD des championnats, clubs, joueurs et matchs
- Recherche et filtres sur les listes
- Pages de détails et formulaires de modification
- Données initiales inspirées de l'annexe du TP
- Middleware logger pour visualiser les actions Redux dans la console

## Structure

```text
src/
  components/        composants réutilisables (.jsx)
    Layout, Brand, ClubBadge, RouteProtegee, BarreOutils, EnTetePage,
    PageDetail, PageFormulaire, ElementIntrouvable, CarteStat,
    CarteChampionnat, CarteClub, CarteJoueur, CarteMatch, ApiFootballStatus
  pages/
    Accueil.jsx, APropos.jsx
    auth/          Connexion, Inscription, Deconnexion
    championnats/  ListeChampionnats, DetailChampionnat, FormulaireChampionnat
    clubs/         ListeClubs, DetailClub, FormulaireClub
    joueurs/       ListeJoueurs, DetailJoueur, FormulaireJoueur
    matchs/        ListeMatchs, DetailMatch, FormulaireMatch
  redux/
    data.js, store.js, thunks.js, loggerMiddleware.js
    reducers/      leagueReducer, clubReducer, playerReducer,
                   matchReducer, authReducer, listeReducer, index (combineReducers)
  utils/aides.js   fonctions utilitaires (tri, statistiques)
  services/apiFootball.js
  App.jsx, index.js, styles.css
```

## Notes

- Les données sont stockées dans le store Redux côté client et reviennent aux valeurs initiales après rechargement.
- L'authentification est une démonstration front-end et ne doit pas être utilisée en production.
- L'API indiquée dans le sujet est référencée dans `src/redux/thunks.js`. Les données de démonstration restent disponibles si l'API ne répond pas ou renvoie un format différent.
- Les badges des clubs dans cette version sont des emblèmes visuels générés à partir de leurs initiales et couleurs, pas les fichiers officiels des logos.

## Connexion à API-Football (prototype local)

1. Créez une clé API dans votre compte API-Football.
2. À la racine du projet, copiez `.env.example` et renommez la copie en `.env`.
3. Remplacez `COLLEZ_VOTRE_CLE_ICI` par votre clé API (ne la publiez pas et ne l'envoyez pas dans un dépôt public).
4. Arrêtez puis relancez le serveur avec `npm start`.
5. Ouvrez la page **À propos** puis cliquez sur **Tester la connexion**.

Le fichier `src/services/apiFootball.js` contient des fonctions prêtes à appeler les endpoints `status`, `teams`, `leagues` et `fixtures`.

**Sécurité :** cette version Create React App est un prototype pédagogique. Les variables `REACT_APP_*` sont intégrées au code envoyé au navigateur et ne protègent donc pas une clé API dans une application publiée. Pour une mise en ligne, placez la clé dans un backend et faites passer les requêtes par ce serveur.
