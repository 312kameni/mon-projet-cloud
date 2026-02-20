# Étape 1 : Image base légère Node
# node:18-slim = 150MB (vs 350MB avec node:18)
# slim = supprime apt-get, man pages, docs non requis
FROM node:18-slim

# Étape 2 : Répertoire travail
WORKDIR /usr/src/app

# Étape 3 : Copier package.json ET package-lock.json
# Ordre important : Docker cache layers = copie dépendances AVANT code
COPY package*.json ./

# Étape 4 : Installer dépendances (production seulement)
# Évite dev dependencies (typescript, linters) inutiles en prod
RUN npm install --only=production

# Étape 5 : Copier code applicatif
COPY . .

# Étape 6 : Documentation port (commentaire, valeur réelle injectée runtime)
EXPOSE 8080

# Étape 7 : Santé check (Cloud Run utilise pour rolling deploys)
HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD node -e "require('http').get('http://localhost:8080', (r) => {if (r.statusCode !== 200) throw new Error(r.statusCode)})"

# Étape 8 : Commande démarrage
CMD ["npm", "start"]
