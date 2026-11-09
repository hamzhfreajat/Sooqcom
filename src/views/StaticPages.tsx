import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import Icon from "@/components/Icon";
import JsonLd from "@/components/JsonLd";
import { SUPPORT_EMAIL } from "@/lib/config";
import { aboutJsonLd, organizationJsonLd, pageMetadata } from "@/lib/seo";
import type { Locale } from "@/lib/types";

const TITLES: Record<string, Record<Locale, string>> = {
  about: { ar: "من نحن", en: "About us" },
  privacy: { ar: "سياسة الخصوصية", en: "Privacy policy" },
  terms: { ar: "شروط الاستخدام", en: "Terms of use" },
  "delete-data": { ar: "دليل حذف بيانات المستخدم", en: "User data deletion guide" },
};

const DESCRIPTIONS: Record<string, Record<Locale, string>> = {
  about: {
    ar: "تعرّف على سوقكم: منصة أردنية لإعلانات العقارات تجمع الشقق والبيوت والأراضي للبيع والإيجار في عمان وباقي المحافظات، مع أسعار السوق لكل منطقة.",
    en: "About Sooqcom: a Jordanian property platform that brings apartments, houses and land for sale and rent in Amman and every governorate together, with market prices for each area.",
  },
  privacy: {
    ar: "سياسة الخصوصية في سوقكم: البيانات التي نجمعها، كيف نستخدمها ونحميها، وحقوقك عليها.",
    en: "Sooqcom's privacy policy: the data we collect, how we use and protect it, and your rights over it.",
  },
  terms: {
    ar: "شروط استخدام موقع وتطبيق سوقكم: نشر الإعلانات، المحتوى المسموح، الخدمات المدفوعة، ومسؤولية كل طرف.",
    en: "The terms of use of the Sooqcom website and app: posting ads, allowed content, paid services and each party's responsibilities.",
  },
  "delete-data": {
    ar: "طريقة طلب حذف حسابك وبياناتك من تطبيق وموقع سوقكم، خطوة بخطوة.",
    en: "How to request the deletion of your account and data from the Sooqcom app and website, step by step.",
  },
};

export function staticMetadata(locale: Locale, page: keyof typeof TITLES): Metadata {
  return pageMetadata({ locale, title: TITLES[page][locale], description: DESCRIPTIONS[page][locale], arPath: `/${page}`, enPath: `/en/${page}` });
}

/** Structured data of the "about us" page: the page itself and the organisation it is about. */
function AboutData({ locale }: { locale: Locale }) {
  return (
    <>
      <JsonLd data={organizationJsonLd(locale)} />
      <JsonLd data={aboutJsonLd(locale, TITLES.about[locale], locale === "en" ? "/en/about" : "/about")} />
    </>
  );
}

function Legal({ children }: { children: ReactNode }) {
  return (
    <div className="container-page py-10">
      <article className="card prose-legal mx-auto max-w-3xl p-6 sm:p-10">{children}</article>
    </div>
  );
}

export function AboutPage({ locale }: { locale: Locale }) {
  if (locale === "en") {
    return (
      <Legal>
        <AboutData locale={locale} />
        <h1>About us</h1>
        <p>
          <strong>Sooqcom</strong> is a Jordanian property platform. It brings apartments, houses, villas, land and
          commercial property for sale and for rent, in Amman and every governorate of Jordan, into one place, on this
          website and in the Sooqcom app for Android and iPhone.
        </p>
        <h2>Our mission</h2>
        <p>
          Our mission is to make finding a home or selling a property in Jordan simple, transparent and trustworthy.
          Every area page shows the typical price of the listings it holds, so you can tell a fair price from an
          expensive one before you call.
        </p>
        <h2>What sets us apart</h2>
        <ul>
          <li><strong>User-focused design:</strong> an intuitive interface that puts your needs first.</li>
          <li><strong>Advanced safety:</strong> your safety is our priority. We use advanced verification systems to keep trading safe.</li>
          <li><strong>High performance:</strong> our app is built on a modern architecture with real-time updates and very fast search.</li>
        </ul>
        <h2>Contact us</h2>
        <p>
          Questions or suggestions? We would love to hear from you. Reach our support team through the Sooqcom app or
          email us at <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
        </p>
      </Legal>
    );
  }
  return (
    <Legal>
      <AboutData locale={locale} />
      <h1>من نحن</h1>
      <p>
        <strong>سوقكم</strong> منصة أردنية للعقارات. تجمع إعلانات الشقق والبيوت والفلل والأراضي والعقارات التجارية،
        للبيع وللإيجار، في عمان وجميع محافظات الأردن في مكان واحد: على هذا الموقع وفي تطبيق سوقكم لأندرويد وآيفون.
      </p>
      <h2>مهمتنا</h2>
      <p>
        مهمتنا أن نجعل البحث عن بيت أو بيع عقار في الأردن سهلاً وواضحاً وجديراً بالثقة. كل صفحة منطقة تعرض السعر
        الشائع للإعلانات الموجودة فيها، لتعرف السعر العادل من المرتفع قبل أن تتصل.
      </p>
      <h2>لماذا نتميز</h2>
      <ul>
        <li><strong>تصميم يركز على المستخدم:</strong> صممنا واجهة بديهية تضع احتياجاتك في المقام الأول.</li>
        <li><strong>أمان متقدم:</strong> سلامتك هي أولويتنا. نحن نستخدم أنظمة تحقق متطورة لضمان بيئة تداول آمنة.</li>
        <li><strong>أداء فائق السرعة:</strong> تم بناء تطبيقنا على بنية حديثة توفر تحديثات في الوقت الفعلي وعمليات بحث سريعة للغاية.</li>
      </ul>
      <h2>اتصل بنا</h2>
      <p>
        هل لديك أسئلة أو اقتراحات؟ نود أن نسمع منك. تواصل مع فريق الدعم عبر تطبيق سوقكم أو راسلنا على البريد الإلكتروني
        support@sooq-com.com.
      </p>
    </Legal>
  );
}

export function PrivacyPage({ locale }: { locale: Locale }) {
  if (locale === "en") {
    return (
      <Legal>
        <h1>Privacy policy</h1>
        <p>Last updated: {new Date().toLocaleDateString("en-GB")}</p>
        <h2>1. Introduction</h2>
        <p>
          Welcome to Sooqcom. We respect your privacy and are committed to protecting your personal data. This privacy
          policy explains how we handle your personal data when you visit our website or use our app, and tells you about
          your privacy rights.
        </p>
        <h2>2. The data we collect about you</h2>
        <p>We may collect, use, store and transfer different kinds of personal data about you, grouped as follows:</p>
        <ul>
          <li><strong>Identity data:</strong> first name, last name, username and profile picture.</li>
          <li><strong>Contact data:</strong> email address and phone numbers.</li>
          <li><strong>Technical data:</strong> internet protocol (IP) address, your login data, browser type and version, time zone setting and location.</li>
          <li><strong>Profile data:</strong> your username and password, purchases or orders made by you, your interests and preferences.</li>
        </ul>
        <h2>3. How we use your personal data</h2>
        <p>We will only use your personal data when the law allows us to. Most commonly, we will use it in the following circumstances:</p>
        <ul>
          <li>Where we need to perform the contract we are about to enter into or have entered into with you.</li>
          <li>Where it is necessary for our legitimate interests and your interests and fundamental rights do not override them.</li>
          <li>Where we need to comply with a legal or regulatory obligation.</li>
        </ul>
        <h2>4. Data security</h2>
        <p>
          We have put in place appropriate security measures to prevent your personal data from being accidentally lost,
          used or accessed in an unauthorised way, altered or disclosed. In addition, we limit access to your personal
          data to those employees, agents, contractors and other third parties who have a business need to know.
        </p>
        <h2>5. Your legal rights</h2>
        <p>
          Under certain circumstances, you have rights under data protection laws in relation to your personal data,
          including the right to request access, correction, erasure, restriction, transfer, or to object to processing.
          To request deletion of your data, please see the <Link href="/en/delete-data">data deletion guide</Link>.
        </p>
        <p>This English text is a translation; the Arabic version is the reference.</p>
      </Legal>
    );
  }
  return (
    <Legal>
      <h1>سياسة الخصوصية</h1>
      <p>آخر تحديث: {new Date().toLocaleDateString("ar-EG")}</p>
      <h2>1. مقدمة</h2>
      <p>
        مرحباً بك في سوقكم. نحن نحترم خصوصيتك ونلتزم بحماية بياناتك الشخصية. ستعلمك سياسة الخصوصية هذه بكيفية تعاملنا مع
        بياناتك الشخصية عند زيارتك لموقعنا أو استخدام تطبيقنا، وتخبرك بحقوق الخصوصية الخاصة بك.
      </p>
      <h2>2. البيانات التي نجمعها عنك</h2>
      <p>قد نقوم بجمع واستخدام وتخزين ونقل أنواع مختلفة من البيانات الشخصية الخاصة بك والتي قمنا بتجميعها معاً على النحو التالي:</p>
      <ul>
        <li><strong>بيانات الهوية:</strong> تشمل الاسم الأول واسم العائلة واسم المستخدم وصورة الملف الشخصي.</li>
        <li><strong>بيانات الاتصال:</strong> تشمل عنوان البريد الإلكتروني وأرقام الهواتف.</li>
        <li><strong>البيانات الفنية:</strong> تشمل عنوان بروتوكول الإنترنت (IP)، بيانات تسجيل الدخول الخاصة بك، نوع وإصدار المتصفح، وإعدادات المنطقة الزمنية والموقع.</li>
        <li><strong>بيانات الملف الشخصي:</strong> تشمل اسم المستخدم وكلمة المرور الخاصة بك، والمشتريات أو الطلبات التي قمت بها، واهتماماتك وتفضيلاتك.</li>
      </ul>
      <h2>3. كيف نستخدم بياناتك الشخصية</h2>
      <p>لن نستخدم بياناتك الشخصية إلا عندما يسمح لنا القانون بذلك. في أغلب الأحيان، سنستخدم بياناتك الشخصية في الظروف التالية:</p>
      <ul>
        <li>حيثما نحتاج إلى تنفيذ العقد الذي نحن على وشك إبرامه أو الذي أبرمناه معك.</li>
        <li>حيثما كان ذلك ضرورياً لمصالحنا المشروعة ولا تتجاوزها مصالحك وحقوقك الأساسية.</li>
        <li>حيثما نحتاج إلى الامتثال لالتزام قانوني أو تنظيمي.</li>
      </ul>
      <h2>4. أمن البيانات</h2>
      <p>
        لقد وضعنا تدابير أمنية مناسبة لمنع فقدان بياناتك الشخصية عن طريق الخطأ، أو استخدامها أو الوصول إليها بطريقة غير
        مصرح بها، أو تغييرها أو الكشف عنها. بالإضافة إلى ذلك، نقصر الوصول إلى بياناتك الشخصية على الموظفين والوكلاء
        والمقاولين والأطراف الثالثة الأخرى التي لديها حاجة مهنية للمعرفة.
      </p>
      <h2>5. حقوقك القانونية</h2>
      <p>
        في ظل ظروف معينة، تتمتع بحقوق بموجب قوانين حماية البيانات فيما يتعلق ببياناتك الشخصية، بما في ذلك الحق في طلب
        الوصول، والتصحيح، والمسح، والتقييد، والنقل، أو الاعتراض على المعالجة. لطلب حذف بياناتك، يرجى الاطلاع على{" "}
        <Link href="/delete-data">دليل حذف البيانات</Link>.
      </p>
    </Legal>
  );
}

function Warning({ title, children }: { title: string; children: ReactNode }) {
  return (
    <div className="mb-8 flex gap-4 rounded-xl border border-red-200 bg-red-50 p-5">
      <Icon name="alert" size={30} className="shrink-0 text-red-600" />
      <div>
        <h3 className="text-lg font-bold text-red-600">{title}</h3>
        <p className="!text-red-900">{children}</p>
      </div>
    </div>
  );
}

export function DeleteDataPage({ locale }: { locale: Locale }) {
  if (locale === "en") {
    return (
      <Legal>
        <h1>User data deletion guide</h1>
        <Warning title="Important">
          Deleting your account is permanent. All your active ads, saved items, chat history and profile information
          will be erased permanently and cannot be recovered.
        </Warning>
        <h2>How to delete your data</h2>
        <p>You can request deletion of your account and all associated data directly inside the Sooqcom app by following these steps:</p>
        <ol>
          <li>Open the <strong>Sooqcom app</strong> on your device.</li>
          <li>Make sure you are signed in to the account you want to delete.</li>
          <li>Go to the <strong>My account</strong> tab in the bottom navigation bar.</li>
          <li>Tap the <strong>Settings</strong> icon.</li>
          <li>Scroll down and select <strong>Account settings</strong>.</li>
          <li>Tap <strong>Delete account</strong>.</li>
          <li>You will be asked to confirm your decision. Read the warning carefully.</li>
          <li>Tap <strong>Confirm deletion</strong>. Your account and all associated data will be removed from our servers immediately and permanently.</li>
        </ol>
        <h2>Alternative method (request by email)</h2>
        <p>If you can no longer access the app, you can request data deletion by contacting our support team:</p>
        <ol>
          <li>Send an email to <strong>privacy@sooq-com.com</strong> from the email address linked to your account.</li>
          <li>Use the subject line: <strong>&quot;Data deletion request&quot;</strong>.</li>
          <li>In the body of the email, please include your username or the phone number linked to the account to help us identify it.</li>
        </ol>
        <p>Our team will process your request within 7 business days and will send you a confirmation email once your data has been fully erased.</p>
      </Legal>
    );
  }
  return (
    <Legal>
      <h1>دليل حذف بيانات المستخدم</h1>
      <Warning title="ملاحظة هامة">
        حذف حسابك هو إجراء دائم. سيتم مسح جميع إعلاناتك النشطة، العناصر المحفوظة، سجل الدردشة، ومعلومات الملف الشخصي بشكل
        دائم ولا يمكن استعادتها.
      </Warning>
      <h2>كيفية حذف بياناتك</h2>
      <p>يمكنك طلب حذف حسابك وجميع البيانات المرتبطة به مباشرة من داخل تطبيق سوقكم عبر اتباع الخطوات التالية:</p>
      <ol>
        <li>افتح <strong>تطبيق سوقكم</strong> على جهازك.</li>
        <li>تأكد من تسجيل الدخول إلى الحساب الذي ترغب في حذفه.</li>
        <li>انتقل إلى علامة التبويب <strong>حسابي</strong> في شريط التنقل السفلي.</li>
        <li>اضغط على أيقونة <strong>الإعدادات</strong>.</li>
        <li>قم بالتمرير لأسفل وحدد <strong>إعدادات الحساب</strong>.</li>
        <li>اضغط على <strong>حذف الحساب</strong>.</li>
        <li>سيُطلب منك تأكيد قرارك. اقرأ رسالة التحذير بعناية.</li>
        <li>اضغط على <strong>تأكيد الحذف</strong>. ستتم إزالة حسابك وجميع البيانات المرتبطة به فوراً وبشكل دائم من خوادمنا.</li>
      </ol>
      <h2>طريقة بديلة (طلب عبر البريد الإلكتروني)</h2>
      <p>إذا لم يعد بإمكانك الوصول إلى التطبيق، يمكنك طلب حذف البيانات عن طريق الاتصال بفريق الدعم لدينا:</p>
      <ol>
        <li>أرسل بريداً إلكترونياً إلى <strong>privacy@sooq-com.com</strong> من عنوان البريد الإلكتروني المرتبط بحسابك.</li>
        <li>استخدم سطر الموضوع: <strong>&quot;طلب حذف البيانات&quot;</strong>.</li>
        <li>في نص رسالة البريد الإلكتروني، يرجى ذكر اسم المستخدم الخاص بك أو رقم الهاتف المرتبط بالحساب لمساعدتنا في التعرف عليه.</li>
      </ol>
      <p>سيقوم فريقنا بمعالجة طلبك في غضون 7 أيام عمل وسنرسل لك رسالة تأكيد عبر البريد الإلكتروني بمجرد مسح بياناتك تماماً.</p>
    </Legal>
  );
}

const TERMS_UPDATED: Record<Locale, string> = { ar: "9 تشرين الثاني 2026", en: "9 November 2026" };

export function TermsPage({ locale }: { locale: Locale }) {
  if (locale === "en") {
    return (
      <Legal>
        <h1>Terms of use</h1>
        <p>Last updated: {TERMS_UPDATED.en}</p>
        <h2>1. About these terms</h2>
        <p>
          These terms govern your use of the Sooqcom website (sooq-com.com) and the Sooqcom app for Android and iPhone
          (together, &quot;Sooqcom&quot;). By using Sooqcom you agree to them. If you do not agree, please do not use it.
        </p>
        <h2>2. What Sooqcom is</h2>
        <p>
          Sooqcom is a classifieds platform for property in Jordan. It shows listings for sale and for rent and helps
          buyers and tenants contact advertisers. Sooqcom is not a real estate broker and is not a party to any
          agreement between users. Viewing, negotiating, payment and contracts are between the users concerned.
        </p>
        <p>
          Some listings are collected from public sources, such as public social media posts, to make the market easier
          to search. The owner of such a listing can ask us to correct or remove it at any time (see section 9).
        </p>
        <h2>3. Your account</h2>
        <ul>
          <li>You must give accurate information and keep your phone number and login details secure.</li>
          <li>You are responsible for everything done through your account.</li>
          <li>You can delete your account at any time from the app; see the <Link href="/en/delete-data">data deletion guide</Link>.</li>
        </ul>
        <h2>4. Posting ads</h2>
        <p>When you post an ad, you confirm that:</p>
        <ul>
          <li>You own the property or are authorised to advertise it.</li>
          <li>The price, location, photos and details are true and current, and the property is really available.</li>
          <li>You have the right to use the photos and text you upload.</li>
          <li>You will mark the ad as sold or rented, or delete it, once it is no longer available.</li>
        </ul>
        <p>
          You keep ownership of your content, and you allow Sooqcom to display, resize and publish it on the website,
          the app and Sooqcom&apos;s social media pages for as long as the ad is listed.
        </p>
        <h2>5. Content that is not allowed</h2>
        <ul>
          <li>False, misleading or duplicate ads, or ads for property that does not exist.</li>
          <li>Content that is illegal, offensive, discriminatory or that violates someone else&apos;s rights.</li>
          <li>Other people&apos;s personal data without their consent.</li>
          <li>Spam, fraud, or any attempt to collect payments or deposits before a viewing.</li>
        </ul>
        <p>
          We may edit, hide or remove any ad, and suspend any account, that breaks these terms or that we reasonably
          believe may harm users, with or without prior notice.
        </p>
        <h2>6. Paid services</h2>
        <p>
          Some services, such as promoting an ad or wallet credit, are paid. Prices are shown before you pay.
          Purchases in the app are processed by Google Play or the App Store under their own terms, including their
          refund policies. Credit is used only inside Sooqcom, cannot be transferred or exchanged for cash, and
          promotion does not guarantee a number of views, contacts or a sale. This does not affect any rights you have
          under the consumer protection laws that apply to you.
        </p>
        <h2>7. Safety and responsibility</h2>
        <p>
          We do not verify every listing and do not guarantee the accuracy of ads, the identity of advertisers, or the
          condition, ownership or legal status of any property. Always view the property and check the documents before
          paying anything. To the extent the law allows, Sooqcom is not liable for losses arising from dealings between
          users or from relying on a listing.
        </p>
        <h2>8. Intellectual property</h2>
        <p>
          The Sooqcom name, logo, design and software belong to Sooqcom. You may not copy them, or copy listings from
          Sooqcom in bulk or by automated means, without our written permission.
        </p>
        <h2>9. Reporting and removal requests</h2>
        <p>
          To report an ad, or to ask us to correct or remove a listing that belongs to you, use the report option in
          the app or email <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> with the ad link.
        </p>
        <h2>10. Privacy</h2>
        <p>How we handle personal data is explained in our <Link href="/en/privacy">privacy policy</Link>.</p>
        <h2>11. Changes and governing law</h2>
        <p>
          We may update these terms; the date above shows the latest version, and continuing to use Sooqcom means you
          accept it. These terms are governed by the laws of the Hashemite Kingdom of Jordan.
        </p>
        <h2>12. Contact</h2>
        <p>
          Questions about these terms: <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
        </p>
        <p>This English text is a translation; the Arabic version is the reference.</p>
      </Legal>
    );
  }
  return (
    <Legal>
      <h1>شروط الاستخدام</h1>
      <p>آخر تحديث: {TERMS_UPDATED.ar}</p>
      <h2>1. عن هذه الشروط</h2>
      <p>
        تنظّم هذه الشروط استخدامك لموقع سوقكم (sooq-com.com) وتطبيق سوقكم على أندرويد وآيفون (ويُشار إليهما معاً بـ
        &quot;سوقكم&quot;). باستخدامك سوقكم فأنت توافق على هذه الشروط، وإذا لم توافق عليها فيُرجى عدم استخدامه.
      </p>
      <h2>2. ما هو سوقكم</h2>
      <p>
        سوقكم منصة إعلانات مبوّبة للعقارات في الأردن، تعرض عقارات للبيع وللإيجار وتسهّل تواصل الباحثين مع المعلنين.
        سوقكم ليس وسيطاً عقارياً وليس طرفاً في أي اتفاق بين المستخدمين، فالمعاينة والتفاوض والدفع والعقود تتم بين
        الأطراف المعنية مباشرة.
      </p>
      <p>
        بعض الإعلانات تُجمع من مصادر عامة، مثل المنشورات العامة على مواقع التواصل الاجتماعي، لتسهيل البحث في السوق.
        يحق لصاحب أي إعلان منها أن يطلب تصحيحه أو حذفه في أي وقت (انظر البند 9).
      </p>
      <h2>3. حسابك</h2>
      <ul>
        <li>عليك تقديم معلومات صحيحة والمحافظة على أمان رقم هاتفك وبيانات دخولك.</li>
        <li>أنت مسؤول عن كل ما يتم من خلال حسابك.</li>
        <li>يمكنك حذف حسابك في أي وقت من التطبيق، راجع <Link href="/delete-data">دليل حذف البيانات</Link>.</li>
      </ul>
      <h2>4. نشر الإعلانات</h2>
      <p>عند نشرك إعلاناً فإنك تؤكد أن:</p>
      <ul>
        <li>العقار ملكك أو أنك مفوّض بالإعلان عنه.</li>
        <li>السعر والموقع والصور والتفاصيل صحيحة ومحدّثة، وأن العقار متاح فعلاً.</li>
        <li>لديك الحق في استخدام الصور والنصوص التي ترفعها.</li>
        <li>ستعلّم الإعلان كمباع أو مؤجَّر، أو تحذفه، عندما لا يعود العقار متاحاً.</li>
      </ul>
      <p>
        يبقى المحتوى ملكاً لك، وتمنح سوقكم الإذن بعرضه وتعديل حجم صوره ونشره على الموقع والتطبيق وصفحات سوقكم على
        مواقع التواصل الاجتماعي طوال مدة نشر الإعلان.
      </p>
      <h2>5. المحتوى غير المسموح</h2>
      <ul>
        <li>الإعلانات الكاذبة أو المضللة أو المكررة، أو الإعلان عن عقار غير موجود.</li>
        <li>أي محتوى مخالف للقانون أو مسيء أو تمييزي أو يعتدي على حقوق الآخرين.</li>
        <li>نشر بيانات شخصية لغيرك دون موافقته.</li>
        <li>الرسائل المزعجة أو الاحتيال، أو طلب دفعات أو عربون قبل معاينة العقار.</li>
      </ul>
      <p>
        يحق لنا تعديل أو إخفاء أو حذف أي إعلان، وإيقاف أي حساب، يخالف هذه الشروط أو نرى بشكل معقول أنه قد يضر
        بالمستخدمين، مع إشعار مسبق أو بدونه.
      </p>
      <h2>6. الخدمات المدفوعة</h2>
      <p>
        بعض الخدمات مدفوعة، مثل ترويج الإعلانات أو شحن رصيد المحفظة، وتظهر أسعارها قبل الدفع. تتم المشتريات داخل
        التطبيق عبر Google Play أو App Store وفق شروطهما، بما فيها سياسات استرداد المبالغ. يُستخدم الرصيد داخل سوقكم
        فقط، ولا يمكن تحويله أو استبداله بالنقود، والترويج لا يضمن عدداً معيناً من المشاهدات أو الاتصالات أو إتمام البيع.
        ولا يمس ذلك أي حقوق تمنحك إياها قوانين حماية المستهلك المطبّقة عليك.
      </p>
      <h2>7. السلامة والمسؤولية</h2>
      <p>
        لا نتحقق من كل إعلان، ولا نضمن دقة الإعلانات أو هوية المعلنين أو حالة العقار أو ملكيته أو وضعه القانوني. عاين
        العقار وتحقق من الأوراق دائماً قبل دفع أي مبلغ. وبالقدر الذي يسمح به القانون، لا يتحمل سوقكم مسؤولية أي خسارة
        تنتج عن التعامل بين المستخدمين أو عن الاعتماد على إعلان.
      </p>
      <h2>8. الملكية الفكرية</h2>
      <p>
        اسم سوقكم وشعاره وتصميمه وبرمجياته ملك لسوقكم. لا يجوز نسخها، ولا نسخ الإعلانات من سوقكم بكميات كبيرة أو
        بوسائل آلية، دون إذن كتابي منا.
      </p>
      <h2>9. الإبلاغ وطلبات الحذف</h2>
      <p>
        للإبلاغ عن إعلان، أو لطلب تصحيح أو حذف إعلان يخصك، استخدم خيار الإبلاغ في التطبيق أو راسلنا على{" "}
        <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a> مع رابط الإعلان.
      </p>
      <h2>10. الخصوصية</h2>
      <p>توضح <Link href="/privacy">سياسة الخصوصية</Link> طريقة تعاملنا مع البيانات الشخصية.</p>
      <h2>11. التعديلات والقانون المطبّق</h2>
      <p>
        قد نحدّث هذه الشروط، ويبيّن التاريخ أعلاه آخر نسخة، واستمرارك في استخدام سوقكم يعني موافقتك عليها. تخضع هذه
        الشروط لقوانين المملكة الأردنية الهاشمية.
      </p>
      <h2>12. التواصل</h2>
      <p>
        لأي سؤال عن هذه الشروط: <a href={`mailto:${SUPPORT_EMAIL}`}>{SUPPORT_EMAIL}</a>.
      </p>
    </Legal>
  );
}
