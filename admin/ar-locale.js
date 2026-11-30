// Arabic interface for Decap CMS (it ships without one). Loaded by admin/index.html.
CMS.registerLocale("ar", {
 "auth": {
  "login": "تسجيل الدخول",
  "loggingIn": "جارٍ تسجيل الدخول...",
  "loginWithNetlifyIdentity": "الدخول عبر Netlify Identity",
  "loginWithAzure": "Login with Azure",
  "loginWithBitbucket": "الدخول بحساب Bitbucket",
  "loginWithGitHub": "الدخول بحساب GitHub",
  "loginWithGitLab": "الدخول بحساب GitLab",
  "loginWithGitea": "Login with Gitea",
  "loginWithForgejo": "Login with Forgejo",
  "errors": {
   "email": "اكتب بريدك الإلكتروني.",
   "password": "اكتب كلمة المرور.",
   "identitySettings": "تعذّر الوصول إلى إعدادات الهوية."
  }
 },
 "app": {
  "header": {
   "content": "المقالات",
   "workflow": "سير التحرير",
   "deploys": "النشر",
   "deploysDeployed": "تم النشر",
   "deploysPublishing": "جارٍ النشر…",
   "deploysBuilding": "جارٍ البناء",
   "deploysFailed": "فشل البناء",
   "media": "الصور والملفات",
   "quickAdd": "إضافة سريعة"
  },
  "app": {
   "errorHeader": "خطأ في تحميل إعدادات لوحة التحرير",
   "configErrors": "أخطاء في الإعدادات",
   "checkConfigYml": "راجع ملف config.yml.",
   "loadingConfig": "جارٍ تحميل الإعدادات...",
   "waitingBackend": "جارٍ الاتصال بـ GitHub..."
  },
  "notFoundPage": {
   "header": "الصفحة غير موجودة"
  }
 },
 "collection": {
  "sidebar": {
   "collections": "الأقسام",
   "allCollections": "كل الأقسام",
   "searchAll": "ابحث في الكل",
   "searchIn": "ابحث في"
  },
  "collectionTop": {
   "sortBy": "ترتيب حسب",
   "viewAs": "طريقة العرض",
   "viewAsList": "عرض كقائمة",
   "viewAsGrid": "عرض كبطاقات",
   "newButton": "＋ %{collectionLabel}",
   "newButtonAriaLabel": "إنشاء %{collectionLabel}",
   "ascending": "تصاعدي",
   "descending": "تنازلي",
   "searchResults": "نتائج البحث عن \"%{searchTerm}\"",
   "searchResultsInCollection": "نتائج البحث عن \"%{searchTerm}\" في %{collection}",
   "filterBy": "تصفية",
   "groupBy": "تجميع حسب"
  },
  "entries": {
   "loadingEntries": "جارٍ تحميل المقالات...",
   "cachingEntries": "جارٍ تجهيز المقالات...",
   "longerLoading": "قد يستغرق هذا بضع دقائق",
   "noEntries": "لا توجد مقالات بعد",
   "unpublishedHeader": "غير منشور"
  },
  "groups": {
   "other": "أخرى",
   "negateLabel": "ليس %{label}"
  },
  "defaultFields": {
   "author": {
    "label": "الكاتب"
   },
   "updatedOn": {
    "label": "آخر تعديل"
   }
  }
 },
 "editor": {
  "editorControl": {
   "field": {
    "optional": "اختياري",
    "widgetLabel": "حقل %{widgetLabel}"
   }
  },
  "editorControlPane": {
   "widget": {
    "required": "حقل \"%{fieldLabel}\" مطلوب.",
    "regexPattern": "قيمة \"%{fieldLabel}\" غير صحيحة: %{pattern}.",
    "processing": "جارٍ معالجة \"%{fieldLabel}\".",
    "range": "يجب أن يكون \"%{fieldLabel}\" بين %{minValue} و%{maxValue}.",
    "min": "يجب أن يكون \"%{fieldLabel}\" على الأقل %{minValue}.",
    "max": "يجب أن يكون \"%{fieldLabel}\" %{maxValue} أو أقل.",
    "rangeCount": "يجب أن يحتوي \"%{fieldLabel}\" على %{minCount} إلى %{maxCount} عناصر.",
    "rangeCountExact": "يجب أن يحتوي \"%{fieldLabel}\" على %{count} عناصر بالضبط.",
    "rangeMin": "يجب أن يحتوي \"%{fieldLabel}\" على %{minCount} عناصر على الأقل.",
    "rangeMax": "يجب أن يحتوي \"%{fieldLabel}\" على %{maxCount} عناصر أو أقل.",
    "invalidPath": "المسار '%{path}' غير صالح",
    "pathExists": "المسار '%{path}' موجود مسبقًا"
   },
   "i18n": {
    "writingInLocale": "اللغة: %{locale}",
    "copyFromLocale": "انسخ المحتوى من اللغة الأخرى",
    "copyFromLocaleConfirm": "هل تريد نسخ المحتوى من %{locale}؟\nسيُستبدل كل ما كتبته في هذه اللغة."
   }
  },
  "editor": {
   "onLeavePage": "هل تريد مغادرة الصفحة؟ قد تفقد التعديلات غير المحفوظة.",
   "onUpdatingWithUnsavedChanges": "لديك تعديلات غير محفوظة، احفظها أولًا.",
   "onPublishingNotReady": "غيّر الحالة إلى \"جاهز\" قبل النشر.",
   "onPublishingWithUnsavedChanges": "لديك تعديلات غير محفوظة، احفظها قبل النشر.",
   "onPublishing": "هل تريد نشر هذا المقال؟",
   "onUnpublishing": "هل تريد إلغاء نشر هذا المقال؟",
   "onDeleteWithUnsavedChanges": "هل تريد حذف هذا المقال المنشور مع تعديلاتك غير المحفوظة؟",
   "onDeletePublishedEntry": "هل تريد حذف هذا المقال نهائيًا من الموقع؟",
   "onDeleteUnpublishedChangesWithUnsavedChanges": "سيتم حذف كل التعديلات غير المنشورة وغير المحفوظة. هل تريد المتابعة؟",
   "onDeleteUnpublishedChanges": "سيتم حذف كل التعديلات غير المنشورة. هل تريد المتابعة؟",
   "loadingEntry": "جارٍ تحميل المقال...",
   "confirmLoadBackup": "وجدنا نسخة محفوظة تلقائيًا من هذا المقال لم تُنشر. هل تريد استعادتها؟"
  },
  "editorInterface": {
   "toggleI18n": "إظهار اللغتين جنبًا إلى جنب",
   "togglePreview": "إظهار/إخفاء المعاينة",
   "toggleScrollSync": "مزامنة التمرير",
   "toggleNotes": "إظهار الملاحظات"
  },
  "editorNotesPane": {
   "title": "ملاحظات",
   "emptyState": "لا توجد ملاحظات بعد.",
   "addNote": "إضافة ملاحظة",
   "addPlaceholder": "اكتب ملاحظة...",
   "editPlaceholder": "عدّل الملاحظة...",
   "save": "حفظ",
   "cancel": "إلغاء",
   "edit": "تعديل",
   "delete": "حذف",
   "resolve": "تم",
   "unresolve": "إعادة فتح",
   "confirmDelete": "هل تريد حذف هذه الملاحظة؟",
   "shortcut": "اضغط Ctrl+Enter لإضافة الملاحظة بسرعة"
  },
  "editorToolbar": {
   "publishing": "جارٍ النشر...",
   "publish": "نشر",
   "published": "منشور",
   "unpublish": "إلغاء النشر",
   "duplicate": "نسخ المقال",
   "unpublishing": "جارٍ إلغاء النشر...",
   "publishAndCreateNew": "انشر وابدأ مقالًا جديدًا",
   "publishAndDuplicate": "انشر وأنشئ نسخة",
   "deleteUnpublishedChanges": "حذف التعديلات غير المنشورة",
   "deleteUnpublishedEntry": "حذف المقال غير المنشور",
   "deletePublishedEntry": "حذف المقال المنشور",
   "deleteEntry": "حذف المقال",
   "saving": "جارٍ الحفظ...",
   "save": "حفظ",
   "statusInfoTooltipDraft": "المقال مسودة.",
   "statusInfoTooltipInReview": "المقال قيد المراجعة.",
   "deleting": "جارٍ الحذف...",
   "updating": "جارٍ التحديث...",
   "status": "الحالة: %{status}",
   "backCollection": " تكتب في قسم %{collectionLabel}",
   "unsavedChanges": "تعديلات غير محفوظة",
   "changesSaved": "تم حفظ التعديلات",
   "draft": "مسودة",
   "inReview": "قيد المراجعة",
   "ready": "جاهز",
   "publishNow": "انشر الآن",
   "deployPreviewPendingButtonLabel": "تحقق من المعاينة",
   "deployPreviewButtonLabel": "عرض المعاينة",
   "deployButtonLabel": "عرض في الموقع"
  },
  "editorWidgets": {
   "markdown": {
    "bold": "عريض",
    "italic": "مائل",
    "strikethrough": "يتوسطه خط",
    "code": "كود",
    "link": "رابط",
    "linkPrompt": "اكتب عنوان الرابط",
    "headings": "العناوين",
    "quote": "اقتباس",
    "bulletedList": "قائمة نقطية",
    "numberedList": "قائمة مرقّمة",
    "addComponent": "إدراج عنصر",
    "richText": "محرر مرئي",
    "markdown": "Markdown",
    "toggleMode": {
     "rich": "التبديل إلى المحرر المرئي",
     "markdown": "التبديل إلى Markdown"
    }
   },
   "image": {
    "choose": "اختر صورة",
    "chooseMultiple": "اختر صورًا",
    "chooseUrl": "أدرج من رابط",
    "replaceUrl": "استبدل برابط",
    "promptUrl": "اكتب رابط الصورة",
    "chooseDifferent": "اختر صورة أخرى",
    "addMore": "أضف صورًا",
    "remove": "إزالة الصورة",
    "removeAll": "إزالة كل الصور"
   },
   "file": {
    "choose": "اختر ملفًا",
    "chooseUrl": "أدرج من رابط",
    "chooseMultiple": "اختر ملفات",
    "replaceUrl": "استبدل برابط",
    "promptUrl": "اكتب رابط الملف",
    "chooseDifferent": "اختر ملفًا آخر",
    "addMore": "أضف ملفات",
    "remove": "إزالة الملف",
    "removeAll": "إزالة كل الملفات"
   },
   "unknownControl": {
    "noControl": "No control for widget '%{widget}'."
   },
   "unknownPreview": {
    "noPreview": "No preview for widget '%{widget}'."
   },
   "headingOptions": {
    "headingOne": "عنوان 1",
    "headingTwo": "عنوان 2",
    "headingThree": "عنوان 3",
    "headingFour": "عنوان 4",
    "headingFive": "عنوان 5",
    "headingSix": "عنوان 6"
   },
   "datetime": {
    "now": "الآن",
    "clear": "مسح",
    "setToNow": "اجعل %{fieldLabel} الآن"
   },
   "list": {
    "add": "إضافة %{item}",
    "addType": "إضافة %{item}"
   },
   "object": {
    "expand": "توسيع",
    "collapse": "طي"
   }
  }
 },
 "mediaLibrary": {
  "mediaLibraryCard": {
   "draft": "مسودة",
   "copy": "نسخ",
   "copyUrl": "نسخ الرابط",
   "copyPath": "نسخ المسار",
   "copyName": "نسخ الاسم",
   "copied": "تم النسخ"
  },
  "mediaLibrary": {
   "onDelete": "هل تريد حذف الملفات المحددة؟",
   "fileTooLarge": "الملف كبير جدًا.\nالحد الأقصى %{size} كيلوبايت."
  },
  "mediaLibraryModal": {
   "loading": "جارٍ التحميل...",
   "close": "إغلاق",
   "noResults": "لا توجد نتائج.",
   "noAssetsFound": "لا توجد ملفات.",
   "noImagesFound": "لا توجد صور.",
   "private": "خاص ",
   "images": "الصور",
   "mediaAssets": "الملفات",
   "search": "بحث...",
   "uploading": "جارٍ الرفع...",
   "upload": "رفع صورة",
   "download": "تنزيل",
   "deleting": "جارٍ الحذف...",
   "deleteSelected": "حذف المحدد",
   "chooseSelected": "استخدم المحدد"
  }
 },
 "ui": {
  "default": {
   "goBackToSite": "العودة إلى الموقع"
  },
  "errorBoundary": {
   "title": "خطأ",
   "details": "حدث خطأ. يمكنك ",
   "reportIt": "الإبلاغ عنه على GitHub.",
   "detailsHeading": "التفاصيل",
   "privacyWarning": "Opening an issue pre-populates it with the error message and debugging data.\nPlease verify the information is correct and remove sensitive data if exists.",
   "recoveredEntry": {
    "heading": "نسخة مستعادة",
    "warning": "انسخ هذا النص واحفظه في مكان آمن قبل مغادرة الصفحة!",
    "copyButtonLabel": "نسخ"
   }
  },
  "settingsDropdown": {
   "logOut": "تسجيل الخروج",
   "account": "خيارات الحساب"
  },
  "deploys": {
   "heading": "عمليات النشر",
   "refresh": "تحديث",
   "refreshing": "جارٍ التحديث…",
   "viewSite": "عرض الموقع",
   "summaryPublishing": "Publishing %{count} change(s) — waiting for your site to build.",
   "summaryBuilding": "جارٍ بناء موقعك.",
   "summaryLive": "Your latest change is live. Deployed %{time}.",
   "summaryFailed": "فشل آخر بناء، وآخر تعديل لم يظهر في الموقع بعد.",
   "summaryUnknown": "No deploy has been reported for this site yet.",
   "loadError": "Could not load deploys: %{details}",
   "multipleTargets": "Deploys are reported from more than one place: %{targets}.",
   "emptyConfigured": "Nothing recorded yet. If this site deploys on Netlify, add the deploy webhook in your Decap Turbo dashboard — Netlify does not report branch or production deploys to your git provider. Other hosts report automatically.",
   "emptyUnknown": "Loading deploys…",
   "liveOnBranchHint": "The current deploy of this branch, served at the branch's own URL — not the published site.",
   "stalledHint": "This build was still running when your host last mentioned it, and nothing has been reported since. A deploy preview whose branch was deleted mid-build ends this way.",
   "columnState": "State",
   "columnEntry": "Saved entry",
   "columnWhere": "Published to",
   "columnTarget": "Reported by",
   "columnCommit": "Commit",
   "columnWhen": "When",
   "state": {
    "pending": "Queued",
    "building": "Building",
    "live": "Live",
    "deployed": "Deployed",
    "failed": "Failed",
    "canceled": "Superseded",
    "stalled": "Unknown"
   }
  },
  "toast": {
   "onFailToLoadEntries": "تعذّر تحميل المقال: %{details}",
   "onFailToLoadDeployPreview": "تعذّر تحميل المعاينة: %{details}",
   "onFailToPersist": "تعذّر حفظ المقال: %{details}",
   "onFailToDelete": "تعذّر حذف المقال: %{details}",
   "onFailToUpdateStatus": "تعذّر تحديث الحالة: %{details}",
   "missingRequiredField": "نسيت حقلًا مطلوبًا. أكمله ثم احفظ.",
   "entrySaved": "تم الحفظ",
   "entryPublishing": "تم الحفظ · جارٍ النشر…",
   "entryLive": "تعديلك على “%{entry}” ظهر في الموقع",
   "entriesLive": "%{count} changes are live",
   "entryDeployFailed": "فشل بناء الموقع",
   "viewSite": "عرض",
   "viewEntry": "عرض المقال",
   "viewBuildLog": "View build log",
   "entryPublished": "تم نشر المقال، وسيظهر في الموقع خلال دقيقة تقريبًا",
   "entryUnpublished": "تم إلغاء النشر",
   "onFailToPublishEntry": "تعذّر النشر: %{details}",
   "onFailToUnpublishEntry": "تعذّر إلغاء النشر: %{details}",
   "entryUpdated": "تم تحديث الحالة",
   "onDeleteUnpublishedChanges": "تم حذف التعديلات غير المنشورة",
   "noteAdded": "Note added",
   "onFailToAddNote": "Failed to add note: %{details}",
   "noteUpdated": "Note updated",
   "onFailToUpdateNote": "Failed to update note: %{details}",
   "noteDeleted": "Note deleted",
   "onFailToDeleteNote": "Failed to delete note: %{details}",
   "noteResolved": "Note resolved",
   "noteReopened": "Note reopened",
   "onFailToToggleNote": "Failed to toggle note resolution: %{details}",
   "onFailToAuth": "%{details}",
   "onLoggedOut": "تم تسجيل خروجك. انسخ ما كتبته ثم سجّل الدخول من جديد",
   "onBackendDown": "خدمة GitHub تواجه مشكلة حاليًا. التفاصيل: %{details}"
  }
 },
 "workflow": {
  "workflow": {
   "loading": "جارٍ تحميل المسودات",
   "workflowHeading": "سير التحرير",
   "newPost": "مقال جديد",
   "description": "%{smart_count} entry waiting for review, %{readyCount} ready to go live. |||| %{smart_count} entries waiting for review, %{readyCount} ready to go live. ",
   "dateFormat": "MMMM D"
  },
  "workflowCard": {
   "lastChange": "%{date} by %{author}",
   "lastChangeNoAuthor": "%{date}",
   "lastChangeNoDate": "by %{author}",
   "deleteChanges": "Delete changes",
   "deleteNewEntry": "Delete new entry",
   "publishChanges": "Publish changes",
   "publishNewEntry": "Publish new entry"
  },
  "workflowList": {
   "onDeleteEntry": "هل تريد حذف هذا المقال؟",
   "onPublishingNotReadyEntry": "Only items with a \"Ready\" status can be published. Please drag the card to the \"Ready\" column to enable publishing.",
   "onPublishEntry": "هل تريد نشر هذا المقال؟",
   "draftHeader": "مسودات",
   "inReviewHeader": "قيد المراجعة",
   "readyHeader": "جاهز",
   "currentEntries": "%{smart_count} entry |||| %{smart_count} entries"
  }
 }
});
