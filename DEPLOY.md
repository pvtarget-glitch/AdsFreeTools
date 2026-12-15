# Деплой на GitHub Pages + кастомный домен + SSL

## Содержание

1. [Подготовка проекта](#1-подготовка-проекта)
2. [Настройка GitHub Actions](#2-настройка-github-actions)
3. [Включение GitHub Pages](#3-включение-github-pages)
4. [Кастомный домен](#4-кастомный-домен)
5. [SSL](#5-ssl)
6. [USDT — замена плейсхолдера адреса](#6-usdt--замена-плейсхолдера-адреса)

---

## 1. Подготовка проекта

### 1.1 Настройка `base` в vite.config.js

Если деплоишь на **свой домен** (например, `adsfreetools.com`):

```js
// vite.config.js
export default defineConfig({
  base: '/',
  // ...
})
```

Если деплоишь на **субпуть** (`username.github.io/adsfreetools`):

```js
export default defineConfig({
  base: '/adsfreetools/',
  // ...
})
```

> Для кастомного домена всегда используй `base: '/'`.

### 1.2 Проверь сборку локально

```bash
npm run build
npm run preview
```

Убедись, что всё работает корректно перед деплоем.

---

## 2. Настройка GitHub Actions

Создай файл `.github/workflows/deploy.yml`:

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [main]

jobs:
  deploy:
    runs-on: ubuntu-latest
    permissions:
      contents: write

    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 20
          cache: npm

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build

      - name: Write CNAME
        run: echo "yourdomain.com" > ./dist/CNAME

      - name: Deploy
        uses: peaceiris/actions-gh-pages@v4
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

> **Важно:** строка `echo "yourdomain.com" > ./dist/CNAME` нужна, чтобы файл CNAME не удалялся при каждом деплое. Замени `yourdomain.com` на свой домен.

### Закомить и запушить:

```bash
git add .github/workflows/deploy.yml
git commit -m "Add GitHub Pages deploy workflow"
git push origin main
```

После пуша Actions запустится автоматически. Статус смотри во вкладке **Actions** в репозитории.

---

## 3. Включение GitHub Pages

1. Открой репозиторий на GitHub
2. Перейди в **Settings → Pages**
3. В разделе **Source** выбери:
   - Branch: `gh-pages`
   - Folder: `/ (root)`
4. Нажми **Save**

После первого деплоя сайт будет доступен по адресу:
`https://username.github.io/repo-name/`

---

## 4. Кастомный домен

### 4.1 Добавить домен в GitHub

1. **Settings → Pages → Custom domain**
2. Введи свой домен: `yourdomain.com`
3. Нажми **Save**

GitHub создаст коммит с файлом `CNAME` в ветке `gh-pages`. Именно поэтому в workflow выше мы пересоздаём его сами в `dist/CNAME` — чтобы он не терялся.

### 4.2 Настройка DNS у регистратора

Добавь следующие записи в DNS-панели своего регистратора (Namecheap, REG.RU, Cloudflare и т.д.):

**Для корневого домена (`@` / apex domain):**

| Тип | Имя | Значение          | TTL  |
|-----|-----|-------------------|------|
| A   | @   | 185.199.108.153   | Auto |
| A   | @   | 185.199.109.153   | Auto |
| A   | @   | 185.199.110.153   | Auto |
| A   | @   | 185.199.111.153   | Auto |

**Для поддомена `www`:**

| Тип   | Имя | Значение                   | TTL  |
|-------|-----|----------------------------|------|
| CNAME | www | `username.github.io`       | Auto |

> Замени `username` на свой GitHub username.

### 4.3 Проверка DNS

Убедись, что DNS-записи применились (обычно 5–30 минут, максимум 24 часа):

```bash
nslookup yourdomain.com
# или
dig yourdomain.com
```

Должны вернуться IP-адреса GitHub Pages (185.199.x.x).

---

## 5. SSL

SSL на GitHub Pages выдаётся автоматически через **Let's Encrypt** — бесплатно, без настройки с твоей стороны.

### Как включить HTTPS:

1. Подожди 10–30 минут после добавления кастомного домена и настройки DNS
2. Перейди в **Settings → Pages**
3. Поставь галку **"Enforce HTTPS"**

> Если галка недоступна — значит DNS ещё не применился. Подожди и обнови страницу.

### Проверка:

Открой `https://yourdomain.com` — должен работать HTTPS с зелёным замком. Переход с `http://` на `https://` произойдёт автоматически.

---

## 6. USDT — замена плейсхолдера адреса

В проекте в двух местах стоит `YOUR_USDT_ADDRESS`. Замени на реальный USDT TRC20 адрес:

**Файл 1:** [`src/components/DonateButton.vue`](src/components/DonateButton.vue)

```js
// строка ~53
navigator.clipboard.writeText('YOUR_USDT_ADDRESS')
```

И в шаблоне (строка ~37):
```html
<code>YOUR_USDT_ADDRESS</code>
```

**Файл 2:** [`src/views/Support.vue`](src/views/Support.vue)

```js
// строка ~89
navigator.clipboard.writeText('YOUR_USDT_ADDRESS')
```

И в шаблоне (строка ~42):
```html
<code>YOUR_USDT_ADDRESS</code>
```

> Сеть: **TRC20 (Tron)** — минимальные комиссии, самая популярная для донатов. Адрес начинается с `T`.

---

## Итоговый чеклист

- [ ] `base: '/'` в `vite.config.js`
- [ ] Создан `.github/workflows/deploy.yml`
- [ ] В workflow прописан `echo "yourdomain.com" > ./dist/CNAME`
- [ ] В GitHub Settings → Pages выбрана ветка `gh-pages`
- [ ] DNS A-записи добавлены у регистратора (4 IP)
- [ ] DNS CNAME для `www` добавлен
- [ ] Кастомный домен добавлен в Settings → Pages
- [ ] Галка "Enforce HTTPS" установлена
- [ ] `YOUR_USDT_ADDRESS` заменён на реальный адрес в обоих файлах
