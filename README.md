# وب‌سایت شخصی عرفان رئوفی

سایت شخصی دوزبانه (فارسی و انگلیسی) با HTML، CSS و کمی JavaScript ساده. بدون فریم‌ورک و بدون نیاز به build.

**طراحی فعلی:** طرح v6 — ترکیب چیدمان طرح شیشه‌ای (عکس تمام‌قد، تب‌های پروژه) با رنگ زغالی و کهربایی.

## ساختار فایل‌ها

```
erfan-site/
├── index.html          ← همه‌ی متن‌ها و محتوا اینجا هستند
├── css/style.css       ← ظاهر سایت (رنگ‌ها، فاصله‌ها، واکنش‌گرایی)
├── js/main.js          ← تغییر زبان، منوی موبایل، انیمیشن‌ها و تب‌های پروژه
├── assets/
│   ├── erfan-headshot.webp / .jpg   ← عکس بهینه‌شده (۸۰۰×۱۰۰۰) که در صفحه استفاده می‌شود
│   ├── og-image.jpg                 ← تصویر پیش‌نمایش هنگام اشتراک لینک
│   ├── favicon.svg                  ← آیکون سایت (ER)
│   └── fonts/                       ← فونت‌های Vazirmatn، Inter و JetBrains Mono (محلی)
└── README.md
```

## کش مرورگر (Cache busting خودکار)

هنگام ساخت image داکر، اسکریپت `cachebust.sh` برای هر فایل CSS/JS/تصویر/فونت یک هش از محتوای آن می‌سازد و به آدرسش در `index.html` اضافه می‌کند (مثل `css/style.css?v=f28ad3d084`). با هر تغییر در یک فایل، آدرسش عوض می‌شود و مرورگر نسخه‌ی جدید را می‌گیرد؛ نیازی به Ctrl+F5 نیست.
`index.html` با `Cache-Control: no-cache` (بازبینی با ETag) و فایل‌های استاتیک با `public, max-age=31536000, immutable` سرو می‌شوند.

## زبان سایت

- زبان پیش‌فرض **انگلیسی (چپ‌چین)** است و با دکمه‌ی «فا | EN» در بالای صفحه به فارسی (راست‌چین) تغییر می‌کند.
- انتخاب زبان در مرورگر کاربر ذخیره می‌شود (`localStorage`).
- هر متن دو نسخه دارد: `<span class="t-fa">فارسی</span><span class="t-en">English</span>`. برای تغییر یک متن، هر دو نسخه را ویرایش کنید.

## ویرایش متن‌ها

فایل `index.html` را با هر ویرایشگر متنی (مثلاً VS Code) باز کنید. بخش‌ها با کامنت مشخص شده‌اند:
`HEADER` ، `HERO` ، `ABOUT` ، `SKILLS` ، `EXPERIENCE` ، `PROJECTS` ، `CONTACT` ، `FOOTER`.

## ویرایش پروژه‌ها

در `index.html` دنبال کامنت `PROJECT CARDS — edit here` بگردید. هر پروژه یک بلوک `<article class="tile card reveal c6 project">` است. الان ۶ پروژه در سایت هست: جهانک، سیتا، شارژ‌بان، پشمک علی‌بابا، آوا کارت و تیپورت.

- **عنوان:** داخل `<h3 class="project-title">` دو نسخه دارد: `<span class="t-fa">` و `<span class="t-en">`.
- **دامنه:** `<p class="project-domain">`
- **توضیح:** پاراگراف با کلاس `project-desc` (دو نسخه فارسی و انگلیسی)
- **تکنولوژی‌ها:** آیتم‌های داخل `<ul class="project-tags">` (اگر پروژه‌ای تگ ندارد، کل `ul` را حذف کنید)
- **لینک:** دو جا باید عوض شود: لینک تصویر (`<a class="project-thumb" ... href="...">`) و لینک «مشاهده سایت» (`<a class="project-link" ... href="...">`).
- **تصویر:** فایل تصویر (حدود ۸۰۰ پیکسل عرض، ترجیحاً WebP) را در `assets/projects/` بگذارید و `src` تگ `<img>` را عوض کنید. متن جایگزین (`alt`) را هم به‌روز کنید؛ نسخه‌ی انگلیسی آن در `data-alt-en` است.
- **افزودن پروژه:** کل یک بلوک `<article>` را کپی کنید و مقدار `id` عنوان (`pt-...`) و `aria-labelledby` تصویر را یکتا کنید. **حذف پروژه:** کل بلوک `<article>` را پاک کنید.
- **«و پروژه‌های دیگر…»:** زیر کارت‌ها یک خط با لینک به گیت‌هاب (`projects-more`) هست.

## ویرایش راه‌های ارتباطی

در بخش `CONTACT LINKS — edit href values here`:

- **ایمیل:** `mailto:erfan.raoofi@gmail.com`
- **GitHub:** `https://github.com/ErfanRaoofi`
- **LinkedIn:** `https://www.linkedin.com/in/erfan-raoofi-9a43a3211/`

برای تغییر، هم `href` و هم متن نمایشی داخل `contact-value` را عوض کنید.

## تنظیمات سئو

آدرس سایت (`https://erfanraoofi.ir/`) در `canonical` و `og:image` بالای `index.html` تنظیم شده است.

## مشاهده‌ی سایت روی کامپیوتر

روی فایل `index.html` دوبار کلیک کنید، یا یک سرور ساده اجرا کنید:

```bash
cd erfan-site
python3 -m http.server 8000
```

سپس در مرورگر `http://localhost:8000` را باز کنید.

## انتشار سایت (Deploy)

### روش ۱: Netlify (کشیدن و رها کردن)
1. وارد [app.netlify.com/drop](https://app.netlify.com/drop) شوید.
2. پوشه‌ی `erfan-site` را بکشید و در صفحه رها کنید.
3. چند لحظه بعد لینک سایت آماده است. (می‌توانید دامنه‌ی اختصاصی هم وصل کنید.)

### روش ۲: GitHub Pages
1. یک repository جدید در GitHub بسازید.
2. محتوای پوشه‌ی `erfan-site` (فایل `index.html` و پوشه‌های `css`، `js`، `assets`) را در ریشه‌ی repository آپلود کنید.
3. به **Settings → Pages** بروید و در بخش **Branch** گزینه‌ی `main` و پوشه‌ی `/ (root)` را انتخاب و Save کنید.
4. بعد از یکی دو دقیقه سایت روی `https://USERNAME.github.io/REPO/` منتشر می‌شود.

### روش ۳: هر هاست دیگری
چون سایت کاملاً استاتیک است، کافی است همین فایل‌ها را در پوشه‌ی `public_html` هاست آپلود کنید.

## اجرا با Docker

فایل‌های `Dockerfile`، `nginx.conf` و `docker-compose.yml` برای اجرای سایت داخل Docker اضافه شده‌اند. سایت با وب‌سرور **nginx** (تصویر `nginx:alpine`) سرو می‌شود.

برای اجرا روی کامپیوتر یا سروری که Docker دارد:

```bash
docker compose up -d --build
```

سپس در مرورگر `http://localhost:8080` را باز کنید (روی سرور به‌جای localhost آدرس IP سرور را بگذارید).

- پورت سمت سرور در `docker-compose.yml` روی **8080** است (`"8080:80"`). اگر این پورت روی سرور اشغال است، عدد سمت چپ را عوض کنید.
- توقف: `docker compose down`
- وضعیت سلامت کانتینر (healthcheck) با `docker compose ps` دیده می‌شود.

تنظیمات nginx (`nginx.conf`): فشرده‌سازی gzip، کش ۳۰ روزه برای فایل‌های `assets/`، `css/`، `js/` و فونت‌ها، بدون کش برای `index.html`، و چند هدر امنیتی پایه.

## انتشار روی سرور با Portainer (از روی GitHub)

پیش‌نیاز: پوشه‌ی سایت (شامل `Dockerfile` و `docker-compose.yml`) در یک repository در GitHub قرار گرفته باشد.

1. وارد Portainer شوید و سرور (Environment) مورد نظر را انتخاب کنید.
2. از منوی کناری **Stacks** و سپس **Add stack** را بزنید.
3. یک نام برای استک بنویسید (مثلاً `erfan-site`).
4. روش ساخت (Build method) را روی **Repository** بگذارید.
5. آدرس repository را وارد کنید (مثلاً `https://github.com/ErfanRaoofi/REPO`).
6. اگر repository خصوصی است، گزینه‌ی احراز هویت (Authentication) را فعال کنید و نام کاربری GitHub و یک **Personal Access Token** را به‌جای رمز عبور وارد کنید.
7. در قسمت **Compose path** مقدار `docker-compose.yml` را وارد کنید (اگر فایل در ریشه‌ی repository است).
8. در قسمت reference شاخه را مشخص کنید، مثلاً `refs/heads/main`.
9. روی **Deploy the stack** بزنید. Portainer کد را از GitHub می‌گیرد، image را می‌سازد و کانتینر را اجرا می‌کند.
10. سایت روی `http://SERVER-IP:8080` در دسترس است.

> نام دقیق دکمه‌ها و گزینه‌ها ممکن است بسته به نسخه‌ی Portainer کمی فرق کند.

### به‌روزرسانی سایت بعد از تغییرات

1. تغییرات را در GitHub push کنید.
2. در Portainer به **Stacks** بروید و استک `erfan-site` را باز کنید.
3. گزینه‌ی **Pull and redeploy** را بزنید (در صورت وجود، گزینه‌ی ساخت دوباره‌ی image / re-pull را هم فعال کنید) تا آخرین نسخه از GitHub گرفته و image دوباره ساخته شود.

اگر Portainer گزینه‌ی pull and redeploy نداشت، می‌توانید روی سرور با دستورهای زیر به‌روزرسانی کنید:

```bash
git pull
docker compose up -d --build
```
