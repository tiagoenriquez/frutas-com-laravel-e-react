FROM php:8.2

COPY --from=composer:latest /usr/bin/composer /usr/bin/composer
COPY . .
RUN composer install
RUN php artisan migrate
RUN chmod 666 ./database/database.sqlite
CMD ["php", "artisan", "serve", "--host=0.0.0.0", "--port=8000"]


