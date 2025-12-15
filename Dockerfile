# ----------------------------------------------------------
# ETAPA 1: Construir Angular
# ----------------------------------------------------------
FROM node:20-alpine AS build

WORKDIR /app

COPY package*.json ./
RUN npm install

COPY . .

# Compilar para producción
RUN npm run build -- --configuration=production


# ----------------------------------------------------------
# ETAPA 2: Servir Angular con Nginx
# ----------------------------------------------------------
FROM nginx:alpine

# Copiar SOLO el build correcto
COPY --from=build /app/dist/angular-tablero-magico/browser /usr/share/nginx/html

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
