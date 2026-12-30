# Tiny Staff

ערוץ Shorts מצויר, כמעט בלי מילים: עובדים זעירים וכושלים שמפעילים בסתר את החפצים בבית.

## העלאת הערוץ

- **שם:** Tiny Staff
- **Handle:** ‎@TinyStaff ו-‎@TheTinyStaff תפוסים. ‎@TinyStaffShorts החזיר "לא נמצא" בבדיקה, ולכן כנראה פנוי. YouTube יאשר בזמן היצירה.
- **תמונת פרופיל:** `avatar.png`, **באנר:** `banner.png`
- **תיאור:**

> Your fridge light doesn't turn itself on. Gus does it. He is very tired.
> Original cartoons about the tiny idiots who secretly run your house. New shorts every week.

## פרק 1: `ep01/fridge-party.mp4`

- **כותרת:** What your fridge does when you close it 🥒 #shorts
- **תיאור:** RIP Pickle. He was the BAA. #animation #funny #fridge
- **תגובה נעוצה:** Who should replace Pickle? 🍅 or 🥦
- **קהל:** ההגדרה "Made for Kids" היא החלטה שלך לפי הקהל שאליו אתה מכוון. היא מכבה תגובות ומגבילה פרסומות.

## רעיונות לפרקים הבאים

1. **Snooze**: עובד קטן בתוך השעון המעורר נלחם באגודל ענק.
2. **Autocorrect**: פקיד בטלפון מחליף מילים בביטחון מלא, ותמיד טועה.
3. **1%**: צוות הסוללה סוחב את האחוז האחרון, ואתה פותח מצלמה.
4. **One Sock**: מה עושה מכונת הכביסה עם הגרב השנייה.
5. **Toaster**: שני עובדים מתווכחים מתי להקפיץ. תמיד מאוחר מדי.
6. **Traffic Light**: הוא רואה אותך ממהר, ולוחץ על אדום.
7. **Pickle Returns**: מלפפון חדש מגיע לאודישן.

## הפקה מחדש

```bash
node render.cjs out && python3 audio.py out
```

מריצים מתוך `ep01`. נדרשים Playwright, ffmpeg ו-numpy. התנועה כולה ב-`scene.js`, והפסקול המקורי מסונתז ב-`audio.py`. מיזוג:

```bash
ffmpeg -i out/video.mp4 -i out/audio.wav -c:v libx264 -crf 19 -af loudnorm=I=-14:TP=-1.5 -ar 48000 -c:a aac -b:a 192k -shortest -movflags +faststart fridge-party.mp4
```
