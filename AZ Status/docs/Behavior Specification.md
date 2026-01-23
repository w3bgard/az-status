# AZ Status / از وضعیت – Behavior Specification (v0.1)

---

## ۱. هدف سیستم | Purpose

**فارسی:**  
AZ Status یک ابزار ساده، شفاف و آفلاین برای ثبت، مشاهده و مدیریت آیتم‌ها در سه دستهٔ اصلی است. تمرکز اصلی بر:
- دید سریع وضعیت آیتم‌ها
- اضافه‌کردن بدون اصطکاک
- رشد تدریجی اطلاعات هر آیتم
- استفاده بدون اینترنت

**English:**  
AZ Status is a simple, clear, offline tool for tracking, viewing, and managing items in three main categories. The primary focus is:
- Quick overview of item status
- Easy, frictionless addition of items
- Gradual enrichment of item information
- Offline usage

---

## ۲. دسته‌های اصلی | Main Categories

| دسته / Category | توضیح / Description |
|----------------|------------------|
| Archive | فیلم، کتاب، سریال، تئاتر، آیتم‌های مصرف‌شده / Films, books, series, theater, consumable items |
| Learn | موضوعات یادگیری، تمرین‌ها، کار با AI / Learning topics, exercises, AI practice |
| Projects | پروژه‌های شخصی یا کاری / Personal or work projects |

❗ **قید مهم:**  
- هر آیتم فقط در یک دسته باشد  
- آیتم‌ها بین دسته‌ها جابه‌جا نمی‌شوند  
- فیلتر و مرتب‌سازی فقط داخل همان دسته انجام می‌شود

---

## ۳. ساختار آیتم | Item Model

**فیلدهای اجباری / Required Fields**
- `title` → عنوان آیتم / Item title  
- `category` → یکی از ۳ دسته / One of the 3 categories  
- `status` → وضعیت آیتم / Item status

**فیلدهای اختیاری / Optional Fields**
- `context` → توضیح کوتاه انسانی / Short human-readable context  
- `metadata` → اطلاعات ساخت‌یافته (مخصوص Archive) / Structured metadata (mainly for Archive)  
- `tags` → برچسب‌ها برای فیلتر / Tags for filtering

---

## ۴. وضعیت‌ها | Status

**وضعیت‌های پایه / Basic statuses**
- ندیده نشده / شروع نشده → Not started / Unseen  
- در حال انجام → In progress  
- تمام شده → Completed  

ویژگی‌ها / Properties:
- هر آیتم فقط یک وضعیت دارد  
- تغییر Status دستی است  
- Status فقط روی نمایش و فیلتر اثر دارد، جابه‌جایی آیتم ایجاد نمی‌کند  

---

## ۵. نمایش | Display Behavior

### صفحه اصلی / Home View
- نمایش خلاصه آیتم‌ها: عنوان و وضعیت فقط  
- بدون نمایش Context یا Metadata  
- هدف: تشخیص سریع وضعیت آیتم‌ها

### صفحه دسته / Category View
- نمایش کامل آیتم‌های همان دسته:
  - Title
  - Status
  - Context (اختیاری)
  - Metadata (در Archive)  
- امکانات:
  - فیلتر بر اساس Status، Tags و (در Archive: Year / Type)  
  - مرتب‌سازی بر اساس Title، Status، زمان اضافه‌شدن  

---

## ۶. اضافه‌کردن آیتم | Add Item

**حداقل اطلاعات لازم / Minimum Input**
- Title
- Category
- Status

**رفتار سیستم / Behavior**
- امکان ثبت آیتم با حداقل اطلاعات  
- Context و Metadata اختیاری و قابل تکمیل بعداً  

---

## ۷. Archive و Metadata

- Archive ترجیحاً Metadata داشته باشد، اما اجباری نیست  
- نمونه Metadata:  
  - Book → author, year  
  - Film → director, year  
  - Series → creator, year  
- رفتار پیشنهادی:
  1. کاربر فقط عنوان را وارد می‌کند  
  2. آیتم ذخیره می‌شود  
  3. Metadata بعداً اضافه می‌شود  

---

## ۸. Offline-first Behavior

- تمام داده‌ها محلی ذخیره می‌شوند (JSON یا LocalStorage)  
- بدون نیاز به اینترنت  
- هیچ حساب کاربری، Sync یا Cloud مورد نیاز نیست  

---

## ۹. رابطه با AZ Arch | Relation to AZ Arch

- AZ Status یک Tool مستقل ولی هم‌خانواده با AZ Arch است  
- می‌تواند بخشی از AZ Arch باشد یا جداگانه استفاده شود  
- نام ابزار: **AZ Status / از وضعیت**  

---

## ۱۰. خارج از Scope (فعلاً) | Out of Scope

- AI automation  
- پیشنهاد هوشمند  
- تصمیم‌سازی و تحلیل  
- اشتراک‌گذاری آنلاین  
- Sync بین دستگاه‌ها  

---

**پایان Spec v0.1**