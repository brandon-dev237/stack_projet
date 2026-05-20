#utiliser une image de base officielle de Node.js
FROM node
#définir le répertoire de travail dans le conteneur
WORKDIR /user/src/app
#copier les packages.json pour installer les dépendances avant de copier le reste du code, cela permet d'utiliser le cache de Docker pour les étapes d'installation des dépendances
COPY backend1/package*.json ./
#telecharger les dépendances
RUN npm install
#copier le reste du code de l'application
COPY backend1/. .
#exposer le port sur lequel l'application va tourner
EXPOSE 4000
#lancer l'application
CMD ["npm", "start"]