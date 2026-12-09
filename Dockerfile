# Static personal site served by nginx
FROM nginx:1.27-alpine

# Replace the default server config
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Site files only (README, Docker files, the original large PNG and .git are
# excluded via .dockerignore)
COPY index.html /usr/share/nginx/html/index.html
COPY css/        /usr/share/nginx/html/css/
COPY js/         /usr/share/nginx/html/js/
COPY assets/     /usr/share/nginx/html/assets/

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget -q -O /dev/null http://127.0.0.1/ || exit 1
