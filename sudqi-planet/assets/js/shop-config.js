/* ==========================================================================
   Sudqi Planet — store data
   Everything the landing page and the store page show lives here:
   the Shopify connection, the hero films, the collections and the products.
   See README.md → "Connecting Shopify".
   ========================================================================== */
window.SP_SHOP = {
  /* ---------- Shopify ----------
     storeDomain + storefrontToken  → real products, prices, stock and
     checkout are loaded from Shopify (Arabic + English via Translate & Adapt).
     storefrontUrl only             → buttons open each product on Shopify by handle. */
  storeDomain: "v11yfp-xe.myshopify.com",
  // Public Storefront API token (Headless channel): meant to be visible in the page.
  storefrontToken: "a7d50af32fab093cb579de6572543d90",
  storefrontUrl: "https://v11yfp-xe.myshopify.com",
  apiVersion: "2025-01",
  currency: { ar: "د.أ", en: "JOD" },
  // WhatsApp (international format, digits only): floating button, footer and "ask about this product".
  whatsapp: "962778378518",

  /* ---------- Opening offer ----------
     Shown once to each visitor in a pop-up, and in the announcement bar.
     "Order now" adds the code to the Shopify checkout automatically.
     Shopify itself enforces the limit: create the code in Shopify admin →
     Discounts (Percentage 15, "Limit number of times this discount can be used
     in total" = 20, "Limit to one use per customer").
     The live "codes left" count comes from /api/offer (tools/_worker.js);
     without it the offer shows without a count. Set active: false to end it. */
  offer: {
    active: true, code: "PLANET20", percent: 15, limit: 20,
    // the code works on single products only; packages keep their own saving
    singlesOnly: true,
    // free gift with every order that uses the code (packed by hand)
    gift: { ar: "مرطّب الشفاه Labello الأصلي", en: "an original Labello lip balm" }
  },

  /* ---------- Hero ----------
     The landing hero is assets/img/ai/hero.jpg (desktop) and hero-m.jpg (phones);
     replace those two files to change it. */

  /* ---------- Collections ----------
     `kind` groups them: brand lines and skin concerns.
     `tag` is the Shopify product tag that puts a product in the collection. */
  collections: [
    { id: "new", tag: "new", kind: "edit", ar: "الجديد", en: "New in", desc: { ar: "آخر ما وصل إلى كوكبنا.", en: "The latest to land on our planet." }, image: "assets/img/ai/hero-m.jpg" },
    { id: "dr-althea", tag: "dr-althea", kind: "brand", ar: "Dr. Althea", en: "Dr. Althea", desc: { ar: "عناية كورية مهدّئة بتركيبة ٣٤٥.", en: "Calming Korean care built on the 345 formula." }, image: "assets/img/ai/mist.jpg" },
    { id: "beauty-of-joseon", tag: "beauty-of-joseon", kind: "brand", ar: "Beauty of Joseon", en: "Beauty of Joseon", desc: { ar: "وصفات كورية تقليدية من الأرز والبرقوق.", en: "Traditional Korean recipes of rice and plum." }, image: "assets/img/ai/sun.jpg" },
    { id: "clinique", tag: "clinique", kind: "brand", ar: "Clinique", en: "Clinique", desc: { ar: "عناية غنية للجسم، بلا عطور.", en: "Rich body care, fragrance-free." }, image: "assets/img/ai/butter.jpg" },
    { id: "medicube", tag: "medicube", kind: "brand", ar: "medicube", en: "medicube", desc: { ar: "عناية كورية بالكولاجين لبشرةٍ ممتلئة.", en: "Korean collagen care for plumper skin." }, image: "assets/img/ai/collagen.jpg" },
    { id: "anua", tag: "anua", kind: "brand", ar: "Anua", en: "Anua", desc: { ar: "تركيبات كورية بسيطة من نبتة الهارتليف.", en: "Simple Korean formulas built on heartleaf." }, image: "assets/img/ai/toner.jpg" },
    { id: "arencia", tag: "arencia", kind: "brand", ar: "Arencia", en: "Arencia", desc: { ar: "عناية كورية من الأرز والنباتات.", en: "Korean care from rice and botanicals." }, image: "assets/img/ai/arencia.jpg" },
    { id: "fino", tag: "fino", kind: "brand", ar: "fino", en: "fino", desc: { ar: "عناية يابانية بالشعر من شيسيدو.", en: "Japanese hair care by Shiseido." }, image: "assets/img/ai/fino-mask.jpg" },
    { id: "packages", tag: "package", kind: "edit", ar: "الباقات", en: "Packages", desc: { ar: "روتين كامل بسعرٍ أقل.", en: "A full routine for less." }, image: "assets/img/ai/bundle-4.jpg" },
    { id: "bright", tag: "bright", kind: "concern", ar: "التفتيح", en: "Brightening", desc: { ar: "لونٌ موحّد وبقعٌ أخف.", en: "A more even tone, softer spots." }, image: "assets/img/ai/cream.jpg" },
    { id: "hydration", tag: "hydration", kind: "concern", ar: "الترطيب", en: "Hydration", desc: { ar: "لبشرةٍ عطشى تبحث عن الراحة.", en: "For thirsty skin that wants comfort." }, image: "assets/img/ai/bundle-3.jpg" },
    { id: "calm", tag: "calm", kind: "concern", ar: "التهدئة", en: "Calming", desc: { ar: "للبشرة الحساسة والمتعبة.", en: "For sensitive, tired skin." }, image: "assets/img/ai/cream.jpg" },
    { id: "cleanse", tag: "cleanse", kind: "concern", ar: "التنظيف", en: "Cleansing", desc: { ar: "الخطوة الأولى في كل روتين.", en: "The first step of every routine." }, image: "assets/img/ai/cleanser.jpg" },
    { id: "sun", tag: "sun", kind: "concern", ar: "الحماية من الشمس", en: "Sun care", desc: { ar: "الخطوة الأخيرة والأهم كل صباح.", en: "The last step, and the most important." }, image: "assets/img/ai/bundle-1.jpg" },
    { id: "hair", tag: "hair", kind: "concern", ar: "العناية بالشعر", en: "Hair care", desc: { ar: "لشعرٍ ناعمٍ ولامع من الجذور إلى الأطراف.", en: "For soft, glossy hair from root to tip." }, image: "assets/img/ai/fino-oil.jpg" },
    { id: "body", tag: "body", kind: "concern", ar: "العناية بالجسم", en: "Body care", desc: { ar: "نعومة تمتد من الوجه إلى الجسم.", en: "Softness from face to body." }, image: "assets/img/ai/butter.jpg" }
  ],

  /* ---------- Products ----------
     Descriptions are written from the brands' and retailers' published
     product information. Prices are in JOD; delivery is 1 JOD on top (set in Shopify shipping);
     compareAt shows the original price struck through. price: null shows
     "السعر قريبًا / Price soon". */
  products: [
    {
      handle: "dr-althea-345-relief-cream-mist",
      brand: "Dr. Althea",
      collections: ["new", "dr-althea", "hydration", "calm"],
      bestseller: true,
      badge: { ar: "جديد", en: "New" },
      name: { ar: "بخاخ الكريم ٣٤٥ للتهدئة", en: "345 Relief Cream Mist" },
      type: { ar: "بخاخ مرطّب · ١٠٠ مل", en: "Hydrating mist · 100 ml" },
      tagline: { ar: "كريم وماء في بخّة واحدة", en: "Cream and water in one spray" },
      desc: {
        ar: "بخاخ بطبقتين يجمع قوام الكريم بخفّة الماء: طبقة كريمية بماء نخالة الأرز وحمض الهيالورونيك والبانثينول، وطبقة مائية بالسنتيلا والصبار والماديكاسوسيد. يرطّب ويهدّئ البشرة الجافة والحساسة في أي وقت من اليوم، حتى فوق المكياج.",
        en: "A two-layer mist that pairs a cream layer of rice bran water, hyaluronic acid and panthenol with a water essence of centella, aloe and madecassoside. It hydrates and calms dry or sensitive skin at any time of day, even over makeup."
      },
      key: { ar: "ماء نخالة الأرز · حمض الهيالورونيك · بانثينول · سنتيلا", en: "Rice bran water · Hyaluronic acid · Panthenol · Centella" },
      how: { ar: "رجّيه جيدًا، ثم رشّيه على بُعد ٢٠ سم من الوجه.", en: "Shake well, then spray about 20 cm from the face." },
      price: 13,
      image: "assets/img/ai/mist.jpg",
      hover: "assets/img/ai/mist-2.jpg",
      gallery: ["assets/img/ai/mist.jpg", "assets/img/ai/mist-2.jpg", "assets/img/ai/mist-3.jpg"]
    },
    {
      handle: "dr-althea-345-whitening-cream",
      brand: "Dr. Althea",
      collections: ["new", "dr-althea", "calm", "bright"],
      bestseller: true,
      name: { ar: "كريم ٣٤٥ للتفتيح", en: "345 Whitening Cream" },
      type: { ar: "كريم جل · ٥٠ مل", en: "Gel-cream · 50 ml" },
      tagline: { ar: "لونٌ موحّد وبشرةٌ هادئة", en: "An even tone, calm skin" },
      desc: {
        ar: "كريم جل خفيف من تركيبة ٣٤٥ يجمع النياسيناميد والبانثينول وخلاصة التين الشوكي. يفتّح البقع الداكنة وآثار الحبوب، ويوحّد لون البشرة، ويدعم حاجزها ويهدّئها. يمتصّ بسرعة ولا يترك أثرًا دهنيًا.",
        en: "A light gel-cream from the 345 formula, with niacinamide, panthenol and prickly pear extract. It fades dark spots and post-breakout marks, evens out skin tone, and supports and calms the skin barrier. It sinks in fast with no greasy finish."
      },
      key: { ar: "نياسيناميد · بانثينول · خلاصة التين الشوكي", en: "Niacinamide · Panthenol · Prickly pear extract" },
      how: { ar: "ضعي كمية صغيرة كآخر خطوة في روتين الصباح والمساء.", en: "Apply a small amount as the last step, morning and night." },
      price: 10,
      image: "assets/img/ai/cream.jpg",
      hover: "assets/img/ai/cream-2.jpg",
      gallery: ["assets/img/ai/cream.jpg", "assets/img/ai/cream-2.jpg", "assets/img/ai/cream-3.jpg"]
    },
    {
      handle: "beauty-of-joseon-relief-sun-rice-probiotics",
      brand: "Beauty of Joseon",
      collections: ["new", "beauty-of-joseon", "sun"],
      bestseller: true,
      badge: { ar: "الأكثر طلبًا", en: "Bestseller" },
      name: { ar: "واقي الشمس بالأرز والبروبيوتيك", en: "Relief Sun: Rice + Probiotics" },
      type: { ar: "واقي شمس SPF50+ PA++++ · ٥٠ مل", en: "Sunscreen SPF50+ PA++++ · 50 ml" },
      tagline: { ar: "حماية يومية بلا أثر أبيض", en: "Daily protection, no white cast" },
      desc: {
        ar: "واقي شمس كوري مرطّب يحمي من أشعة UVA وUVB كل يوم. خلاصة الأرز والبروبيوتيك تمنح البشرة نعومة وإشراقًا، والنياسيناميد والغليسرين يحافظان على ترطيبها. قوام كريمي خفيف يمتصّ بسرعة بلا لمعة ولا أثر أبيض.",
        en: "A moisturising Korean sunscreen for everyday UVA and UVB protection. Rice extract and probiotics leave skin soft and bright, while niacinamide and glycerin keep it hydrated. A light cream that absorbs fast, with no shine and no white cast."
      },
      key: { ar: "خلاصة الأرز · بروبيوتيك · نياسيناميد · غليسرين", en: "Rice extract · Probiotics · Niacinamide · Glycerin" },
      how: { ar: "ضعيه كآخر خطوة صباحًا، وجدّديه كل ساعتين تحت الشمس.", en: "Apply as the last morning step; reapply every two hours in the sun." },
      price: 14,
      image: "assets/img/ai/sun.jpg",
      hover: "assets/img/ai/sun-2.jpg",
      gallery: ["assets/img/ai/sun.jpg", "assets/img/ai/sun-2.jpg", "assets/img/ai/sun-3.jpg"]
    },
    {
      handle: "beauty-of-joseon-green-plum-refreshing-cleanser",
      brand: "Beauty of Joseon",
      collections: ["new", "beauty-of-joseon", "cleanse"],
      name: { ar: "غسول البرقوق الأخضر المنعش", en: "Green Plum Refreshing Cleanser" },
      type: { ar: "غسول جل · ١٠٠ مل", en: "Gel cleanser · 100 ml" },
      tagline: { ar: "نظافة لطيفة بلا شدّ", en: "A gentle clean, no tightness" },
      desc: {
        ar: "غسول جل منخفض الحموضة بماء البرقوق الأخضر وخلاصة الماش. يزيل الشوائب والزيوت الزائدة بلطف، ويحافظ على توازن الماء والزيت، فتبقى البشرة منتعشة ومرتاحة بعد الغسل.",
        en: "A low-pH gel cleanser made with green plum water and mung bean extract. It gently lifts impurities and excess oil while keeping the skin's water and oil in balance, so skin feels fresh and comfortable after washing."
      },
      key: { ar: "ماء البرقوق الأخضر · خلاصة الماش", en: "Green plum water · Mung bean extract" },
      how: { ar: "دلّكي كمية صغيرة مع الماء على بشرة مبلّلة، ثم اشطفي.", en: "Lather a small amount with water on damp skin, then rinse." },
      price: 11,
      image: "assets/img/ai/cleanser.jpg",
      hover: "assets/img/ai/cleanser-2.jpg",
      gallery: ["assets/img/ai/cleanser.jpg", "assets/img/ai/cleanser-2.jpg", "assets/img/ai/cleanser-3.jpg"]
    },
    {
      handle: "clinique-deep-comfort-body-butter",
      brand: "Clinique",
      collections: ["clinique", "body", "hydration"],
      name: { ar: "زبدة الجسم ديب كومفورت", en: "Deep Comfort Body Butter" },
      type: { ar: "زبدة للجسم · ٢٠٠ مل", en: "Body butter · 200 ml" },
      tagline: { ar: "راحة غنية للبشرة الجافة جدًا", en: "Rich comfort for very dry skin" },
      desc: {
        ar: "كريم جسم غني بزبدة الشيا يذوب في البشرة الجافة فورًا، مع فيتامين E وحمض الهيالورونيك. مثالي للمناطق الخشنة كالمرفقين والركبتين والكعبين، وخالٍ من العطور.",
        en: "A rich, shea-butter body cream that melts straight into dry skin, with vitamin E and hyaluronic acid. Ideal for rough spots like elbows, knees and heels, and fragrance-free."
      },
      key: { ar: "زبدة الشيا · فيتامين E · حمض الهيالورونيك", en: "Shea butter · Vitamin E · Hyaluronic acid" },
      how: { ar: "ضعيه على بشرة نظيفة بعد الاستحمام. للجسم فقط.", en: "Smooth over clean skin after a shower. For body only." },
      price: 8,
      image: "assets/img/ai/butter.jpg",
      hover: "assets/img/ai/butter-2.jpg",
      gallery: ["assets/img/ai/butter.jpg", "assets/img/ai/butter-2.jpg", "assets/img/ai/butter-3.jpg"]
    },
    /* ---------- New arrivals (December 2026) ---------- */
    {
      handle: "medicube-triple-collagen-cream",
      brand: "medicube",
      collections: ["new", "medicube", "hydration"],
      fresh: true,
      badge: { ar: "وصل حديثًا", en: "Just landed" },
      name: { ar: "كريم الكولاجين الثلاثي", en: "Triple Collagen Cream" },
      type: { ar: "كريم للوجه · ٥٠ مل", en: "Face cream · 50 ml" },
      tagline: { ar: "بشرة ممتلئة ومرنة", en: "Plump, bouncy skin" },
      desc: {
        ar: "كريم مرطّب من medicube بثلاثة أنواع من الكولاجين، يغذّي البشرة ويمنحها ملمسًا ممتلئًا ومرونةً ونضارة، بقوامٍ ناعم يناسب كل أنواع البشرة.",
        en: "A moisturising cream from medicube with three types of collagen. It nourishes the skin and leaves it feeling plump, supple and fresh, in a soft texture for every skin type."
      },
      key: { ar: "كولاجين ثلاثي · لكل أنواع البشرة", en: "Triple collagen · For all skin types" },
      how: { ar: "ضعي كمية مناسبة كآخر خطوة في روتين الصباح والمساء.", en: "Apply a suitable amount as the last step, morning and night." },
      price: 16,
      image: "assets/img/ai/collagen.jpg",
      hover: "assets/img/ai/collagen-2.jpg",
      gallery: ["assets/img/ai/collagen.jpg", "assets/img/ai/collagen-2.jpg"]
    },
    {
      handle: "anua-heartleaf-77-soothing-toner",
      brand: "Anua",
      collections: ["new", "anua", "calm", "hydration"],
      fresh: true,
      badge: { ar: "وصل حديثًا", en: "Just landed" },
      name: { ar: "تونر الهارتليف ٧٧٪ المهدّئ", en: "Heartleaf 77% Soothing Toner" },
      type: { ar: "تونر · ٢٥٠ مل", en: "Toner · 250 ml" },
      tagline: { ar: "تهدئة يومية للبشرة الحساسة", en: "Everyday calm for sensitive skin" },
      desc: {
        ar: "تونر خفيف كالماء من Anua بنسبة ٧٧٪ من خلاصة نبتة الهارتليف، يهدّئ الاحمرار ويوازن البشرة ويرطّبها، ويهيّئها لما بعده من خطوات.",
        en: "A water-light toner from Anua with 77% heartleaf extract. It calms redness, balances and hydrates the skin, and preps it for the steps that follow."
      },
      key: { ar: "خلاصة الهارتليف ٧٧٪", en: "77% heartleaf extract" },
      how: { ar: "بعد الغسول، وزّعيه على الوجه براحة اليد أو بقطنة، صباحًا ومساءً.", en: "After cleansing, pat onto the face with your palms or a cotton pad, morning and night." },
      price: 14.5,
      image: "assets/img/ai/toner.jpg",
      hover: "assets/img/ai/toner-2.jpg",
      gallery: ["assets/img/ai/toner.jpg", "assets/img/ai/toner-2.jpg"]
    },
    {
      handle: "anua-pdrn-hyaluronic-acid-capsule-100-serum",
      brand: "Anua",
      collections: ["new", "anua", "hydration"],
      fresh: true,
      badge: { ar: "وصل حديثًا", en: "Just landed" },
      name: { ar: "سيروم PDRN بالهيالورونيك ١٠٠", en: "PDRN Hyaluronic Acid Capsule 100 Serum" },
      type: { ar: "سيروم · ٣٠ مل", en: "Serum · 30 ml" },
      tagline: { ar: "ترطيب مركّز وإشراقة", en: "Concentrated moisture and glow" },
      desc: {
        ar: "سيروم مركّز من Anua تُغلَّف مكوّناته في كبسولات: PDRN وحمض الهيالورونيك والكولاجين، ليرطّب البشرة بعمق ويمنحها إشراقة ونعومة.",
        en: "A concentrated serum from Anua that encapsulates its ingredients, PDRN, hyaluronic acid and collagen, to hydrate deeply and leave skin glowing and smooth."
      },
      key: { ar: "PDRN · حمض الهيالورونيك · كولاجين", en: "PDRN · Hyaluronic acid · Collagen" },
      how: { ar: "بعد التونر، وزّعي كمية مناسبة على الوجه حتى تمتصّها البشرة.", en: "After toner, smooth a suitable amount over the face until absorbed." },
      price: 15.5,
      image: "assets/img/ai/pdrn.jpg",
      hover: "assets/img/ai/pdrn-2.jpg",
      gallery: ["assets/img/ai/pdrn.jpg", "assets/img/ai/pdrn-2.jpg"]
    },
    {
      handle: "arencia-fresh-blue-hyssop-rice-mochi-cleanser",
      brand: "Arencia",
      collections: ["new", "arencia", "cleanse"],
      fresh: true,
      badge: { ar: "وصل حديثًا", en: "Just landed" },
      name: { ar: "غسول الموتشي بالأرز والزوفا الزرقاء", en: "Fresh Blue Hyssop Rice Mochi Cleanser" },
      type: { ar: "غسول · ١٢٠ غ", en: "Cleanser · 120 g" },
      tagline: { ar: "تنظيف عميق بملمس الموتشي", en: "A deep clean with a mochi bounce" },
      desc: {
        ar: "غسول كوري بقوام الموتشي المطّاطي من Arencia، بالأرز وخلاصة الزوفا الزرقاء، ينظّف المسام بعمق ويزيل الشوائب ويترك البشرة منتعشة ومرطّبة بلا شدّ.",
        en: "A Korean cleanser from Arencia with a bouncy mochi texture, made with rice and blue hyssop. It cleans pores deeply and lifts impurities, leaving skin fresh and hydrated, never tight."
      },
      key: { ar: "الأرز · الزوفا الزرقاء · تنظيف وترطيب", en: "Rice · Blue hyssop · Cleanses and hydrates" },
      how: { ar: "خذي كمية بالملعقة، وافركيها على وجهٍ مبلّل، ثم اشطفيه بالماء.", en: "Scoop a little with the spatula, massage onto a damp face, then rinse." },
      price: 15.5,
      image: "assets/img/ai/arencia.jpg",
      hover: "assets/img/ai/arencia-2.jpg",
      gallery: ["assets/img/ai/arencia.jpg", "assets/img/ai/arencia-2.jpg"]
    },
    {
      handle: "arencia-vitamin-c-booster-shot",
      brand: "Arencia",
      collections: ["new", "arencia", "bright"],
      fresh: true,
      badge: { ar: "وصل حديثًا", en: "Just landed" },
      name: { ar: "بوستر فيتامين C", en: "Vitamin C Booster Shot" },
      type: { ar: "مرطّب للوجه والعين · ٣٠ مل", en: "Face and eye moisturiser · 30 ml" },
      tagline: { ar: "إشراقة ولونٌ موحّد", en: "Radiance and an even tone" },
      desc: {
        ar: "سيروم ومرطّب للوجه والعين من Arencia بمركّب فيتامين C بنسبة ٥٪ مع الجلوتاثيون، يعزّز إشراقة البشرة ويوحّد لونها ويساعد على تخفيف التصبّغات.",
        en: "A face and eye serum-moisturiser from Arencia with a 5% vitamin C complex and glutathione. It boosts radiance, evens out skin tone and helps fade pigmentation."
      },
      key: { ar: "فيتامين C ٥٪ · جلوتاثيون", en: "5% vitamin C complex · Glutathione" },
      how: { ar: "وزّعي كمية صغيرة على الوجه وحول العين بعد السيروم، ويُستحسن واقي الشمس صباحًا.", en: "Smooth a little over the face and around the eyes after serum; follow with sunscreen in the morning." },
      price: 17,
      image: "assets/img/ai/vitc.jpg",
      hover: "assets/img/ai/vitc-2.jpg",
      gallery: ["assets/img/ai/vitc.jpg", "assets/img/ai/vitc-2.jpg"]
    },
    {
      handle: "fino-premium-touch-hair-oil",
      brand: "fino",
      collections: ["new", "fino", "hair"],
      fresh: true,
      badge: { ar: "وصل حديثًا", en: "Just landed" },
      name: { ar: "زيت الشعر فينو بريميوم تاتش", en: "fino Premium Touch Hair Oil" },
      type: { ar: "زيت للشعر · ٧٠ مل", en: "Hair oil · 70 ml" },
      tagline: { ar: "لمعان ونعومة حتى الأطراف", en: "Shine and softness to the tips" },
      desc: {
        ar: "زيت شعر ياباني مركّز من fino (شيسيدو) يغذّي الشعر المتعب حتى أطرافه، ويمنحه نعومةً ولمعانًا وملمسًا حريريًا بلا ثقل.",
        en: "A concentrated Japanese hair oil from fino (Shiseido) that nourishes tired hair right to the tips, leaving it soft, glossy and silky without weighing it down."
      },
      key: { ar: "زيت مركّز · للشعر المتضرّر", en: "Concentrated oil · For damaged hair" },
      how: { ar: "وزّعي ضغطة أو ضغطتين على أطراف الشعر الرطب أو الجاف.", en: "Work one or two pumps through the lengths and ends, on damp or dry hair." },
      price: 14.5,
      image: "assets/img/ai/fino-oil.jpg",
      hover: "assets/img/ai/fino-oil-2.jpg",
      gallery: ["assets/img/ai/fino-oil.jpg", "assets/img/ai/fino-oil-2.jpg"]
    },
    {
      handle: "fino-premium-touch-hair-mask",
      brand: "fino",
      collections: ["new", "fino", "hair"],
      fresh: true,
      badge: { ar: "وصل حديثًا", en: "Just landed" },
      name: { ar: "ماسك الشعر فينو بريميوم تاتش", en: "fino Premium Touch Hair Mask" },
      type: { ar: "ماسك للشعر · ٢٣٠ غ", en: "Hair mask · 230 g" },
      tagline: { ar: "ترميم عميق للشعر المتعب", en: "Deep repair for tired hair" },
      desc: {
        ar: "ماسك الشعر الياباني الشهير من fino (شيسيدو)، بقوامٍ غني يرمّم الشعر المتضرّر ويغذّيه بعمق، ليصبح ناعمًا ولامعًا وسهل التسريح.",
        en: "The well-loved Japanese hair mask from fino (Shiseido). Its rich texture repairs and deeply nourishes damaged hair, leaving it soft, glossy and easy to comb."
      },
      key: { ar: "ترميم عميق · للشعر المتضرّر", en: "Deep repair · For damaged hair" },
      how: { ar: "بعد الشامبو، وزّعيه على الشعر المبلّل واتركيه دقيقة إلى ثلاث دقائق، ثم اشطفيه.", en: "After shampoo, apply to damp hair, leave for one to three minutes, then rinse." },
      price: 14.5,
      image: "assets/img/ai/fino-mask.jpg",
      hover: "assets/img/ai/fino-mask-2.jpg",
      gallery: ["assets/img/ai/fino-mask.jpg", "assets/img/ai/fino-mask-2.jpg"]
    },
    /* ---------- Packages ---------- */
    {
      handle: "package-sun-cleanser",
      brand: "Sudqi Planet",
      collections: ["packages"],
      bestseller: true,
      badge: { ar: "باقة", en: "Package" },
      name: { ar: "باقة الحماية والنظافة", en: "Cleanse + Protect Package" },
      type: { ar: "واقي الشمس + غسول البرقوق", en: "Relief Sun + Green Plum Cleanser" },
      tagline: { ar: "بداية الروتين ونهايته", en: "The first and last step" },
      desc: { ar: "غسول البرقوق الأخضر لتنظيف لطيف، وواقي الشمس بالأرز والبروبيوتيك لحماية يومية بلا أثر أبيض. الخطوتان اللتان لا يستغني عنهما أي روتين.", en: "The Green Plum Cleanser for a gentle wash and Relief Sun: Rice + Probiotics for everyday protection with no white cast: the two steps every routine needs." },
      key: { ar: "Beauty of Joseon · قطعتان", en: "Beauty of Joseon · 2 pieces" },
      how: { ar: "الغسول صباحًا ومساءً، والواقي كآخر خطوة كل صباح.", en: "Cleanser morning and night; sunscreen as the last morning step." },
      price: 22, compareAt: 25,
      image: "assets/img/ai/bundle-1.jpg",
      hover: "assets/img/ai/sun.jpg",
      gallery: ["assets/img/ai/bundle-1.jpg", "assets/img/ai/sun.jpg", "assets/img/ai/cleanser.jpg"]
    },
    {
      handle: "package-sun-mist",
      brand: "Sudqi Planet",
      collections: ["packages"],
      badge: { ar: "باقة", en: "Package" },
      name: { ar: "باقة الترطيب والحماية", en: "Hydrate + Protect Package" },
      type: { ar: "واقي الشمس + بخاخ الكريم ٣٤٥", en: "Relief Sun + 345 Relief Cream Mist" },
      tagline: { ar: "ترطيب وحماية طوال اليوم", en: "Moisture and protection all day" },
      desc: { ar: "بخاخ الكريم ٣٤٥ لترطيب وتهدئة البشرة في أي وقت، مع واقي الشمس بالأرز والبروبيوتيك لحمايتها كل صباح.", en: "The 345 Relief Cream Mist to hydrate and calm skin at any time, with Relief Sun: Rice + Probiotics to protect it every morning." },
      key: { ar: "Dr. Althea · Beauty of Joseon · قطعتان", en: "Dr. Althea · Beauty of Joseon · 2 pieces" },
      how: { ar: "رشّي البخاخ متى احتجتِ، وضعي الواقي كل صباح.", en: "Mist whenever skin needs it; sunscreen every morning." },
      price: 22, compareAt: 27,
      image: "assets/img/ai/bundle-3.jpg",
      hover: "assets/img/ai/mist.jpg",
      gallery: ["assets/img/ai/bundle-3.jpg", "assets/img/ai/mist.jpg", "assets/img/ai/sun.jpg"]
    },
    {
      handle: "package-sun-cleanser-cream",
      brand: "Sudqi Planet",
      collections: ["packages"],
      badge: { ar: "باقة", en: "Package" },
      name: { ar: "باقة النظافة والتفتيح والحماية", en: "Cleanse, Brighten + Protect Package" },
      type: { ar: "واقي الشمس + الغسول + كريم ٣٤٥", en: "Relief Sun + Cleanser + 345 Whitening Cream" },
      tagline: { ar: "روتين كامل في ثلاث خطوات", en: "A full routine in three steps" },
      desc: { ar: "نظّفي بغسول البرقوق الأخضر، وفتّحي ووحّدي لون البشرة بكريم ٣٤٥، واحميها بواقي الشمس بالأرز والبروبيوتيك.", en: "Cleanse with the Green Plum Cleanser, brighten and even out tone with the 345 Whitening Cream, and protect with Relief Sun: Rice + Probiotics." },
      key: { ar: "Dr. Althea · Beauty of Joseon · ٣ قطع", en: "Dr. Althea · Beauty of Joseon · 3 pieces" },
      how: { ar: "غسول، ثم كريم، ثم واقي الشمس صباحًا.", en: "Cleanser, then cream, then sunscreen in the morning." },
      price: 29, compareAt: 35,
      image: "assets/img/ai/bundle-2.jpg",
      hover: "assets/img/ai/cream.jpg",
      gallery: ["assets/img/ai/bundle-2.jpg", "assets/img/ai/cleanser.jpg", "assets/img/ai/cream.jpg", "assets/img/ai/sun.jpg"]
    },
    {
      handle: "package-full-routine",
      brand: "Sudqi Planet",
      collections: ["packages"],
      bestseller: true,
      badge: { ar: "الأوفر", en: "Best value" },
      name: { ar: "باقة الروتين الكامل", en: "The Full Routine Package" },
      type: { ar: "واقي الشمس + كريم ٣٤٥ + البخاخ + الغسول", en: "Relief Sun + 345 Cream + Mist + Cleanser" },
      tagline: { ar: "كل ما تحتاجه بشرتكِ في علبة واحدة", en: "Everything your skin needs, in one box" },
      desc: { ar: "الروتين الكامل في علبة واحدة مغلّفة كهدية: غسول البرقوق الأخضر، وبخاخ الكريم ٣٤٥، وكريم ٣٤٥ للتفتيح، وواقي الشمس بالأرز والبروبيوتيك.", en: "The whole routine in one gift-wrapped box: the Green Plum Cleanser, the 345 Relief Cream Mist, the 345 Whitening Cream and Relief Sun: Rice + Probiotics." },
      key: { ar: "Dr. Althea · Beauty of Joseon · ٤ قطع", en: "Dr. Althea · Beauty of Joseon · 4 pieces" },
      how: { ar: "غسول، بخاخ، كريم، ثم واقي الشمس صباحًا.", en: "Cleanser, mist, cream, then sunscreen in the morning." },
      price: 34, compareAt: 48,
      image: "assets/img/ai/bundle-4.jpg",
      hover: "assets/img/ai/hero.jpg",
      gallery: ["assets/img/ai/bundle-4.jpg", "assets/img/ai/mist.jpg", "assets/img/ai/cream.jpg", "assets/img/ai/cleanser.jpg", "assets/img/ai/sun.jpg"]
    },
    {
      handle: "package-fino-hair",
      brand: "Sudqi Planet",
      collections: ["packages", "hair"],
      fresh: true,
      badge: { ar: "باقة جديدة", en: "New package" },
      name: { ar: "باقة فينو للشعر", en: "fino Hair Package" },
      type: { ar: "زيت الشعر + ماسك الشعر", en: "Hair Oil + Hair Mask" },
      tagline: { ar: "روتين كامل لشعرٍ ناعم", en: "A full routine for soft hair" },
      desc: { ar: "ماسك فينو لترميم الشعر بعد الشامبو، وزيت فينو لنعومة ولمعان كل يوم. ثنائي الشعر الياباني الأشهر في علبة واحدة.", en: "The fino mask to repair hair after shampoo and the fino oil for everyday softness and shine: Japan's best-known hair duo in one box." },
      key: { ar: "fino · قطعتان", en: "fino · 2 pieces" },
      how: { ar: "الماسك بعد الشامبو، والزيت على أطراف الشعر.", en: "Mask after shampoo; oil on the lengths and ends." },
      price: 25, compareAt: 29,
      image: "assets/img/ai/bundle-fino.jpg",
      hover: "assets/img/ai/fino-mask.jpg",
      gallery: ["assets/img/ai/bundle-fino.jpg", "assets/img/ai/fino-oil.jpg", "assets/img/ai/fino-mask.jpg"]
    },
    {
      handle: "package-arencia",
      brand: "Sudqi Planet",
      collections: ["packages"],
      fresh: true,
      badge: { ar: "باقة جديدة", en: "New package" },
      name: { ar: "باقة Arencia للنظافة والإشراقة", en: "Arencia Cleanse + Glow Package" },
      type: { ar: "غسول الموتشي + بوستر فيتامين C", en: "Rice Mochi Cleanser + Vitamin C Booster Shot" },
      tagline: { ar: "بشرة نظيفة ومشرقة", en: "Clean, radiant skin" },
      desc: { ar: "غسول الموتشي بالأرز والزوفا الزرقاء لتنظيف عميق، وبوستر فيتامين C لإشراقة ولونٍ موحّد.", en: "The rice and blue hyssop mochi cleanser for a deep clean, and the Vitamin C Booster Shot for radiance and an even tone." },
      key: { ar: "Arencia · قطعتان", en: "Arencia · 2 pieces" },
      how: { ar: "الغسول صباحًا ومساءً، ثم البوستر.", en: "Cleanser morning and night, then the booster." },
      price: 26, compareAt: 32.5,
      image: "assets/img/ai/bundle-arencia.jpg",
      hover: "assets/img/ai/arencia.jpg",
      gallery: ["assets/img/ai/bundle-arencia.jpg", "assets/img/ai/arencia.jpg", "assets/img/ai/vitc.jpg"]
    },
    {
      handle: "package-glow-trio",
      brand: "Sudqi Planet",
      collections: ["packages", "hydration"],
      fresh: true,
      badge: { ar: "باقة جديدة", en: "New package" },
      name: { ar: "باقة التونر والسيروم والكريم", en: "Toner, Serum + Cream Package" },
      type: { ar: "تونر Anua + سيروم PDRN + كريم الكولاجين", en: "Anua Toner + PDRN Serum + Collagen Cream" },
      tagline: { ar: "روتين ترطيب كامل في ثلاث خطوات", en: "A full hydration routine in three steps" },
      desc: { ar: "تونر الهارتليف ٧٧٪ للتهدئة، وسيروم PDRN بالهيالورونيك للترطيب المركّز، وكريم الكولاجين الثلاثي لبشرة ممتلئة ومرنة.", en: "The Heartleaf 77% toner to calm, the PDRN hyaluronic serum for concentrated moisture and the Triple Collagen Cream for plump, supple skin." },
      key: { ar: "Anua · medicube · ٣ قطع", en: "Anua · medicube · 3 pieces" },
      how: { ar: "تونر، ثم سيروم، ثم كريم، صباحًا ومساءً.", en: "Toner, then serum, then cream, morning and night." },
      price: 30.5, compareAt: 46,
      image: "assets/img/ai/bundle-glow.jpg",
      hover: "assets/img/ai/collagen.jpg",
      gallery: ["assets/img/ai/bundle-glow.jpg", "assets/img/ai/toner.jpg", "assets/img/ai/pdrn.jpg", "assets/img/ai/collagen.jpg"]
    },
    {
      handle: "package-anua",
      brand: "Sudqi Planet",
      collections: ["packages", "calm"],
      fresh: true,
      badge: { ar: "باقة جديدة", en: "New package" },
      name: { ar: "باقة Anua", en: "Anua Package" },
      type: { ar: "تونر الهارتليف + سيروم PDRN", en: "Heartleaf Toner + PDRN Serum" },
      tagline: { ar: "تهدئة وترطيب", en: "Calm and hydrate" },
      desc: { ar: "تونر الهارتليف ٧٧٪ يهدّئ البشرة ويهيّئها، وسيروم PDRN بالهيالورونيك يرطّبها بعمق ويمنحها إشراقة.", en: "The Heartleaf 77% toner calms and preps the skin; the PDRN hyaluronic serum hydrates deeply and adds glow." },
      key: { ar: "Anua · قطعتان", en: "Anua · 2 pieces" },
      how: { ar: "التونر بعد الغسول، ثم السيروم.", en: "Toner after cleansing, then the serum." },
      price: 25, compareAt: 30,
      image: "assets/img/ai/bundle-anua.jpg",
      hover: "assets/img/ai/toner.jpg",
      gallery: ["assets/img/ai/bundle-anua.jpg", "assets/img/ai/toner.jpg", "assets/img/ai/pdrn.jpg"]
    }
  ]
};
