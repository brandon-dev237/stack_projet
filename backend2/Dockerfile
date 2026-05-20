# Utiliser une image de base Node.js
FROM node:16
# creer un dossier pour l'application
WORKDIR /user/src/app
# copier les fichiers de package.json et package-lock.json dans le dossier de travail
COPY package*.json ./
# installer les dépendances de l'application
RUN npm install
# copier tous les fichiers de l'application dans le dossier de travail
COPY . .
#
EXPOSE 4000
# démarrer l'application
CMD ["npm", "start"]