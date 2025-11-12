# Portal CRM by TradetoolsFX

## Install

Add your server public key in repo settings, then:

```bash
wget https://api.tradetoolsfx.com/portal/install.sh
chmod +x install.sh
./install.sh
```

Add cron job:

```text
* * * * * cd /path-to-your-project && php artisan schedule:run >> /dev/null 2>&1
```

## Available Scripts

In the project directory, you can run:

### `php artisan portal:init`

⬇️  Run migrations and seed demo data

### `php artisan portal:update`

🔄 Update portal to latest version

### `php artisan portal:build`

🛠️ Build react frontend

### `php artisan portal:l18n`

🌐 Sync localization files
