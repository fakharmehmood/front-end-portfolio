window.LAMA_KB = {
  links: {
    home: 'https://pk.lamaretail.com/',
    faq: 'https://pk.lamaretail.com/pages/faqs',
    policy: 'https://pk.lamaretail.com/pages/return-exchange-policy',
    clearance: 'https://pk.lamaretail.com/collections/last-chance',
    instagram: 'https://www.instagram.com/lamaretail/',
    facebook: 'https://www.facebook.com/Lama-105719344378446',
    youtube: 'https://www.youtube.com/channel/UCy2wnvTRxfUshTztbdDds2g'
  },
  snapshot: { pkProducts: 2797 },
  intents: [
    {
      id: 'greeting',
      title: { en: 'Greeting', ur: 'Tahiyat' },
      keywords: ['hello','hi','hey','hii','good morning','good evening','good afternoon','good day','how are you','salam','assalam','assalam o alaikum','aoa','kya haal','kese ho','kesy ho','kaise ho','kya haal hai','السلام علیکم','سلام علیکم','سلام','کیسے ہو'],
      reply: {
        en: "Assalam o alaikum! I'm the LAMA concept support assistant. I understand English and Roman Urdu. Ask me about order tracking, delivery, sizes, returns, payments, prices or collections — or tap a quick question below.",
        ur: "Assalam o alaikum! Main LAMA ka concept support assistant hoon. Main English aur Roman Urdu dono samajhta hoon. Aap order tracking, delivery, size, return, payment, price ya collection ke baare mein pooch sakte hain — ya neeche koi quick question select karein."
      },
      quick: ['order_status','size_fit','returns','human'],
      sample: { en: 'Hello!', ur: 'Assalam o alaikum!' }
    },
    {
      id: 'order_status',
      title: { en: 'Order & tracking', ur: 'Order / parcel tracking' },
      keywords: ['order status','track','tracking','where is my order','where is my parcel','parcel status','shipment','dispatch','consignment','courier','awb','parcel','package','order kahan','parcel kahan','kahan hai','track karo','dispatch hua','order aa gaya','tracking number'],
      reply: {
        en: 'Once your order is dispatched, LAMA shares a third-party tracking number (per the official FAQ). You can follow your parcel with the tracking link in your confirmation email. If it\'s been a while with no update, the best next step is to contact LAMA directly. <a href="[[FAQ]]" target="_blank" rel="noopener noreferrer">Official FAQ ↗</a>',
        ur: 'Jab aap ka order dispatch hota hai, LAMA third-party tracking number share karta hai (official FAQ ke mutabiq). Apne confirmation email ke tracking link se aap parcel follow kar sakte hain. Agar kaafi time ho gaya ho aur koi update na ho, to behtar hai ke aap LAMA se direct contact karein. <a href="[[FAQ]]" target="_blank" rel="noopener noreferrer">Official FAQ ↗</a>'
      },
      quick: ['shipping','human','returns'],
      sample: { en: 'Where is my order?', ur: 'Mera order kahan hai?' }
    },
    {
      id: 'shipping',
      title: { en: 'Delivery & shipping', ur: 'Delivery / shipping' },
      keywords: ['delivery time','shipping time','how long','when will it arrive','delivery estimate','how many days','kitne din','kab aayega','kab tak aayega','kitna time','delivery kab','shipping','deliver'],
      reply: {
        en: 'Delivery timelines depend on your area and are shown at checkout. One useful detail from the site: free shipping on orders above Rs. 2,500 (current banner — it may change). After dispatch you get third-party tracking. <a href="[[HOME]]" target="_blank" rel="noopener noreferrer">Browse the store ↗</a>',
        ur: 'Delivery ka waqt aap ke area ke mutabiq hota hai aur checkout par dikhaya jata hai. Site se ek detail: Rs. 2,500 se ooper ke orders par free shipping (current banner — ye badal sakti hai). Dispatch ke baad aap ko third-party tracking milta hai. <a href="[[HOME]]" target="_blank" rel="noopener noreferrer">Store dekhein ↗</a>'
      },
      quick: ['order_status','human'],
      sample: { en: 'How many days does delivery take?', ur: 'Delivery kitne din mein hoti hai?' }
    },
    {
      id: 'size_fit',
      title: { en: 'Size & fit', ur: 'Size aur fit' },
      keywords: ['size','sizing','size chart','fit','measurement','measurements','which size','size guide','fit kaisa','kitni size','size kya hai','fit how','fit karta','size kya','kitna size'],
      reply: {
        en: 'LAMA keeps a size chart on each product page, and many styles also have a dedicated size chart page (pattern: pk.lamaretail.com/pages/STYLE-CODE). Match your measurements against the chart and read the fit note (slim / relaxed) — that usually settles it when you are between sizes. <a href="[[FAQ]]" target="_blank" rel="noopener noreferrer">Size charts ↗</a>',
        ur: 'LAMA har product page par size chart rakhta hai, aur kai styles ka apna size chart page bhi hota hai (pattern: pk.lamaretail.com/pages/STYLE-CODE). Apni measurements chart se match karein aur fit note (slim / relaxed) zaroor parhein — do sizes ke beech ho to yahi aap ko guide karega. <a href="[[FAQ]]" target="_blank" rel="noopener noreferrer">Size charts ↗</a>'
      },
      quick: ['style_help','human'],
      sample: { en: 'How do I find the right size?', ur: 'Sahi size kaise nikaloon?' }
    },
    {
      id: 'complaint',
      title: { en: 'Complaint / issue', ur: 'Shikayat / masla' },
      keywords: ['complaint','angry','terrible','worst','defective','quality','not working','scam','shikayat','gussa','khafa','kharib','masla','problem aaya','quality kharab','damaged','kharab aaya'],
      reply: {
        en: 'Sorry to hear that. I am a demo assistant, so I cannot resolve an order issue directly — but I have prepared a handoff brief with your message so a human agent could pick it up quickly. Official channels are linked in the right panel.',
        ur: 'Maazrat. Main demo assistant hoon, is liye order issue directly hal nahi kar sakta — lekin maine aap ka handoff brief tayar kar diya hai taake human agent jaldi handle kar sake. Official channels right panel mein linked hain.'
      },
      quick: ['returns','human'],
      sample: { en: 'My order arrived damaged.', ur: 'Mera order kharab aaya hai.' },
      handoff: true
    },
    {
      id: 'returns',
      title: { en: 'Returns & exchange', ur: 'Return / exchange' },
      keywords: ['return','returns','exchange','refund','money back','reship','replacement','wrong size','damaged item','wapas','wapis','paise wapas','paise mile','galat size','kharab aaya','return policy'],
      reply: {
        en: 'Honest answer: the official FAQ mentions exchanges within 7 days of delivery, while the policy page refers to 30 days under listed conditions — the two pages currently differ, so please confirm the exact window on the policy page before relying on it. Items are generally expected to be in resalable condition (tags, original packaging — see the policy for full conditions). <a href="[[POLICY]]" target="_blank" rel="noopener noreferrer">Policy page ↗</a> · <a href="[[FAQ]]" target="_blank" rel="noopener noreferrer">FAQ ↗</a>',
        ur: 'Seedha jawab: official FAQ mein delivery ke 7 dinon ke andar exchange ka zikr hai, jab ke policy page 30 din ki baat karta hai (moujooda sharton ke saath) — dono pages mein farq hai, is liye pakka window ke liye policy page zaroor dekhein. Usually items resalable condition mein hone chahiye (tags, original packaging — poori shartein policy par hain). <a href="[[POLICY]]" target="_blank" rel="noopener noreferrer">Policy page ↗</a> · <a href="[[FAQ]]" target="_blank" rel="noopener noreferrer">FAQ ↗</a>'
      },
      quick: ['complaint','human'],
      sample: { en: 'What is the return policy?', ur: 'Return policy kya hai?' }
    },
    {
      id: 'payment',
      title: { en: 'Payments', ur: 'Payment' },
      keywords: ['payment','paying','installment','installments','credit card','debit card','cash on delivery','cod','baadmay','emi','kaise pay','paisa','payment kaise','card se pay'],
      reply: {
        en: 'Payment options are shown at checkout. The store currently highlights BaadMay at checkout with pay-in-3-installments. Available methods can vary by order, so the checkout screen is the source of truth.',
        ur: 'Payment options checkout par dikhaye jate hain. Store abhi BaadMay highlight kar raha hai (3 easy installments mein). Methods order ke mutabiq badal sakte hain, is liye checkout screen hi sahi jawab hai.'
      },
      quick: ['price','human'],
      sample: { en: 'Can I pay in installments?', ur: 'Kya main installment mein pay kar sakta hoon?' }
    },
    {
      id: 'price',
      title: { en: 'Price & discounts', ur: 'Price / discount' },
      keywords: ['price','prices','cost','how much','mrp','discount','sale','clearance','kitna','qeemat','discount kahan','kam price','sale par','koi product','kitne ke','budget','under','sasta','sasti','cheapest','minimum price','kitne rupay'],
      reply: {
        en: 'Prices are on each product page (my catalog snapshot is from earlier, so treat it as outdated). For a specific budget, browse the collections and compare prices on the product pages. For the best value, the site runs a Clearance / Last Chance section. <a href="[[CLEARANCE]]" target="_blank" rel="noopener noreferrer">Clearance ↗</a> · <a href="[[HOME]]" target="_blank" rel="noopener noreferrer">Browse the store ↗</a>',
        ur: 'Prices har product page par likhe hain (mera snapshot purana hai, to usay outdated samjhein). Kisi specific budget ke liye collections browse kar ke product pages par prices compare karein. Best value ke liye site par Clearance / Last Chance section chalta hai. <a href="[[CLEARANCE]]" target="_blank" rel="noopener noreferrer">Clearance ↗</a> · <a href="[[HOME]]" target="_blank" rel="noopener noreferrer">Store dekhein ↗</a>'
      },
      quick: ['catalogue','human'],
      sample: { en: 'Where can I find discounts?', ur: 'Discount kahan milte hain?' }
    },
    {
      id: 'catalogue',
      title: { en: 'Catalogue & collections', ur: 'Catalog / collections' },
      keywords: ['how many products','new arrivals','new collection','fall winter','collections','what do you sell','catalog','range','kitne products','naya collection','kya kya hai','naya kya aaya'],
      reply: {
        en: 'Our snapshot counted 2,797 products in the Pakistan store (the live count changes). The site is currently highlighting the Fall Winter \'26 drop. Main collections: Women, Men, Shoes and Accessories. <a href="[[HOME]]" target="_blank" rel="noopener noreferrer">Browse the store ↗</a>',
        ur: 'Hamare snapshot mein Pakistan store mein 2,797 products the (live count badal ta rahta hai). Abhi site par Fall Winter \'26 drop highlight hai. Main collections: Women, Men, Shoes aur Accessories. <a href="[[HOME]]" target="_blank" rel="noopener noreferrer">Store dekhein ↗</a>'
      },
      quick: ['price','style_help'],
      sample: { en: 'How many products does LAMA have?', ur: 'Lama kitne products mein hai?' }
    },
    {
      id: 'style_help',
      title: { en: 'Styling help', ur: 'Style / pairing' },
      keywords: ['what to wear','outfit','match','pair','styling','occasion','kya pehno','pehno','kya pair karo','shadi','office ke liye','office event','wear','style kaisa','look kya'],
      reply: {
        en: 'Product pages already include "You may also like" and "Frequently bought together" sections for easy matching. For a fuller concept, see our sibling demo — The Outfit Edit — which builds complete looks within a budget (try it if it is deployed next to this demo).',
        ur: 'Product pages par "You may also like" aur "Frequently bought together" sections hain easy matching ke liye. Poore concept ke liye hamara doosra demo dekhein — The Outfit Edit — jo budget ke andar complete look banata hai (agar yeh demo iske saath deploy ho to try karein).'
      },
      quick: ['size_fit','human'],
      sample: { en: 'What should I wear to an office event?', ur: 'Office event ke liye kya pehnoon?' }
    },
    {
      id: 'human',
      title: { en: 'Human handoff', ur: 'Insan se baat' },
      keywords: ['human','agent','representative','real person','talk to someone','support team','phone','call','whatsapp','insan','call karo','baat karni hai','number do','agent se'],
      reply: {
        en: 'I am a concept demo, so I cannot route you live — but here is what a production build would do: hand a human agent a full transcript brief. I have prepared yours in the right panel. In the meantime, the official channels are: Instagram, Facebook, YouTube and the official FAQ.',
        ur: 'Main ek concept demo hoon, is liye live routing nahi kar sakta — lekin production build mein aap ka poora transcript brief human agent ko handoff hota. Maine aap ka brief right panel mein tayar kar diya hai. Tab tak official channels: Instagram, Facebook, YouTube aur official FAQ.'
      },
      quick: ['greeting'],
      sample: { en: 'I want to talk to a human.', ur: 'Mujhe insan se baat karni hai.' },
      handoff: true
    },
    {
      id: 'thanks',
      title: { en: 'Thanks', ur: 'Shukriya' },
      keywords: ['thanks','thank you','thx','appreciate','shukriya','shukria'],
      reply: {
        en: 'You are welcome! Anything else I can help with?',
        ur: 'Koi baat nahi! Koi aur sawal ho to poochein.'
      },
      quick: ['order_status','returns'],
      sample: { en: 'Thanks!', ur: 'Shukriya!' }
    },
    {
      id: 'bye',
      title: { en: 'Goodbye', ur: 'Alvida' },
      keywords: ['bye','goodbye','see you','thats all','that is all','no more','alvida','khuda hafiz','bas yahi tha'],
      reply: {
        en: 'Goodbye! Feel free to come back anytime.',
        ur: 'Khuda hafiz! Jab bhi sawal ho, yahan aaiye.'
      },
      quick: ['human'],
      sample: { en: 'Bye!', ur: 'Alvida!' }
    }
  ],
  fallback: {
    en: 'I am a rule-based concept assistant, so that one is outside my sample questions. I can help with: order tracking, delivery, sizes, returns, payments, prices or collections. Anything else is best handled by LAMA\'s team through their official channels. <a href="[[FAQ]]" target="_blank" rel="noopener noreferrer">FAQ ↗</a> · <a href="[[HOME]]" target="_blank" rel="noopener noreferrer">Store ↗</a>',
    ur: 'Main ek rule-based concept assistant hoon, is liye yeh sawal mere sample se bahar hai. Main yeh bata sakta hoon: order tracking, delivery, size, return, payment, price ya collections. Baqi ke liye LAMA ki team ke official channels behtar hain. <a href="[[FAQ]]" target="_blank" rel="noopener noreferrer">FAQ ↗</a> · <a href="[[HOME]]" target="_blank" rel="noopener noreferrer">Store ↗</a>'
  },
  fallbackQuick: ['order_status','returns','human']
};
