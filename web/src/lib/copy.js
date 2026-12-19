/**
 * Central UI copy in both languages. Plain, warm, no jargon (see web/CLAUDE.md).
 * Pick a language object via the i18n provider (lib/i18n.jsx) → useLang().t.
 * Keys must stay identical across `hebrew` and `english`.
 */
export const COPY = {
  hebrew: {
    appName: 'TOM',
    tagline: 'יוצרים ספרי מישוש לילדים',

    steps: ['פתיחה', 'בניית הספר', 'יצירה', 'הורדה'],

    landing: {
      headline: 'הופכים משפט לעמוד שאפשר לגעת בו',
      sub: 'כותבים משפט בעברית, מתארים את הציור — ומקבלים עמוד מוכן להדפסה בתלת־ממד, עם ציור בולט, טקסט וברייל. בלי שום ידע טכני.',
      cta: 'בואו ניצור ספר',
      galleryTitle: 'כך נראה עמוד גמור',
    },

    builder: {
      title: 'בנו את הספר שלכם',
      bookNameLabel: 'איך נקרא לספר?',
      bookNamePlaceholder: 'למשל: עמי ותמי',
      sentenceLabel: 'מה כתוב בעמוד?',
      sentencePlaceholder: 'כתבו משפט קצר בעברית…',
      pictureLabel: 'מה רואים בציור?',
      picturePlaceholder: 'תארו במילה־שתיים, למשל: כלב, בית, פרח',
      pictureHint: 'עד שתי מילים',
      pictureTooLong: 'אפשר עד שתי מילים בלבד — נסחו מחדש בקצרה.',
      pictureRequired: 'צריך לכתוב לפחות מילה אחת.',
      addPage: 'הוסיפו עמוד',
      pagesTitle: 'העמודים בספר',
      empty: 'עוד לא הוספתם עמודים',
      generate: 'יוצרים את הספר',
      soundQuestion: 'איך הוגים?',
      imageModeLabel: 'הציור בעמוד',
      modeGenerate: 'ציור אוטומטי',
      modeUpload: 'העלאת ציור',
      modeNone: 'בלי ציור',
      uploadCta: 'גררו לכאן קובץ ציור, או לחצו לבחירה',
      uploadHint: 'PNG או JPG',
      uploadReplace: 'החליפו ציור',
      uploadRemove: 'הסירו',
      uploadError: 'לא הצלחנו לטעון את הקובץ. נסו קובץ תמונה אחר.',
      uploadProcessing: 'מעבדים…',
      uploadImageAlt: 'הציור שהעליתם',
      instructionsTitle: 'לתוצאה הכי טובה:',
      instructions: [
        'ציירו על דף לבן וחלק, בקו כהה ובולט (טוש שחור)',
        'צלמו מלמעלה באור טוב, בלי צללים',
        'שהציור ימלא את רוב התמונה',
      ],
      noneNote: 'העמוד יודפס עם הטקסט והברייל בלבד, בלי ציור.',
    },

    generate: {
      working: 'מציירים את העמוד… רגע אחד',
      waking: 'המנוע מתעורר — זה לוקח רגע בפעם הראשונה',
      page: 'עמוד',
      regenerate: 'ציירו מחדש',
      next: 'אהבתי, ממשיכים',
      failed: 'משהו השתבש ביצירת העמוד. אפשר לנסות שוב.',
      noStl: 'הציור מוכן, אך קובץ ההדפסה נכשל. אפשר לצייר מחדש.',
      allReady: 'כל העמודים מוכנים להורדה',
      retry: 'נסו שוב',
      elapsed: 'זמן היצירה',
      chooseDrawing: 'שמרנו את כל הציורים — בחרו את זה שאהבתם',
      option: 'ציור',
      selected: 'נבחר',
    },

    download: {
      title: 'העמוד מוכן!',
      sub: 'אפשר לסובב את הדגם ולראות איך ייראה במגע, ואז להוריד את הקובץ להדפסה.',
      download: 'הורידו את הקובץ להדפסה',
      printTitle: 'איך מדפיסים?',
      printBody:
        'הקובץ הוא קובץ הדפסה תלת־ממדית (STL). אפשר להדפיס במדפסת תלת־ממד ביתית, או לשלוח לבית דפוס/מעבדת הדפסה תלת־ממדית שיכינו אותו עבורכם.',
      startOver: 'יוצרים ספר חדש',
    },

    common: {
      back: 'חזרה',
      remove: 'מחיקה',
      of: 'מתוך',
      language: 'שפה',
      sec: 'ש׳',
      arrowNext: '←', // RTL: forward points left
      arrowPrev: '→',
      viewer: 'תצוגה תלת־ממדית של העמוד — אפשר לסובב',
      loading: 'טוען…',
      skipToContent: 'דלגו לתוכן',
      progress: 'התקדמות',
    },

    auth: {
      loginTitle: 'כניסה',
      signupTitle: 'הרשמה',
      username: 'שם משתמש',
      usernameHint: 'לא כתובת מייל — שם באנגלית, למשל dana123',
      password: 'סיסמה',
      loginCta: 'כניסה',
      signupCta: 'הרשמה',
      toggleToSignup: 'עוד אין לכם חשבון? הירשמו כאן',
      toggleToLogin: 'כבר יש לכם חשבון? היכנסו כאן',
      logout: 'יציאה',
      errorInvalid: 'שם המשתמש או הסיסמה שגויים',
      errorSignup: 'ההרשמה נכשלה. ייתכן ששם המשתמש כבר תפוס',
      errorUsername: 'שם המשתמש צריך לפחות 3 תווים: אותיות באנגלית, ספרות או _ . -',
      errorUsernameEmail: 'כאן כותבים שם משתמש, לא כתובת מייל. למשל: dana123',
      errorPassword: 'הסיסמה חייבת להכיל לפחות 6 תווים',
      captchaRequired: 'אנא אשרו שאינכם רובוט',
    },

    about: {
      navLabel: 'אודות',
      title: 'אודות הפרויקט',
      missionTitle: 'מי אנחנו',
      missionBody:
        'TOM — Tikkun Olam Makers — היא תנועה עולמית של מתנדבים: מפתחים, מעצבים ואנשי מקצוע שנרתמים יחד ליצירת פתרונות לאנשים עם מוגבלויות, ומשתפים אותם בחינם עם כל מי שזקוק להם.',
      eliyaTitle: 'הסיפור שלנו',
      eliyaBody:
        'הפרויקט נוצר יחד עם עמותת אלי״ה, התומכת בילדים עיוורים ולקויי ראייה בישראל, מתוך רצון פשוט: שכל הורה יוכל להכין לילד שלו ספר שקוראים בידיים. כותבים משפט, מתארים ציור — ומקבלים עמוד מוחשי שאפשר להדפיס בבית או במעבדת הדפסה.',
      linkCta: 'לאתר TOM — Tikkun Olam Makers',
      logoAlt: 'TOM — Tikkun Olam Makers',
      teamTitle: 'הצוות',
      emailLabel: 'אימייל',
      back: 'חזרה ליצירת הספר',
    },

    footer: {
      projectOf: 'פרויקט של',
    },
  },

  english: {
    appName: 'TOM',
    tagline: 'Create tactile books for blind children',

    steps: ['Start', 'Build', 'Create', 'Download'],

    landing: {
      headline: 'Turn a sentence into a page you can touch',
      sub: 'Write a sentence, describe the picture — and get a 3D-printable page with a raised drawing, text and Braille. No technical knowledge needed.',
      cta: 'Let’s make a book',
      galleryTitle: 'This is what a finished page looks like',
    },

    builder: {
      title: 'Build your book',
      bookNameLabel: 'What’s the book called?',
      bookNamePlaceholder: 'e.g. Hansel and Gretel',
      sentenceLabel: 'What does the page say?',
      sentencePlaceholder: 'Write a short word or sentence…',
      pictureLabel: 'What’s in the picture?',
      picturePlaceholder: 'A word or two, e.g. dog, house, flower',
      pictureHint: 'Up to two words',
      pictureTooLong: 'Up to two words only — please shorten it.',
      pictureRequired: 'Please enter at least one word.',
      addPage: 'Add page',
      pagesTitle: 'Pages in the book',
      empty: 'No pages added yet',
      generate: 'Create the book',
      soundQuestion: 'How is it pronounced?',
      imageModeLabel: 'Picture on the page',
      modeGenerate: 'Auto drawing',
      modeUpload: 'Upload a drawing',
      modeNone: 'No drawing',
      uploadCta: 'Drag a drawing here, or click to choose',
      uploadHint: 'PNG or JPG',
      uploadReplace: 'Replace drawing',
      uploadRemove: 'Remove',
      uploadError: 'We couldn’t load that file. Try another image.',
      uploadProcessing: 'Processing…',
      uploadImageAlt: 'The drawing you uploaded',
      instructionsTitle: 'For the best result:',
      instructions: [
        'Draw on smooth white paper with a dark, bold line (black marker)',
        'Photograph it from above in good light, no shadows',
        'Let the drawing fill most of the frame',
      ],
      noneNote: 'The page will be printed with the text and Braille only, no drawing.',
    },

    generate: {
      working: 'Drawing the page… one moment',
      waking: 'The engine is warming up — the first time takes a moment',
      page: 'Page',
      regenerate: 'Redraw',
      next: 'Looks great, continue',
      failed: 'Something went wrong creating the page. You can try again.',
      noStl: 'The drawing is ready, but the print file failed. You can redraw.',
      allReady: 'All pages are ready to download',
      retry: 'Try again',
      elapsed: 'Generation time',
      chooseDrawing: 'We kept every drawing — pick the one you like',
      option: 'Drawing',
      selected: 'Selected',
    },

    download: {
      title: 'Your page is ready!',
      sub: 'Rotate the model to see how it feels, then download the print file.',
      download: 'Download the print file',
      printTitle: 'How do I print it?',
      printBody:
        'The file is a 3D print file (STL). Print it on a home 3D printer, or send it to a print shop / 3D-printing lab to make it for you.',
      startOver: 'Create a new book',
    },

    common: {
      back: 'Back',
      remove: 'Remove',
      of: 'of',
      language: 'Language',
      sec: 's',
      arrowNext: '→', // LTR: forward points right
      arrowPrev: '←',
      viewer: '3D preview of the page — you can rotate it',
      loading: 'Loading…',
      skipToContent: 'Skip to content',
      progress: 'Progress',
    },

    auth: {
      loginTitle: 'Log in',
      signupTitle: 'Sign up',
      username: 'Username',
      usernameHint: 'Not an email — English letters or numbers, e.g. dana123',
      password: 'Password',
      loginCta: 'Log in',
      signupCta: 'Sign up',
      toggleToSignup: 'No account yet? Sign up here',
      toggleToLogin: 'Already have an account? Log in here',
      logout: 'Log out',
      errorInvalid: 'Incorrect username or password',
      errorSignup: 'Sign-up failed. That username may already be taken',
      errorUsername: 'Username needs at least 3 characters: English letters, digits, or _ . -',
      errorUsernameEmail: 'Enter a username here, not an email address. For example: dana123',
      errorPassword: 'Password must be at least 6 characters',
      captchaRequired: 'Please confirm you’re not a robot',
    },

    about: {
      navLabel: 'About',
      title: 'About the project',
      missionTitle: 'Who we are',
      missionBody:
        'TOM — Tikkun Olam Makers — is a global movement of volunteers: makers, designers and professionals who join forces to create solutions for people with disabilities, and share them freely with anyone who needs them.',
      eliyaTitle: 'Our story',
      eliyaBody:
        'The project was created together with Eliya, an Israeli organization supporting blind and visually-impaired children, out of a simple wish: that every parent could make their child a book that is read with the hands. Write a sentence, describe a picture — and get a tactile page you can print at home or at a printing lab.',
      linkCta: 'Visit TOM — Tikkun Olam Makers',
      logoAlt: 'TOM — Tikkun Olam Makers',
      teamTitle: 'The team',
      emailLabel: 'Email',
      back: 'Back to your book',
    },

    footer: {
      projectOf: 'A project of',
    },
  },
}
