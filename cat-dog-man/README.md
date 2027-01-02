# Human Loses Again

ערוץ הסרטונים של האיש, החתול והכלב. כתובת: `@HumanLosesAgain`. תמונת הפרופיל והבאנר נמצאים ב-`brand` (בנייה: `node brand/brand.cjs`, שם גם מעדכנים את התוצאה בבאנר).

**תיאור הערוץ:** One man. One cat. One dog. He has never won. Not once. New cartoon every week.

סרטון עצמאי, בלי קשר ל-Staffed By Idiots. איש אחד, כלב, חתול, וכמעט בלי מילים.

## `ep01/one-bite.mp4`

- **כותרת:** He just wanted ONE bite 🍔😭 #shorts
- **תיאור:** The cat knew exactly what he was doing. #animation #funny #cat #dog
- **תגובה נעוצה:** Would you still eat it? 🤢

## `ep02/bigger-bed.mp4`

- **כותרת:** I bought a BIGGER bed 🛏️😭 #shorts
- **תיאור:** The cat has a reverse gear. #animation #funny #cat #dog
- **תגובה נעוצה:** How much of the bed do YOU get? 👇

## `ep03/fetch.mp4`

- **כותרת:** NEVER fake throw a ball 🎾😭 #shorts
- **תיאור:** The cat learned it from the best. #animation #funny #dog #cat
- **תגובה נעוצה:** Be honest... have you ever done the fake throw? 👀

## `ep04/robot-vacuum.mp4`

- **כותרת:** Never let the cat near the POWER button 😭 #shorts
- **תיאור:** It cleans EVERYTHING. #animation #funny #cat #dog
- **תגובה נעוצה:** What would YOUR cat do with a MAX button? 🔴

## `ep05/one-normal-photo.mp4`

- **כותרת:** I just want ONE normal photo 📸😭 #shorts
- **תיאור:** 213 attempts later... #animation #funny #cat #dog
- **תגובה נעוצה:** Look at the wall in the FIRST second 👀

## הפקה מחדש

מריצים מתוך `cat-dog-man`. הכלים המשותפים נמצאים ב-`../staffed-by-idiots`.

```bash
node ../staffed-by-idiots/render.cjs ep01 out && python3 ep01/audio.py out && sh ../staffed-by-idiots/pack.sh out ep01/one-bite.mp4
```

לפרקים האחרים מחליפים ל-`ep02` ול-`ep02/bigger-bed.mp4`, ל-`ep03` ול-`ep03/fetch.mp4`, ל-`ep04` ול-`ep04/robot-vacuum.mp4`, או ל-`ep05` ול-`ep05/one-normal-photo.mp4`. עוזר הסאונד המשותף הוא `mix.py`, וחיתוך ההקלטות נעשה ב-`cut_sfx.py`.

הסאונד נבנה מהקלטות אמיתיות שבתיקייה `sfx` (כולן CC0, הרשימה ב-`sfx/SOURCES.md`) ומתזמורת דגומה. למוזיקה צריך להתקין:

```bash
apt-get update && apt-get install -y fluidsynth fluid-soundfont-gm
```

מראה התאורה, הפרווה והעומק נמצא ב-`ep01/look.js`.
