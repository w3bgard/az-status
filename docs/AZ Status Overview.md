# PROJECT_OVERVIEW – AZ Status / از وضعیت

---

## 1. هدف پروژه | Project Purpose

**فارسی:**  
AZ Status یک ابزار ساده، شفاف و آفلاین برای مدیریت، ثبت و مشاهده وضعیت آیتم‌ها است. تمرکز اصلی:
- دید سریع وضعیت آیتم‌ها
- اضافه‌کردن آسان و بدون اصطکاک
- رشد تدریجی اطلاعات آیتم‌ها
- قابلیت استفاده بدون اینترنت

**English:**  
AZ Status is a simple, clear, offline tool for tracking, viewing, and managing item statuses. Main focuses:
- Quick status overview
- Easy, frictionless item addition
- Gradual enrichment of item information
- Offline usage

---

## 2. جایگاه در اکوسیستم AZ | Relation to AZ Ecosystem

- AZ Status می‌تواند بخشی از **AZ Arch** باشد یا به‌صورت مستقل استفاده شود  
- هدف: ابزاری ساده برای کاربران که وضعیت پروژه‌ها، یادگیری و محتوا را مدیریت کنند  
- نام فعلی ابزار: **AZ Status / از وضعیت**

---

## 3. دسته‌ها | Main Categories

| دسته / Category | توضیح / Description |
|----------------|------------------|
| Archive | فیلم، کتاب، سریال، تئاتر، آیتم‌های مصرف‌شده / Films, books, series, theater, consumable items |
| Learn | موضوعات یادگیری، تمرین‌ها، کار با AI / Learning topics, exercises, AI practice |
| Projects | پروژه‌های شخصی یا کاری / Personal or work projects |

❗ هر آیتم فقط در **یک دسته** قرار می‌گیرد و جابه‌جایی بین دسته‌ها انجام نمی‌شود. فیلتر و مرتب‌سازی فقط داخل همان دسته فعال است.

---

## 4. ساختار آیتم‌ها | Item Structure

**فیلدهای اصلی / Required Fields**
- `title` → عنوان آیتم / Item title  
- `category` → دسته‌بندی / Category  
- `status` → وضعیت آیتم / Status  

**فیلدهای اختیاری / Optional Fields**
- `context` → توضیح کوتاه / Short context  
- `metadata` → اطلاعات ساخت‌یافته (Archive) / Structured metadata  
- `tags` → برچسب برای فیلتر / Tags for filtering

---

## 5. وضعیت‌ها | Status

- ندیده نشده / شروع نشده → Not started / Unseen  
- در حال انجام → In progress  
- تمام شده → Completed  

**ویژگی‌ها / Properties**
- هر آیتم فقط یک وضعیت دارد  
- Status فقط روی نمایش و فیلتر اثر دارد  
- تغییر وضعیت دستی است  

---

## 6. رفتارهای کلیدی | Key Behaviors

1. **نمایش اصلی (Home)**  
   - خلاصه: فقط عنوان و Status  
   - هدف: تشخیص سریع وضعیت آیتم‌ها

2. **نمایش دسته‌ها (Category View)**  
   - نمایش کامل آیتم‌ها همراه Context و Metadata (در Archive)  
   - امکان فیلتر و Sort بر اساس Status، Tags، Title و زمان اضافه‌شدن  

3. **اضافه کردن آیتم (Add Item)**  
   - حداقل: Title + Category + Status  
   - Context و Metadata اختیاری و قابل تکمیل بعداً  

---

## 7. Offline-first

- تمام داده‌ها محلی ذخیره می‌شوند (JSON یا LocalStorage)  
- بدون اینترنت، حساب کاربری یا Cloud  
- Sync بین دستگاه‌ها فعلاً در Scope نیست  

---

## 8. خارج از Scope فعلی | Out of Scope

- AI automation  
- پیشنهاد هوشمند  
- تصمیم‌سازی و تحلیل  
- اشتراک‌گذاری آنلاین  
- Sync بین دستگاه‌ها  

---

## 9. اولویت‌های فوری برای شروع | Immediate Priorities

1. تعریف دقیق رفتارها و Status آیتم‌ها (Spec)  
2. ایجاد فایل JSON محلی و نمونه آیتم‌ها برای هر دسته  
3. طراحی اولیه UI منطقی (Wireframe) برای Desktop و Mobile  
4. اطمینان از Offline-first بودن و ثبت دستی آیتم‌ها  

---

## 10. مثال‌های اولیه | Initial Examples

### Archive
- 1984 (Book) – Status: Completed – Metadata: Author: Orwell, Year: 1949  
- Inception (Film) – Status: In Progress – Metadata: Director: Nolan, Year: 2010  
- Hamilton (Theatre) – Status: Completed – Metadata: Creator: Lin-Manuel Miranda, Year: 2015  

### Learn
- یادگیری CSS Grid – Status: In Progress  
- API AI – Status: Not Started  
- Git & GitHub – Status: Completed  

### Projects
- AZ Arch Tool – Status: In Progress  
- وب اپ آفلاین – Status: In Progress  
- نمونه JSON – Status: Completed  

---

**پایان PROJECT_OVERVIEW v0.1**
