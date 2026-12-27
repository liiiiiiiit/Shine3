import type { AddonId, AreaTier, FurnitureItemId } from '../utils/pricing';
import type { BookingServiceKey, Lang } from '../utils/booking';

export type { Lang };

export interface ServiceItem {
  id: string;
  number: string;
  kicker: string;
  title: string;
  description: string;
  features: string[];
  priceLabel: string;
  note?: string;
  bookingKey: BookingServiceKey;
  image?: string;
  imageAlt?: string;
  featured?: boolean;
}

export interface SiteContent {
  nav: {
    services: string;
    pricing: string;
    process: string;
    about: string;
    contact: string;
    cta: string;
    menuLabel: string;
    closeMenuLabel: string;
  };
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    primaryCta: string;
    secondaryCta: string;
    imageCaption: string;
    imageAlt: string;
    highlights: { label: string; detail: string }[];
  };
  servicesSection: {
    kicker: string;
    heading: string;
    subheading: string;
    bookAction: string;
    items: ServiceItem[];
  };
  pricingSection: {
    kicker: string;
    heading: string;
    subheading: string;
    tabs: {
      apartment: string;
      area: string;
      furniture: string;
    };
    apartment: {
      maintenanceTitle: string;
      maintenanceSub: string;
      generalTitle: string;
      generalSub: string;
      roomLabels: Record<1 | 2 | 3 | 4, string>;
      maintenanceIncludedLabel: string;
      maintenanceIncludedText: string;
      maintenanceAddonsLabel: string;
      addonLabels: Record<AddonId, string>;
      generalIncludedLabel: string;
      generalIncludedText: string;
      generalPhotoNote: string;
      bookMaintenance: string;
      bookGeneral: string;
    };
    area: {
      title: string;
      subtitle: string;
      unit: string;
      fromPrefix: string;
      tiers: Record<AreaTier, { title: string; subtitle: string; note?: string }>;
      areaInputLabel: string;
      renovationNote: string;
      bookArea: string;
    };
    furniture: {
      title: string;
      subtitle: string;
      minOrderLabel: string;
      minOrderHint: string;
      items: Record<FurnitureItemId, { title: string; subtitle: string }>;
      includedTitle: string;
      included: string[];
      notesTitle: string;
      notes: string[];
      bookFurniture: string;
    };
    estimator: {
      title: string;
      estimatedTotal: string;
      rangeNote: string;
      selectItemsHint: string;
      minAppliedNote: string;
      extraBathroomToggle: string;
      extraBathroomNote: string;
      applyToBooking: string;
      roomsLabel: string;
      typeLabel: string;
    };
    rules: {
      roomsTitle: string;
      roomsDesc: string;
      adjustTitle: string;
      adjustDesc: string;
    };
  };
  processSection: {
    kicker: string;
    heading: string;
    subheading: string;
    steps: { number: string; title: string; description: string }[];
  };
  principlesSection: {
    kicker: string;
    heading: string;
    subheading: string;
    items: { title: string; description: string }[];
    teamCaption: string;
    teamAlt: string;
  };
  faqSection: {
    kicker: string;
    heading: string;
    items: { question: string; answer: string }[];
  };
  contactSection: {
    kicker: string;
    heading: string;
    subheading: string;
    phoneLabel: string;
    addressLabel: string;
    addressValue: string;
    hoursLabel: string;
    hoursValue: string;
    socialsLabel: string;
    formTitle: string;
    formSubtitle: string;
    fields: {
      name: string;
      namePlaceholder: string;
      phone: string;
      phonePlaceholder: string;
      service: string;
      date: string;
      datePlaceholder: string;
      address: string;
      addressPlaceholder: string;
      notes: string;
      notesPlaceholder: string;
    };
    serviceOptions: Record<BookingServiceKey, string>;
    errors: {
      nameRequired: string;
      phoneRequired: string;
      phoneInvalid: string;
    };
    submitTelegram: string;
    callDirect: string;
    success: {
      title: string;
      description: string;
      openTelegram: string;
      copyButton: string;
      copiedButton: string;
      newRequest: string;
    };
  };
  footer: {
    bio: string;
    servicesTitle: string;
    connectTitle: string;
    hoursShort: string;
    rights: string;
  };
}

export const SITE_CONTENT: Record<Lang, SiteContent> = {
  hy: {
    nav: {
      services: 'Ծառայություններ',
      pricing: 'Գներ',
      process: 'Գործընթաց',
      about: 'Սկզբունքներ',
      contact: 'Կապ',
      cta: 'Պատվիրել մաքրում',
      menuLabel: 'Բացել մենյուն',
      closeMenuLabel: 'Փակել մենյուն',
    },
    hero: {
      eyebrow: 'Երևան և հարակից մարզեր · Ամեն օր 09:00–21:00',
      title: 'Պրոֆեսիոնալ մաքրում և քիմմաքրում Երևանում',
      subtitle:
        'Տների, բնակարանների, գրասենյակների և կոմերցիոն տարածքների խորքային մաքրում։ Աշխատում ենք գերմանական Kärcher սարքավորումներով և հակաալերգիկ էկո-միջոցներով։',
      primaryCta: 'Հաշվել և պատվիրել',
      secondaryCta: 'Դիտել ծառայությունները',
      imageCaption: 'Բազմոցների քիմմաքրում, հատակի փայլեցում և ապակիների լվացում',
      imageAlt: 'Shine Cleaning մասնագիտական թիմը մաքրում է ժամանակակից բնակարան',
      highlights: [
        { label: 'Ֆիքսված գին', detail: 'Արժեքը համաձայնեցվում է նախապես' },
        { label: 'Վճարումը ստուգումից հետո', detail: 'Անձամբ ընդունում եք արդյունքը' },
        { label: 'Kärcher տեխնիկա', detail: 'Գերմանական պրոֆեսիոնալ սարքավորումներ' },
        { label: 'Էկո-նյութեր', detail: 'Անվտանգ երեխաների և կենդանիների համար' },
      ],
    },
    servicesSection: {
      kicker: 'Ծառայություններ',
      heading: 'Մաքրման լուծումներ յուրաքանչյուր տարածքի համար',
      subheading:
        'Բոլոր նյութերն ու սարքավորումները բերում ենք մեզ հետ։ Դուք վճարում եք աշխատանքն ավարտելուց և որակը ստուգելուց հետո։',
      bookAction: 'Պատվիրել',
      items: [
        {
          id: 'post-renovation',
          number: '01',
          kicker: 'Գլխավոր ուղղություն',
          title: 'Վերանորոգումից հետո խորքային մաքրում',
          description:
            'Շինարարական փոշու, ցեմենտի, ներկի և սոսնձի մնացորդների հեռացում արդյունաբերական փոշեկուլներով և մասնագիտացված լուծույթներով։',
          features: [
            'Շինարարական փոշու լիակատար հեռացում բոլոր սենյակներից',
            'Ստանդարտ պատուհանների երկկողմանի լվացումը ներառված է',
            'Տարածքի ամբողջական պատրաստում բնակվելու համար',
          ],
          priceLabel: 'սկսած 1 000 ֏/մ²',
          note: 'Ճշգրիտ արժեքը հաշվարկվում է անհատական և համաձայնեցվում նախքան աշխատանքը սկսելը։',
          bookingKey: 'renovation',
          image: '/src/assets/images/service_post_renovation_1798368587203.jpg',
          imageAlt: 'Վերանորոգումից հետո մաքուր և լուսավոր բնակարան',
          featured: true,
        },
        {
          id: 'upholstery',
          number: '02',
          kicker: 'Ամենապահանջված',
          title: 'Փափուկ կահույքի և բազմոցների քիմմաքրում',
          description:
            'Խորքային էքստրակտորային մաքրում անմիջապես ձեր հասցեում։ Հեռացնում ենք հետքերը, փոշին, տհաճ հոտերն ու ալերգենները։',
          features: [
            'Աթոռներ (800 ֏), բազկաթոռներ (3 500 ֏), բազմոցներ (6 000 ֏-ից)',
            'Kärcher խորքային էքստրակտոր և հակաալերգիկ լուծույթներ',
            'Արագ չորացում սենյակային ջերմաստիճանում (3–5 ժամ)',
          ],
          priceLabel: 'սկսած 800 ֏',
          note: 'Առանձին պատվերի նվազագույն արժեքը՝ 10 000 ֏։',
          bookingKey: 'sofa',
          image: '/src/assets/images/service_upholstery_1798368587808.jpg',
          imageAlt: 'Բազմոցի էքստրակտորային քիմմաքրում Kärcher սարքով',
          featured: true,
        },
        {
          id: 'deep-home',
          number: '03',
          kicker: 'Ամբողջական խնամք',
          title: 'Տների և բնակարանների գլխավոր մաքրում',
          description:
            'Բոլոր սենյակների, խոհանոցի և սանհանգույցների խորքային մաքրում, ներառյալ ստանդարտ պատուհանների լվացումը։',
          features: [
            'Խոհանոցային տեխնիկայի և պահարանների արտաքին յուղազերծում',
            'Սալիկների լվացում և կրաքարի վերացում սանհանգույցում',
            'Ստանդարտ պատուհանների լվացումը ներառված է',
          ],
          priceLabel: 'սկսած 55 000 ֏',
          note: 'Վերջնական արժեքը որոշվում է լուսանկարներով և համաձայնեցվում նախապես։',
          bookingKey: 'home',
        },
        {
          id: 'commercial',
          number: '04',
          kicker: 'Պայմանագրային',
          title: 'Գրասենյակներ և առևտրային տարածքներ',
          description:
            'Պարբերական և գլխավոր մաքրում բիզնես կենտրոնների, խանութների, բանկերի և ռեստորանների համար։',
          features: [
            'Աշխատանք ձեզ հարմար ոչ աշխատանքային ժամերին',
            'Պայմանագրային սպասարկում և անկանխիկ վճարում',
            'Անհատական գրաֆիկ և պատասխանատու թիմ',
          ],
          priceLabel: 'Անհատական',
          bookingKey: 'office',
        },
        {
          id: 'windows',
          number: '05',
          kicker: 'Անթերի թափանցիկություն',
          title: 'Պատուհանների և վիտրաժների լվացում',
          description:
            'Պատուհանների, պատշգամբի ապակիների, ցուցափեղկերի և ճակատների լվացում առանց շերտերի և հետքերի։',
          features: [
            'Ապակիների երկկողմանի լվացում և շրջանակների մաքրում',
            'Հակաստատիկ միջոցներ երկարատև մաքրության համար',
            'Բարձրահարկ շենքերի և գրասենյակների վիտրաժներ',
          ],
          priceLabel: 'Ըստ հաշվարկի',
          bookingKey: 'windows',
        },
        {
          id: 'carpets',
          number: '06',
          kicker: 'Էկո-մաքրում',
          title: 'Գորգերի քիմմաքրում և հատակների փայլեցում',
          description:
            'Խորքային քիմմաքրում ռոտորային մեքենայով, մարմարի ու գրանիտի բնական փայլի վերականգնում։',
          features: [
            'Մարմարի, գրանիտի և սալիկի մասնագիտական մշակում',
            'Գորգերի խորքային լվացում անմիջապես տեղում',
            'Տհաճ հոտերի և բակտերիաների չեզոքացում',
          ],
          priceLabel: 'Ըստ հաշվարկի',
          bookingKey: 'carpet',
        },
      ],
    },
    pricingSection: {
      kicker: 'Թափանցիկ գնացուցակ',
      heading: 'Արժեքը հայտնի է մինչև մաքրումը սկսելը',
      subheading:
        'Հաշվեք նախնական արժեքը ստորև։ Գինը փոխվում է միայն այն դեպքում, եթե դուք ինքներդ ավելացնեք նոր առաջադրանքներ։',
      tabs: {
        apartment: 'Բնակարաններ',
        area: 'Առանձնատներ / Վերանորոգում',
        furniture: 'Փափուկ կահույք',
      },
      apartment: {
        maintenanceTitle: 'Պահպանող մաքրում',
        maintenanceSub: 'Պարբերական թարմացում առանց լրացուցիչ ծառայությունների',
        generalTitle: 'Գլխավոր մաքրում',
        generalSub: 'Խորքային մաքրում բոլոր սենյակներում՝ ներառյալ ստանդարտ պատուհանները',
        roomLabels: {
          1: '1-սենյականոց բնակարան',
          2: '2-սենյականոց բնակարան',
          3: '3-սենյականոց բնակարան',
          4: '4-սենյականոց բնակարան',
        },
        maintenanceIncludedLabel: 'Ինչ է ներառված',
        maintenanceIncludedText:
          'Հատակների և շրիշակների խոնավ մաքրում, փոշեհանում բաց մակերեսներից, հայելիների փայլեցում, խոհանոցի սեղանի և լվացարանի մաքրում, սանհանգույցի ախտահանում և մանր աղբի հեռացում։',
        maintenanceAddonsLabel: 'Լրացուցիչ ծառայություններ',
        addonLabels: {
          oven: 'Ջեռոց ներսից',
          fridge: 'Սառնարան ներսից',
          microwave: 'Միկրոալիքային վառարան',
        },
        generalIncludedLabel: 'Ինչ է ներառված',
        generalIncludedText:
          'Խորքային մաքրում դժվարհասանելի վայրերում, ստանդարտ պատուհանների լվացում, խոհանոցային տեխնիկայի և պահարանների արտաքին յուղազերծում, սալիկների լվացում ողջ բարձրությամբ, կրաքարի վերացում, դռների և մարտկոցների լվացում։',
        generalPhotoNote: 'Վերջնական արժեքը հստակեցվում է լուսանկարներով և համաձայնեցվում նախապես։',
        bookMaintenance: 'Պատվիրել պահպանող մաքրում',
        bookGeneral: 'Պատվիրել գլխավոր մաքրում',
      },
      area: {
        title: 'Առանձնատներ, մեծ տարածքներ և վերանորոգումից հետո',
        subtitle: 'Հաշվարկը կատարվում է ըստ տարածքի քառակուսի մետրի',
        unit: '/ մ²',
        fromPrefix: 'սկսած',
        tiers: {
          maintenance: {
            title: 'Պահպանող մաքրում',
            subtitle: 'Պարբերական թարմացում մեծ տների և գրասենյակների համար',
          },
          general: {
            title: 'Գլխավոր մաքրում',
            subtitle: 'Լիարժեք խորքային մաքրում բոլոր գոտիներում',
          },
          renovation: {
            title: 'Վերանորոգումից հետո մաքրում',
            subtitle: 'Շինարարական փոշու հեռացում և ստանդարտ պատուհաններ',
            note: 'Ստանդարտ պատուհանները ներառված են',
          },
        },
        areaInputLabel: 'Տարածքի մակերեսը (մ²)',
        renovationNote: 'Ճշգրիտ արժեքը հաշվարկվում է անհատական՝ առանց անակնկալ հավելավճարների։',
        bookArea: 'Պատվիրել ըստ մակերեսի',
      },
      furniture: {
        title: 'Փափուկ կահույքի խորքային քիմմաքրում',
        subtitle: 'Էքստրակտորային մաքրում Kärcher սարքավորումով անմիջապես ձեր հասցեում',
        minOrderLabel: 'Նվազագույն պատվեր՝ 10 000 ֏',
        minOrderHint: 'Առանձին այցի դեպքում',
        items: {
          chair_seat: { title: 'Աթոռ (փափուկ նստատեղ)', subtitle: 'Միայն նստատեղ' },
          chair_full: { title: 'Աթոռ (նստատեղ և թիկնակ)', subtitle: 'Ամբողջական երեսպատում' },
          armchair: { title: 'Բազկաթոռ', subtitle: 'Ստանդարտ փափուկ բազկաթոռ' },
          sofa_2: { title: 'Երկտեղանոց բազմոց', subtitle: 'Կոմպակտ ուղիղ բազմոց (2 տեղ)' },
          sofa_3: { title: 'Եռատեղ բազմոց', subtitle: 'Ուղիղ բազմոց (3 տեղ)' },
          sofa_4: { title: 'Քառատեղ բազմոց', subtitle: 'Մեծ ուղիղ բազմոց (4 տեղ)' },
          sofa_corner: { title: 'Անկյունային բազմոց', subtitle: 'L-աձև անկյունային բազմոց' },
        },
        includedTitle: 'Ինչ է մտնում արժեքի մեջ',
        included: [
          'Փոշու և մակերեսային կեղտի հեռացում',
          'Փափուկ գործվածքի խորքային մաքրում',
          'Հետքերի մշակում պրոֆեսիոնալ նյութերով',
          'Էքստրակտորային լվացում Kärcher սարքավորումով',
          'Մաքրող միջոցների մնացորդների չեզոքացում և հեռացում',
        ],
        notesTitle: 'Կարևոր պարզաբանումներ',
        notes: [
          'Արժեքը կախված է կահույքի չափից, գործվածքից և աղտոտվածությունից',
          'Ճշգրիտ գինը համաձայնեցվում է նախքան աշխատանքը սկսելը',
          'Բարդ և հնացած հետքերի լիարժեք հեռացումը չի երաշխավորվում',
          'Առանձին պատվերի նվազագույն արժեքը՝ 10 000 ֏',
        ],
        bookFurniture: 'Պատվիրել քիմմաքրում',
      },
      estimator: {
        title: 'Նախնական հաշվարկ',
        estimatedTotal: 'Նախնական արժեք',
        rangeNote: 'Կախված գործվածքից և աղտոտվածության աստիճանից',
        selectItemsHint: 'Ընտրեք կահույքի կտորները՝ նախնական արժեքը տեսնելու համար։',
        minAppliedNote: 'Կիրառված է առանձին պատվերի նվազագույն արժեքը՝ 10 000 ֏։',
        extraBathroomToggle: 'Ունեմ 2 կամ ավելի սանհանգույց',
        extraBathroomNote: 'Կհստակեցնենք անհատական հավելումը մինչև աշխատանքը սկսելը',
        applyToBooking: 'Փոխանցել հայտի մեջ',
        roomsLabel: 'Սենյակների քանակը',
        typeLabel: 'Մաքրման տեսակը',
      },
      rules: {
        roomsTitle: 'Ինչպես ենք հաշվարկում սենյակների քանակը',
        roomsDesc:
          'Խոհանոցը, միջանցքը և մեկ սանհանգույցը արդեն ներառված են յուրաքանչյուր բազային արժեքի մեջ։ Եթե խոհանոցը միացված է հյուրասենյակին (ստուդիա), այն հաշվարկվում է որպես մեկ բնակելի գոտի։',
        adjustTitle: 'Ե՞րբ կարող է գինը ճշգրտվել',
        adjustDesc:
          'Միայն 2 կամ ավելի սանհանգույցների, բարձր աղտոտվածության (ծանր յուղ, ծխի հետքեր) կամ ոչ ստանդարտ մեծ մակերեսի դեպքում։ Վերջնական գինը միշտ համաձայնեցվում է նախքան սկսելը։',
      },
    },
    processSection: {
      kicker: 'Գործընթաց',
      heading: 'Չորս պարզ քայլ դեպի մաքուր տարածք',
      subheading: 'Առանց ավելորդ զանգերի և անակնկալների՝ հստակ կազմակերպված աշխատանք։',
      steps: [
        {
          number: '01',
          title: 'Հայտ կամ զանգ',
          description: 'Կապվեք մեզ հետ հեռախոսով կամ Telegram-ով և նշեք ձեր տարածքի տեսակը։',
        },
        {
          number: '02',
          title: 'Արագ խորհրդատվություն',
          description: 'Համաձայնեցնում ենք մանրամասները, վերջնական գինը, հարմար օրն ու ժամը։',
        },
        {
          number: '03',
          title: 'Պրոֆեսիոնալ մաքրում',
          description: 'Մեր թիմը ժամանում է Kärcher սարքավորումներով և էկոլոգիապես անվտանգ նյութերով։',
        },
        {
          number: '04',
          title: 'Որակի ընդունում',
          description: 'Դուք ստուգում եք կատարված աշխատանքը և միայն գոհ մնալուց հետո կատարում վճարումը։',
        },
      ],
    },
    principlesSection: {
      kicker: 'Մեր սկզբունքները',
      heading: 'Ձեր տարածքի մաքրությունը վստահեք պատասխանատու թիմի',
      subheading:
        'Յուրաքանչյուր աշխատակից անցնում է վերապատրաստում, կրում է կոկիկ համազգեստ և աշխատում հավաստագրված նյութերով։',
      items: [
        {
          title: 'Ֆիքսված գին նախապես',
          description: 'Ճշգրիտ արժեքը համաձայնեցնում ենք մինչև սկսելը։ Ավարտից հետո ոչ մի անսպասելի հավելավճար։',
        },
        {
          title: 'Վճարումը ստուգումից հետո',
          description: 'Ընդունում ենք կանխիկ, Idram, Telcell, քարտային և անկանխիկ փոխանցումներ ընկերությունների համար։',
        },
        {
          title: 'Անվճար շտկում տեղում',
          description: 'Եթե որևէ անկյունում թերություն նկատեք, մասնագետն անմիջապես և անվճար կշտկի այն։',
        },
        {
          title: 'Գույքի անվտանգություն',
          description: 'Եվրոպական էկո-միջոցներ և Kärcher տեխնիկա, որոնք պահպանում են մարմարը, փայտը և գործվածքը։',
        },
      ],
      teamCaption: 'Անբասիր ապակիներ և մակերեսներ՝ բնակարանների և գրասենյակների համար',
      teamAlt: 'Մաքուր վիտրաժային պատուհաններով արևոտ հյուրասենյակ',
    },
    faqSection: {
      kicker: 'Հաճախ տրվող հարցեր',
      heading: 'Ամեն ինչ մեր ծառայությունների մասին',
      items: [
        {
          question: 'Պե՞տք է արդյոք տրամադրել մաքրող նյութեր կամ գործիքներ',
          answer:
            'Ոչ, Shine Cleaning-ի թիմը բերում է բոլոր անհրաժեշտ պրոֆեսիոնալ գերմանական սարքավորումները (Kärcher) և հավաստագրված մաքրող նյութերը։ Ձեզանից պահանջվում է միայն մուտք դեպի ջուր և էլեկտրականություն։',
        },
        {
          question: 'Որքա՞ն ժամանակում է չորանում բազմոցը քիմմաքրումից հետո',
          answer:
            'Հզոր էքստրակտորային սարքավորման շնորհիվ խոնավության 90%-ը միանգամից հետ է քաշվում։ Սենյակային ջերմաստիճանում կահույքը լիովին չորանում է 3–5 ժամում։',
        },
        {
          question: 'Սպասարկո՞ւմ եք արդյոք Երևանից դուրս՝ մարզերում',
          answer:
            'Այո, սպասարկում ենք Երևանի բոլոր համայնքներում (անվճար ժամանում), ինչպես նաև Կոտայքի, Արարատի, Արմավիրի և հարակից մարզերի առանձնատներում ու կոմերցիոն օբյեկտներում։',
        },
        {
          question: 'Ինչպե՞ս է կատարվում վճարումը',
          answer:
            'Վճարումը կատարվում է աշխատանքն ավարտելուց և որակը ստուգելուց հետո։ Ընդունում ենք կանխիկ, Idram, Telcell, Visa/Mastercard և բանկային անկանխիկ փոխանցումներ։',
        },
      ],
    },
    contactSection: {
      kicker: 'Հետադարձ կապ',
      heading: 'Պատվիրեք մաքրում կամ ստացեք խորհրդատվություն',
      subheading: 'Արձագանքում ենք արագ։ Գրեք մեզ Telegram-ում կամ զանգահարեք ուղիղ։',
      phoneLabel: 'Հեռախոս և Telegram',
      addressLabel: 'Սպասարկման տարածք',
      addressValue: 'Երևան, Հայաստան (բոլոր համայնքներ և հարակից մարզեր)',
      hoursLabel: 'Աշխատանքային ժամեր',
      hoursValue: 'Ամեն օր, 09:00 – 21:00',
      socialsLabel: 'Սոցցանցեր',
      formTitle: 'Արագ հայտի գրանցում',
      formSubtitle: 'Լրացրեք տվյալները, և պատրաստի հաղորդագրությունը կբացվի Telegram-ում։',
      fields: {
        name: 'Ձեր անունը *',
        namePlaceholder: 'Օրինակ՝ Արամ',
        phone: 'Հեռախոսահամար *',
        phonePlaceholder: '+374 77 000000',
        service: 'Ծառայության տեսակը *',
        date: 'Նախընտրելի օր / ժամ',
        datePlaceholder: 'Օրինակ՝ Վաղը, 11:00',
        address: 'Հասցե / համայնք',
        addressPlaceholder: 'Օրինակ՝ Կենտրոն, Աբովյան փ.',
        notes: 'Լրացուցիչ մանրամասներ',
        notesPlaceholder: 'Սենյակների քանակ, մակերես կամ կահույքի տեսակ',
      },
      serviceOptions: {
        home: 'Տան / բնակարանի մաքրում',
        sofa: 'Փափուկ կահույքի քիմմաքրում',
        office: 'Գրասենյակի / կոմերցիոն մաքրում',
        renovation: 'Վերանորոգումից հետո մաքրում',
        windows: 'Պատուհանների լվացում',
        carpet: 'Գորգերի քիմմաքրում',
      },
      errors: {
        nameRequired: 'Խնդրում ենք մուտքագրել ձեր անունը (նվազագույնը 2 տառ)։',
        phoneRequired: 'Խնդրում ենք մուտքագրել հեռախոսահամարը։',
        phoneInvalid: 'Մուտքագրեք ճիշտ հեռախոսահամար (8–15 թվանշան)։',
      },
      submitTelegram: 'Ուղարկել Telegram-ով',
      callDirect: 'Զանգահարել',
      success: {
        title: 'Ձեր հայտը պատրաստ է ուղարկելու համար',
        description:
          'Պատվերի մանրամասները կազմված են։ Բացեք Telegram-ը կամ պատճենեք տեքստը՝ այն +374 77 442554 համարին ուղարկելու համար։',
        openTelegram: 'Բացել Telegram-ը',
        copyButton: 'Պատճենել տեքստը',
        copiedButton: 'Պատճենված է',
        newRequest: 'Նոր հայտ լրացնել',
      },
    },
    footer: {
      bio: 'Մասնագիտական մաքրում և քիմմաքրում տների, գրասենյակների և առևտրային տարածքների համար Երևանում։',
      servicesTitle: 'Ծառայություններ',
      connectTitle: 'Կապ և սոցցանցեր',
      hoursShort: 'Ամեն օր՝ 09:00–21:00',
      rights: 'Բոլոր իրավունքները պաշտպանված են։',
    },
  },
  ru: {
    nav: {
      services: 'Услуги',
      pricing: 'Цены',
      process: 'Процесс',
      about: 'Принципы',
      contact: 'Контакты',
      cta: 'Заказать уборку',
      menuLabel: 'Открыть меню',
      closeMenuLabel: 'Закрыть меню',
    },
    hero: {
      eyebrow: 'Ереван и регионы · Ежедневно 09:00–21:00',
      title: 'Профессиональный клининг и химчистка для чистого и спокойного пространства',
      subtitle:
        'Уборка квартир, домов, офисов и коммерческих помещений в Ереване. Немецкая техника Kärcher, гипоаллергенные эко-средства и оплата только после проверки качества.',
      primaryCta: 'Рассчитать и заказать',
      secondaryCta: 'Смотреть услуги',
      imageCaption: 'Химчистка диванов, полировка полов и мойка панорамных окон',
      imageAlt: 'Команда Shine Cleaning наводит порядок в современной гостиной',
      highlights: [
        { label: 'Фиксированная цена', detail: 'Стоимость известна до начала работ' },
        { label: 'Оплата после проверки', detail: 'Вы лично принимаете результат' },
        { label: 'Техника Kärcher', detail: 'Профессиональное немецкое оборудование' },
        { label: 'Эко-средства', detail: 'Безопасно для детей и животных' },
      ],
    },
    servicesSection: {
      kicker: 'Услуги',
      heading: 'Комплексные решения для дома и бизнеса',
      subheading:
        'Привозим всё оборудование и сертифицированную химию с собой. Оплата только после завершения и приёмки работы.',
      bookAction: 'Заказать',
      items: [
        {
          id: 'post-renovation',
          number: '01',
          kicker: 'Основное направление',
          title: 'Уборка после ремонта',
          description:
            'Удаление строительной пыли, следов цемента, краски и клея промышленными пылесосами и деликатными составами.',
          features: [
            'Полное удаление строительной пыли во всех помещениях',
            'Двухсторонняя мойка стандартных окон включена',
            'Полная подготовка объекта к заселению',
          ],
          priceLabel: 'от 1 000 ֏/м²',
          note: 'Точная стоимость рассчитывается индивидуально и согласовывается до начала работ.',
          bookingKey: 'renovation',
          image: '/src/assets/images/service_post_renovation_1798368587203.jpg',
          imageAlt: 'Светлая квартира после уборки по завершении ремонта',
          featured: true,
        },
        {
          id: 'upholstery',
          number: '02',
          kicker: 'Самое популярное',
          title: 'Химчистка мягкой мебели и диванов',
          description:
            'Глубинная экстракторная чистка прямо у вас дома. Удаляем пятна, пыль, неприятные запахи и аллергены.',
          features: [
            'Стулья (800 ֏), кресла (3 500 ֏), диваны (от 6 000 ֏)',
            'Экстрактор Kärcher и безопасные гипоаллергенные средства',
            'Быстрое высыхание при комнатной температуре (3–5 часов)',
          ],
          priceLabel: 'от 800 ֏',
          note: 'Минимальная стоимость отдельного заказа — 10 000 ֏.',
          bookingKey: 'sofa',
          image: '/src/assets/images/service_upholstery_1798368587808.jpg',
          imageAlt: 'Глубинная экстракторная чистка бежевого дивана',
          featured: true,
        },
        {
          id: 'deep-home',
          number: '03',
          kicker: 'Полный уход',
          title: 'Генеральная уборка квартир и домов',
          description:
            'Глубокая очистка всех комнат, кухни и санузлов, включая мытьё стандартных окон.',
          features: [
            'Обезжиривание кухонной техники и фасадов шкафов',
            'Мытьё плитки на всю высоту и удаление известкового налёта',
            'Мытьё стандартных окон входит в стоимость',
          ],
          priceLabel: 'от 55 000 ֏',
          note: 'Окончательная стоимость определяется по фотографиям до начала работ.',
          bookingKey: 'home',
        },
        {
          id: 'commercial',
          number: '04',
          kicker: 'По договору',
          title: 'Офисы и коммерческие помещения',
          description:
            'Поддерживающая и генеральная уборка для бизнес-центров, банков, магазинов и ресторанов.',
          features: [
            'Работаем в удобные нерабочие часы',
            'Договорное обслуживание и безналичный расчёт',
            'Индивидуальный график и постоянная команда',
          ],
          priceLabel: 'По договору',
          bookingKey: 'office',
        },
        {
          id: 'windows',
          number: '05',
          kicker: 'Без разводов',
          title: 'Мойка окон и витражей',
          description:
            'Чистка окон, балконов, витрин и фасадов до идеальной прозрачности без разводов и следов.',
          features: [
            'Двухсторонняя мойка стёкол и рам',
            'Антистатические составы для долгой чистоты',
            'Витражи высотных зданий и офисов',
          ],
          priceLabel: 'По расчёту',
          bookingKey: 'windows',
        },
        {
          id: 'carpets',
          number: '06',
          kicker: 'Эко-чистка',
          title: 'Химчистка ковров и полировка полов',
          description:
            'Глубокая чистка роторной машиной, восстановление естественного блеска мрамора, гранита и плитки.',
          features: [
            'Бережная обработка мрамора, гранита и керамогранита',
            'Глубинная стирка ковров с выездом на место',
            'Устранение запахов и бактерий',
          ],
          priceLabel: 'По расчёту',
          bookingKey: 'carpet',
        },
      ],
    },
    pricingSection: {
      kicker: 'Прозрачный прайс',
      heading: 'Стоимость согласовывается до начала уборки',
      subheading:
        'Рассчитайте предварительную сумму ниже. Цена меняется только если вы сами добавляете дополнительные задачи.',
      tabs: {
        apartment: 'Квартиры',
        area: 'Дома и после ремонта',
        furniture: 'Химчистка мебели',
      },
      apartment: {
        maintenanceTitle: 'Поддерживающая уборка',
        maintenanceSub: 'Регулярное освежение пространства без доп. услуг',
        generalTitle: 'Генеральная уборка',
        generalSub: 'Глубокая очистка всех комнат, кухни и санузлов, включая стандартные окна',
        roomLabels: {
          1: '1-комнатная квартира',
          2: '2-комнатная квартира',
          3: '3-комнатная квартира',
          4: '4-комнатная квартира',
        },
        maintenanceIncludedLabel: 'Что включено',
        maintenanceIncludedText:
          'Влажная уборка полов и плинтусов, обеспыливание открытых поверхностей, полировка зеркал, чистка столешницы и раковины на кухне, дезинфекция санузла и вынос мелкого мусора.',
        maintenanceAddonsLabel: 'Дополнительные опции',
        addonLabels: {
          oven: 'Духовка внутри',
          fridge: 'Холодильник внутри',
          microwave: 'Микроволновая печь',
        },
        generalIncludedLabel: 'Что включено',
        generalIncludedText:
          'Глубокая чистка труднодоступных мест, мытьё стандартных окон, наружное обезжиривание кухни и шкафов, мытьё плитки на всю высоту, удаление налёта и ржавчины, чистка дверей и радиаторов.',
        generalPhotoNote: 'Окончательная стоимость определяется по фотографиям до начала работ.',
        bookMaintenance: 'Заказать поддерживающую уборку',
        bookGeneral: 'Заказать генеральную уборку',
      },
      area: {
        title: 'Частные дома, большие площади и после ремонта',
        subtitle: 'Расчёт производится по квадратным метрам',
        unit: '/ м²',
        fromPrefix: 'от',
        tiers: {
          maintenance: {
            title: 'Поддерживающая уборка',
            subtitle: 'Регулярная чистота для просторных домов и офисов',
          },
          general: {
            title: 'Генеральная уборка',
            subtitle: 'Полная глубокая очистка всех помещений',
          },
          renovation: {
            title: 'Уборка после ремонта',
            subtitle: 'Удаление строительной пыли и мытьё стандартных окон',
            note: 'Стандартные окна включены',
          },
        },
        areaInputLabel: 'Площадь помещения (м²)',
        renovationNote: 'Точная стоимость рассчитывается индивидуально — без неожиданных доплат.',
        bookArea: 'Заказать расчёт по площади',
      },
      furniture: {
        title: 'Химчистка мягкой мебели',
        subtitle: 'Глубинная экстракторная чистка оборудованием Kärcher с выездом на дом',
        minOrderLabel: 'Минимальный заказ — 10 000 ֏',
        minOrderHint: 'Для отдельного выезда',
        items: {
          chair_seat: { title: 'Стул (мягкое сиденье)', subtitle: 'Только сиденье' },
          chair_full: { title: 'Стул (сиденье и спинка)', subtitle: 'Полная обивка' },
          armchair: { title: 'Кресло', subtitle: 'Стандартное мягкое кресло' },
          sofa_2: { title: 'Двухместный диван', subtitle: 'Компактный прямой диван (2 места)' },
          sofa_3: { title: 'Трёхместный диван', subtitle: 'Прямой диван (3 места)' },
          sofa_4: { title: 'Четырёхместный диван', subtitle: 'Большой прямой диван (4 места)' },
          sofa_corner: { title: 'Угловой диван', subtitle: 'L-образный угловой диван' },
        },
        includedTitle: 'Что входит в стоимость',
        included: [
          'Удаление пыли и поверхностных загрязнений',
          'Глубокая чистка мягкой обивки',
          'Обработка пятен профессиональными средствами',
          'Экстракторная чистка оборудованием Kärcher',
          'Удаление остатков чистящих средств',
        ],
        notesTitle: 'Важные уточнения',
        notes: [
          'Стоимость зависит от размера мебели, обивки и степени загрязнения',
          'Точная цена согласовывается до начала работ',
          'Удаление сложных и застарелых пятен не гарантируется',
          'Минимальная стоимость отдельного заказа — 10 000 ֏',
        ],
        bookFurniture: 'Заказать химчистку мебели',
      },
      estimator: {
        title: 'Предварительный расчёт',
        estimatedTotal: 'Ориентировочно',
        rangeNote: 'Зависит от типа ткани и степени загрязнения',
        selectItemsHint: 'Выберите предметы мебели для расчёта стоимости.',
        minAppliedNote: 'Применена минимальная сумма отдельного заказа — 10 000 ֏.',
        extraBathroomToggle: '2 или более санузла',
        extraBathroomNote: 'Индивидуальная доплата согласуется до старта работ',
        applyToBooking: 'Перенести в заявку',
        roomsLabel: 'Количество комнат',
        typeLabel: 'Тип уборки',
      },
      rules: {
        roomsTitle: 'Как мы считаем количество комнат',
        roomsDesc:
          'Кухня, прихожая и один санузел уже включены в базовую стоимость каждого тарифа. Кухня-студия, объединённая с гостиной, считается как одна жилая зона.',
        adjustTitle: 'Когда цена может быть скорректирована',
        adjustDesc:
          'Только при наличии 2 и более санузлов, сильной степени загрязнения (жир, следы дыма) или нестандартной большой площади. Итоговая сумма всегда фиксируется заранее.',
      },
    },
    processSection: {
      kicker: 'Процесс работы',
      heading: 'Четыре простых шага к чистому пространству',
      subheading: 'Чёткая организация работы без лишних звонков и неожиданностей.',
      steps: [
        {
          number: '01',
          title: 'Заявка или звонок',
          description: 'Свяжитесь с нами по телефону или в Telegram и опишите ваше помещение.',
        },
        {
          number: '02',
          title: 'Консультация и смета',
          description: 'Уточняем детали, фиксируем точную стоимость, удобный день и время.',
        },
        {
          number: '03',
          title: 'Профессиональная уборка',
          description: 'Команда приезжает с техникой Kärcher и сертифицированными эко-средствами.',
        },
        {
          number: '04',
          title: 'Приёмка качества',
          description: 'Вы проверяете результат и оплачиваете только когда полностью довольны.',
        },
      ],
    },
    principlesSection: {
      kicker: 'Наши принципы',
      heading: 'Доверьте чистоту ответственной команде',
      subheading:
        'Каждый специалист проходит обучение, работает в опрятной униформе и использует сертифицированные средства.',
      items: [
        {
          title: 'Фиксированная цена заранее',
          description: 'Согласуем точную сумму до начала работ. Никаких скрытых доплат в конце.',
        },
        {
          title: 'Оплата после проверки',
          description: 'Наличные, Idram, Telcell, карты Visa/Mastercard и безналичный расчёт для компаний.',
        },
        {
          title: 'Бесплатная доработка',
          description: 'Если заметите недочёт, мастер сразу и бесплатно устранит его на месте.',
        },
        {
          title: 'Безопасность имущества',
          description: 'Европейские эко-средства и техника Kärcher бережно сохраняют мрамор, дерево и ткани.',
        },
      ],
      teamCaption: 'Чистые витражи и поверхности в квартирах и офисах Еревана',
      teamAlt: 'Солнечная гостиная с идеально чистыми панорамными окнами',
    },
    faqSection: {
      kicker: 'Частые вопросы',
      heading: 'Всё о наших услугах',
      items: [
        {
          question: 'Нужно ли предоставлять инвентарь или моющие средства',
          answer:
            'Нет, команда Shine Cleaning привозит всё необходимое немецкое оборудование Kärcher и сертифицированную химию. Нужен только доступ к воде и электричеству.',
        },
        {
          question: 'Сколько сохнет диван после химчистки',
          answer:
            'Мощный экстрактор сразу удаляет до 90% влаги. При комнатной температуре мебель полностью высыхает за 3–5 часов.',
        },
        {
          question: 'Выезжаете ли вы за пределы Еревана',
          answer:
            'Да, выезд по всем районам Еревана бесплатный. Также обслуживаем частные дома и коммерческие объекты в Котайке, Арарате, Армавире и соседних областях.',
        },
        {
          question: 'Как производится оплата',
          answer:
            'Только после завершения уборки и проверки качества. Принимаем наличные, Idram, Telcell, Visa/Mastercard и банковские переводы для юрлиц.',
        },
      ],
    },
    contactSection: {
      kicker: 'Контакты',
      heading: 'Закажите уборку или получите консультацию',
      subheading: 'Отвечаем быстро. Напишите в Telegram или позвоните напрямую.',
      phoneLabel: 'Телефон и Telegram',
      addressLabel: 'Зона обслуживания',
      addressValue: 'Ереван, Армения (все районы и соседние регионы)',
      hoursLabel: 'Часы работы',
      hoursValue: 'Ежедневно, 09:00 – 21:00',
      socialsLabel: 'Социальные сети',
      formTitle: 'Быстрая заявка',
      formSubtitle: 'Заполните данные — готовое сообщение откроется в Telegram.',
      fields: {
        name: 'Ваше имя *',
        namePlaceholder: 'Например, Анна',
        phone: 'Номер телефона *',
        phonePlaceholder: '+374 77 000000',
        service: 'Тип услуги *',
        date: 'Желаемая дата / время',
        datePlaceholder: 'Например, завтра, 11:00',
        address: 'Адрес / район',
        addressPlaceholder: 'Например, Кентрон',
        notes: 'Дополнительные детали',
        notesPlaceholder: 'Количество комнат, площадь или вид мебели',
      },
      serviceOptions: {
        home: 'Уборка квартиры / дома',
        sofa: 'Химчистка мягкой мебели',
        office: 'Офис / коммерческое помещение',
        renovation: 'Уборка после ремонта',
        windows: 'Мойка окон',
        carpet: 'Химчистка ковров',
      },
      errors: {
        nameRequired: 'Укажите ваше имя (минимум 2 символа).',
        phoneRequired: 'Укажите номер телефона.',
        phoneInvalid: 'Введите корректный номер (8–15 цифр).',
      },
      submitTelegram: 'Отправить в Telegram',
      callDirect: 'Позвонить',
      success: {
        title: 'Заявка готова к отправке',
        description:
          'Текст заказа сформирован. Откройте Telegram или скопируйте сообщение для отправки на номер +374 77 442554.',
        openTelegram: 'Открыть Telegram',
        copyButton: 'Скопировать текст',
        copiedButton: 'Скопировано',
        newRequest: 'Новая заявка',
      },
    },
    footer: {
      bio: 'Профессиональный клининг и химчистка для домов, офисов и коммерческих пространств в Ереване.',
      servicesTitle: 'Услуги',
      connectTitle: 'Связь и соцсети',
      hoursShort: 'Ежедневно: 09:00–21:00',
      rights: 'Все права защищены.',
    },
  },
  en: {
    nav: {
      services: 'Services',
      pricing: 'Pricing',
      process: 'Process',
      about: 'Standards',
      contact: 'Contact',
      cta: 'Book cleaning',
      menuLabel: 'Open menu',
      closeMenuLabel: 'Close menu',
    },
    hero: {
      eyebrow: 'Yerevan & surrounding regions · Daily 09:00–21:00',
      title: 'Thoughtful cleaning and upholstery care for calm, spotless spaces',
      subtitle:
        'Residential, office, post-renovation, and commercial cleaning across Yerevan. German Kärcher equipment, hypoallergenic eco-solutions, and payment only after inspection.',
      primaryCta: 'Estimate & book',
      secondaryCta: 'Explore services',
      imageCaption: 'Sofa extraction cleaning, stone floor polishing, and glass care',
      imageAlt: 'Shine Cleaning team caring for a sunlit modern apartment interior',
      highlights: [
        { label: 'Fixed upfront quote', detail: 'Agreed before work begins' },
        { label: 'Pay after inspection', detail: 'Approve the result in person' },
        { label: 'Kärcher equipment', detail: 'German commercial-grade machinery' },
        { label: 'Eco-certified formulas', detail: 'Safe for children and pets' },
      ],
    },
    servicesSection: {
      kicker: 'Services',
      heading: 'Tailored care for homes and commercial interiors',
      subheading:
        'Our team arrives fully equipped with professional machinery and certified supplies. You settle only once the space meets your standard.',
      bookAction: 'Book',
      items: [
        {
          id: 'post-renovation',
          number: '01',
          kicker: 'Signature service',
          title: 'Post-renovation deep cleaning',
          description:
            'Removal of fine construction dust, cement haze, paint flecks, and adhesive residue using industrial extractors and surface-safe solvents.',
          features: [
            'Thorough dust extraction across every room and fixture',
            'Two-sided cleaning of standard windows included',
            'Complete move-in ready preparation',
          ],
          priceLabel: 'from 1 000 ֏/m²',
          note: 'Final quote is calculated individually and confirmed before work begins.',
          bookingKey: 'renovation',
          image: '/src/assets/images/service_post_renovation_1798368587203.jpg',
          imageAlt: 'Spotless sunlit renovated apartment ready to move in',
          featured: true,
        },
        {
          id: 'upholstery',
          number: '02',
          kicker: 'Most requested',
          title: 'Upholstery & sofa dry cleaning',
          description:
            'Deep hot-water extraction performed directly on site. Lifts embedded soil, stains, odors, and dust allergens without harming delicate weaves.',
          features: [
            'Chairs (800 ֏), armchairs (3 500 ֏), sofas (from 6 000 ֏)',
            'Kärcher extractor with hypoallergenic detergents',
            'Fast drying at room temperature (3–5 hours)',
          ],
          priceLabel: 'from 800 ֏',
          note: 'Minimum standalone order value is 10 000 ֏.',
          bookingKey: 'sofa',
          image: '/src/assets/images/service_upholstery_1798368587808.jpg',
          imageAlt: 'Specialist extracting moisture from a beige linen sofa',
          featured: true,
        },
        {
          id: 'deep-home',
          number: '03',
          kicker: 'Full reset',
          title: 'Deep home & apartment cleaning',
          description:
            'Comprehensive detailing of bedrooms, living areas, kitchens, and bathrooms, including standard window washing.',
          features: [
            'Exterior degreasing of kitchen cabinets and appliances',
            'Full-height tile washing and limescale removal',
            'Standard window cleaning included',
          ],
          priceLabel: 'from 55 000 ֏',
          note: 'Exact price is confirmed from photos before work starts.',
          bookingKey: 'home',
        },
        {
          id: 'commercial',
          number: '04',
          kicker: 'Contract care',
          title: 'Offices & commercial spaces',
          description:
            'Scheduled maintenance and deep cleaning for business centers, retail boutiques, banks, and hospitality venues.',
          features: [
            'After-hours scheduling with minimal disruption',
            'Service agreements and bank-transfer invoicing',
            'Dedicated team matched to your floor plan',
          ],
          priceLabel: 'Custom quote',
          bookingKey: 'office',
        },
        {
          id: 'windows',
          number: '05',
          kicker: 'Streak-free finish',
          title: 'Window & facade glass washing',
          description:
            'Crystal-clear detailing for apartment windows, balconies, storefronts, and full-height architectural glazing.',
          features: [
            'Interior and exterior glass, tracks, and frames',
            'Anti-static solutions for lasting clarity',
            'Multi-story commercial glazing support',
          ],
          priceLabel: 'By estimate',
          bookingKey: 'windows',
        },
        {
          id: 'carpets',
          number: '06',
          kicker: 'Eco treatment',
          title: 'Carpet cleaning & floor polishing',
          description:
            'Rotary deep cleaning and natural sheen restoration for marble, granite, tile, and area rugs.',
          features: [
            'Marble, granite, and porcelain care',
            'On-site deep extraction for area rugs',
            'Odor and bacteria neutralization',
          ],
          priceLabel: 'By estimate',
          bookingKey: 'carpet',
        },
      ],
    },
    pricingSection: {
      kicker: 'Transparent pricing',
      heading: 'Clear rates agreed before work begins',
      subheading:
        'Estimate your service below. The final price changes only if you add extra tasks yourself.',
      tabs: {
        apartment: 'Apartments',
        area: 'Houses & renovation',
        furniture: 'Upholstery',
      },
      apartment: {
        maintenanceTitle: 'Maintenance cleaning',
        maintenanceSub: 'Regular upkeep without optional add-ons',
        generalTitle: 'Deep cleaning',
        generalSub: 'Intensive detailing of every room, kitchen, and bath, including standard windows',
        roomLabels: {
          1: '1-bedroom apartment',
          2: '2-bedroom apartment',
          3: '3-bedroom apartment',
          4: '4-bedroom apartment',
        },
        maintenanceIncludedLabel: 'Included',
        maintenanceIncludedText:
          'Damp mopping of floors and baseboards, dusting open surfaces, polishing mirrors, kitchen countertop and sink care, bathroom sanitization, and light waste removal.',
        maintenanceAddonsLabel: 'Optional add-ons',
        addonLabels: {
          oven: 'Oven interior',
          fridge: 'Fridge interior',
          microwave: 'Microwave interior',
        },
        generalIncludedLabel: 'Included',
        generalIncludedText:
          'Deep cleaning of hard-to-reach zones, standard window washing, exterior kitchen degreasing, full-height bathroom tile washing, limescale removal, doors, baseboards, and radiators.',
        generalPhotoNote: 'Final quote is verified from photos and agreed before work starts.',
        bookMaintenance: 'Book maintenance cleaning',
        bookGeneral: 'Book deep cleaning',
      },
      area: {
        title: 'Private houses, large spaces & post-renovation',
        subtitle: 'Priced transparently per square meter',
        unit: '/ m²',
        fromPrefix: 'from',
        tiers: {
          maintenance: {
            title: 'Maintenance cleaning',
            subtitle: 'Scheduled care for large residences and offices',
          },
          general: {
            title: 'Deep cleaning',
            subtitle: 'Complete intensive detailing across every zone',
          },
          renovation: {
            title: 'Post-renovation cleaning',
            subtitle: 'Construction dust extraction and standard windows',
            note: 'Standard windows included',
          },
        },
        areaInputLabel: 'Floor area (m²)',
        renovationNote: 'Exact quote is confirmed individually with zero surprise surcharges.',
        bookArea: 'Request area-based booking',
      },
      furniture: {
        title: 'Upholstery & sofa dry cleaning',
        subtitle: 'On-site deep extraction using Kärcher commercial equipment',
        minOrderLabel: 'Minimum order — 10 000 ֏',
        minOrderHint: 'For standalone upholstery visits',
        items: {
          chair_seat: { title: 'Chair (soft seat)', subtitle: 'Seat cushion only' },
          chair_full: { title: 'Chair (seat & back)', subtitle: 'Full upholstered chair' },
          armchair: { title: 'Armchair', subtitle: 'Standard upholstered armchair' },
          sofa_2: { title: 'Two-seat sofa', subtitle: 'Compact straight sofa (2 seats)' },
          sofa_3: { title: 'Three-seat sofa', subtitle: 'Straight sofa (3 seats)' },
          sofa_4: { title: 'Four-seat sofa', subtitle: 'Large straight sofa (4 seats)' },
          sofa_corner: { title: 'Corner sofa', subtitle: 'L-shaped sectional sofa' },
        },
        includedTitle: 'Included in every visit',
        included: [
          'Dust and surface debris removal',
          'Deep fabric fiber cleaning',
          'Targeted spot treatment with safe agents',
          'Kärcher hot-water extraction rinse',
          'Neutralization and removal of detergent residue',
        ],
        notesTitle: 'Important notes',
        notes: [
          'Price varies by piece size, textile type, and soil level',
          'Exact total is confirmed before work begins',
          'Complete removal of aged or set-in stains cannot be guaranteed',
          'Minimum standalone order value is 10 000 ֏',
        ],
        bookFurniture: 'Book upholstery cleaning',
      },
      estimator: {
        title: 'Live estimate',
        estimatedTotal: 'Estimated total',
        rangeNote: 'Depends on fabric type and condition',
        selectItemsHint: 'Add furniture items to preview your estimate.',
        minAppliedNote: 'Minimum standalone order of 10 000 ֏ applies.',
        extraBathroomToggle: '2 or more bathrooms',
        extraBathroomNote: 'Any adjustment is confirmed before arrival',
        applyToBooking: 'Apply to booking form',
        roomsLabel: 'Rooms',
        typeLabel: 'Cleaning type',
      },
      rules: {
        roomsTitle: 'How we count rooms',
        roomsDesc:
          'Kitchen, entryway, and one bathroom are already included in every apartment base rate. An open-plan kitchen-living room counts as a single living zone.',
        adjustTitle: 'When rates may adjust',
        adjustDesc:
          'Only for homes with two or more bathrooms, heavy grease or smoke buildup, or non-standard oversized floor plans. The final quote is always agreed before work starts.',
      },
    },
    processSection: {
      kicker: 'Process',
      heading: 'Four calm steps from inquiry to spotless',
      subheading: 'Predictable scheduling, clear pricing, and accountable execution.',
      steps: [
        {
          number: '01',
          title: 'Request or call',
          description: 'Reach out via phone or Telegram with your space type and location.',
        },
        {
          number: '02',
          title: 'Quick consultation',
          description: 'We confirm details, lock in the final quote, and set your preferred time.',
        },
        {
          number: '03',
          title: 'On-site cleaning',
          description: 'Our uniformed specialists arrive with Kärcher tools and eco-safe detergents.',
        },
        {
          number: '04',
          title: 'Final walkthrough',
          description: 'Inspect the finished space and pay only once you are completely satisfied.',
        },
      ],
    },
    principlesSection: {
      kicker: 'Our standards',
      heading: 'Dependable care for every surface in your space',
      subheading:
        'Trained specialists, discreet uniforms, and certified formulas that protect natural stone, wood, and textiles.',
      items: [
        {
          title: 'Fixed quote upfront',
          description: 'Every price is confirmed prior to starting—no surprise fees upon completion.',
        },
        {
          title: 'Pay after inspection',
          description: 'Cash, Idram, Telcell, Visa/Mastercard, and corporate bank transfers accepted.',
        },
        {
          title: 'Free on-site touch-up',
          description: 'If any detail falls short, our team resolves it immediately at no extra cost.',
        },
        {
          title: 'Surface-safe methods',
          description: 'European eco-certified products paired with commercial Kärcher equipment.',
        },
      ],
      teamCaption: 'Streak-free glass and sunlit stone interiors across Yerevan',
      teamAlt: 'Penthouse lounge with spotless floor-to-ceiling panoramic windows',
    },
    faqSection: {
      kicker: 'FAQ',
      heading: 'Common questions',
      items: [
        {
          question: 'Do I need to supply cleaning products or tools?',
          answer:
            'No. Shine Cleaning brings all professional German Kärcher equipment and certified detergents. We only require access to water and electricity.',
        },
        {
          question: 'How long does a sofa take to dry after extraction?',
          answer:
            'Our high-suction extractor removes roughly 90% of moisture immediately. At room temperature, upholstery dries completely within 3–5 hours.',
        },
        {
          question: 'Do you serve areas outside Yerevan?',
          answer:
            'Yes. Arrival across all Yerevan districts is free, and we regularly serve homes and commercial properties in Kotayk, Ararat, Armavir, and nearby regions.',
        },
        {
          question: 'How do I pay for the service?',
          answer:
            'Payment is made only after completion and inspection. We accept cash, Idram, Telcell, Visa/Mastercard, and corporate bank transfers.',
        },
      ],
    },
    contactSection: {
      kicker: 'Contact',
      heading: 'Book a cleaning or request a consultation',
      subheading: 'Fast responses every day. Message us on Telegram or call directly.',
      phoneLabel: 'Phone & Telegram',
      addressLabel: 'Service area',
      addressValue: 'Yerevan, Armenia (all districts and nearby regions)',
      hoursLabel: 'Working hours',
      hoursValue: 'Daily, 09:00 – 21:00',
      socialsLabel: 'Social',
      formTitle: 'Quick booking request',
      formSubtitle: 'Complete the form to prepare your message for Telegram.',
      fields: {
        name: 'Your name *',
        namePlaceholder: 'e.g. Ani',
        phone: 'Phone number *',
        phonePlaceholder: '+374 77 000000',
        service: 'Service type *',
        date: 'Preferred date / time',
        datePlaceholder: 'e.g. Tomorrow, 11:00',
        address: 'Address / district',
        addressPlaceholder: 'e.g. Kentron',
        notes: 'Additional details',
        notesPlaceholder: 'Room count, floor area, or furniture items',
      },
      serviceOptions: {
        home: 'Home / apartment cleaning',
        sofa: 'Upholstery dry cleaning',
        office: 'Office / commercial cleaning',
        renovation: 'Post-renovation cleaning',
        windows: 'Window washing',
        carpet: 'Carpet cleaning',
      },
      errors: {
        nameRequired: 'Please enter your name (at least 2 characters).',
        phoneRequired: 'Please enter your phone number.',
        phoneInvalid: 'Enter a valid phone number (8–15 digits).',
      },
      submitTelegram: 'Send via Telegram',
      callDirect: 'Call now',
      success: {
        title: 'Your booking summary is ready',
        description:
          'Open Telegram or copy your formatted request below to send it to +374 77 442554.',
        openTelegram: 'Open Telegram',
        copyButton: 'Copy summary',
        copiedButton: 'Copied',
        newRequest: 'Start another request',
      },
    },
    footer: {
      bio: 'Professional cleaning and upholstery care for homes, offices, and commercial spaces in Yerevan.',
      servicesTitle: 'Services',
      connectTitle: 'Connect',
      hoursShort: 'Daily: 09:00–21:00',
      rights: 'All rights reserved.',
    },
  },
};
