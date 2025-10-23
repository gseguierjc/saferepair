# Etapa de construcción
FROM node:20-slim AS builder

WORKDIR /app

# Copiar archivos de dependencias
COPY package.json package-lock.json* ./

# Instalar dependencias
RUN npm ci

# Copiar código fuente
COPY . .

# Construir la aplicación
RUN npm run build

# Etapa de producción
FROM nginx:alpine

# Copiar la configuración personalizada de nginx
COPY --from=builder /app/dist /usr/share/nginx/html

# Configuración para el manejo de rutas en SPA
RUN echo '                                                           \
server {                                                            \
    listen 8080;                                                    \
    root /usr/share/nginx/html;                                     \
    location / {                                                    \
        try_files $uri $uri/ /index.html;                          \
        add_header Cache-Control "no-cache";                        \
    }                                                              \
    location /static {                                             \
        expires 1y;                                                \
        add_header Cache-Control "public";                         \
    }                                                              \
    location /assets {                                             \
        expires 1y;                                                \
        add_header Cache-Control "public";                         \
    }                                                              \
}' > /etc/nginx/conf.d/default.conf

# Exponer el puerto 8080 (requerido por Cloud Run)
EXPOSE 8080

# Comando para iniciar nginx
CMD ["nginx", "-g", "daemon off;"]