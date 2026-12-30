# Staffed By Idiots

ערוץ Shorts מצויר, כמעט בלי מילים: עובדים זעירים וכושלים שמפעילים בסתר את החפצים בבית.

## העלאת הערוץ

- **שם:** Staffed By Idiots
- **Handle:** ‎@StaffedByIdiots. בבדיקה לא נמצא ערוץ כזה, ולכן כנראה פנוי. YouTube יאשר בזמן היצירה.
- **תמונת פרופיל:** `avatar.png`, **באנר:** `banner.png`
- **תיאור:**

> Your fridge light doesn't turn itself on. Gus does it. He is very tired.
> Original cartoons about the tiny staff who secretly run your house. They are doing their best. It is not enough. New shorts every week.

## פרק 1: `ep01/fridge-party.mp4`

- **כותרת:** What your fridge does when you close it 🥒 #shorts
- **תיאור:** RIP Pickle. He was the BAA. #animation #funny #fridge
- **תגובה נעוצה:** Who should replace Pickle? 🍅 or 🥦
- **קהל:** ההגדרה "Made for Kids" היא החלטה שלך לפי הקהל שאליו אתה מכוון. היא מכבה תגובות ומגבילה פרסומות.

## פרק 2: `ep02/autocorrect.mp4`

- **כותרת:** I'm a duck today 🦆 #shorts
- **תיאור:** Otto is always right. Kevin is unemployed. #animation #funny #autocorrect
- **תגובה נעוצה:** What's the worst thing autocorrect ever did to you?

## פרק 3: `ep03/toaster.mp4`

- **כותרת:** The guys inside your toaster 🍞🔥 #shorts
- **תיאור:** Pip says now. Burt says wait. Nobody wins. #animation #funny #toast
- **תגובה נעוצה:** What number is your toaster on? Be honest.

## פרק 4: `ep04/popcorn.mp4`

- **כותרת:** The guy who runs your microwave 🍿 #shorts
- **תיאור:** He had one button. Mike leaned on it. #animation #funny #popcorn
- **תגובה נעוצה:** Be honest: do you eat the ones that didn't pop?

## רעיונות לפרקים הבאים

1. **Snooze**: עובד קטן בתוך השעון המעורר נלחם באגודל ענק.
2. **1%**: צוות הסוללה סוחב את האחוז האחרון, ואתה פותח מצלמה.
3. **One Sock**: מה עושה מכונת הכביסה עם הגרב השנייה.
4. **Traffic Light**: הוא רואה אותך ממהר, ולוחץ על אדום.
5. **Pickle Returns**: מלפפון חדש מגיע לאודישן.

## הפקה מחדש

נדרשים Playwright, ffmpeg ו-numpy. מריצים מתוך `staffed-by-idiots`:

```bash
node render.cjs ep02 out && python3 ep02/audio.py out && sh pack.sh out ep02/autocorrect.mp4
```

לפרק 1 מחליפים את `ep02` ב-`ep01` ואת שם הקובץ. הכלים המשותפים לפרקים הבאים: `lib.js` (ציור) ו-`synth.py` (סאונד).
