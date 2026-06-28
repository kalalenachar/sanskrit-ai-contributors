// app.js - Sanskrit AI Project Team Presentation Logic & Data

// Detailed target database of Indian giants and philanthropists
const contributorsData = [
    {
        id: "nita_ambani",
        name: "Nita Ambani",
        title: "Chairperson, Reliance Foundation",
        category: "Mega Philanthropists & Heritage Patrons",
        worthUSD: 115.0,
        worthINR: "9.6 Lakh Crore (Family)",
        spiritualScore: 8,
        techScore: 8,
        foundation: "Reliance Foundation & NMACC",
        contributions: "Drives Reliance Foundation’s massive scale, including the **Nita Mukesh Ambani Cultural Centre (NMACC)** to preserve and showcase classical Indian arts. Led the launch of **Jio Institute**, and supported rural digital transformation, heritage crafts revitalization, and education for millions.",
        spiritualVibe: "Deeply devout, performs grand Pujas at Reliance projects, actively promotes traditional Indian arts.",
        spiritualPath: "Devout follower of **Shrinathji (Pushtimarg Vaishnavism)**. Regularly visits the **Nathdwara Temple** in Rajasthan and aligns her initiatives with traditional Vaishnava family values.",
        strategy: [
            "**Pitch national pride & historical preservation**: Conserving 4 Crore pages of Sanskrit Granthas as the foundational data of Indian AI.",
            "**Connect with Jio Brain / Hanooman AI**: She can fund the digitization, and Jio can host the Sanskrit LLM.",
            "**Global Heritage positioning**: Present as a global cultural showcase similar to the NMACC."
        ],
        pagesTarget: "₹10 Crore",
        avatarImg: "https://upload.wikimedia.org/wikipedia/commons/e/e0/Nita_Ambani_in_2023.jpg"
    },
    {
        id: "sudha_murty",
        name: "Sudha Murty",
        title: "Author & Former Chairperson, Infosys Foundation",
        category: "Mega Philanthropists & Heritage Patrons",
        worthUSD: 1.2,
        worthINR: "10,000+ Crore",
        spiritualScore: 10,
        techScore: 10,
        foundation: "Infosys Foundation & Murty Foundation",
        contributions: "Through Infosys Foundation, funded the restoration of ancient heritage sites, established over **80,000 school libraries**, and supported traditional artists. Actively supports the preservation of **endangered palm-leaf manuscripts** and classical literature translation.",
        spiritualVibe: "Vedic traditionalist, simple living, high thinking, deep faith in Sanatana Dharma values and history.",
        spiritualPath: "Follower of the universal philosophy of **Swami Vivekananda** and **Sri Ramakrishna Paramahamsa**. Lives a simple life guided by the karma-yoga principles of the **Bhagavad Gita**.",
        strategy: [
            "**Save ancient manuscripts**: Focus on saving decaying physical texts and bringing them to digital formats.",
            "**Highlight educational value**: Enable children and scholars to query ancient wisdom using simple vernacular AI search tools.",
            "**Dharmic execution**: Emphasize the ethical and non-profit nature of the project (she values humility and transparency)."
        ],
        pagesTarget: "₹5 Crore",
        avatarImg: "https://upload.wikimedia.org/wikipedia/commons/e/ee/Sudha_Murthy_at_the_Presidential_Awards_2023_%28cropped%29.jpg"
    },
    {
        id: "rohan_murty",
        name: "Rohan Murty",
        title: "Founder, Murty Classical Library of India (Harvard)",
        category: "Tech & AI Leaders",
        worthUSD: 4.5,
        worthINR: "37,000+ Crore (Family)",
        spiritualScore: 9,
        techScore: 10,
        foundation: "Murty Classical Library of India (Harvard University Press)",
        contributions: "Founded and personally funded the **Murty Classical Library of India** at Harvard University — a landmark multi-language, multi-century translation series of Indian classical texts including Sanskrit, Tamil, Telugu, and Persian. This is the most prestigious ongoing Sanskrit manuscript publication project in the world. Also holds a Harvard CS PhD and worked as a researcher at Google.",
        spiritualVibe: "Deep intellectual reverence for India's classical literary heritage. Believes in making ancient texts accessible to modern scholars through rigorous translation and digital access.",
        spiritualPath: "Influenced by his family's deep **Vaishnava** roots and his mother Sudha Murty's karma-yoga philosophy. His work on the Murty Classical Library is itself a form of **Vidya Dana** — the highest form of knowledge-giving in Dharmic tradition.",
        strategy: [
            "**Direct alignment:** The Murty Classical Library already does exactly what we are building — he is our most natural funder and potential advisor.",
            "**AI as force multiplier:** Show how our Sanskrit AI OCR and retrieval layer can exponentially accelerate the Library's publication pipeline.",
            "**Harvard + IIT credibility:** Frame as a collaboration between the Murty Library's scholarly standards and India's top computational linguists.",
            "**The Ask:** Request ₹10 Crore as a founding grant. Offer to name the core AI engine the 'Murty Sanskrit Intelligence Layer'."
        ],
        pagesTarget: "₹10 Crore",
        avatarImg: "https://upload.wikimedia.org/wikipedia/commons/e/e1/Rohan_Murty_Harvard.jpg"
    },
    {
        id: "venu_srinivasan",
        name: "Venu Srinivasan",
        title: "Chairman Emeritus, TVS Motor Company",
        category: "Traditional & Culturally Deep",
        worthUSD: 3.4,
        worthINR: "28,000+ Crore",
        spiritualScore: 10,
        techScore: 9,
        foundation: "Srinivasan Services Trust",
        contributions: "Through the Srinivasan Services Trust, spearheaded the historic, multi-crore restoration of the **Sri Ranganathaswamy Temple in Srirangam**, winning the **UNESCO Asia-Pacific Award of Merit**. Championed Vedic pathashalas and rural development in 5,000+ villages.",
        spiritualVibe: "Strong patron of South Indian temples, Vedic pathashalas, and Shastra preservation. Highly spiritual.",
        spiritualPath: "Staunch follower of **Sri Vaishnavism (Ramanujacharya lineage)** and the **Kanchi Kamakoti Peetham**. Serves on the board of **Tirumala Tirupati Devasthanams (TTD)**.",
        strategy: [
            "**Preserve traditional Shastras**: Focus heavily on South Indian temple manuscripts (Dharma, Mimamsa, Vyakarana).",
            "**Vedic preservation duty**: Present as a cultural duty (Dharma Seva) to prevent permanent loss of text heritage.",
            "**Keep AI jargon low**: Focus on 'saving the words of Rishis' instead of complex technology terms."
        ],
        pagesTarget: "₹3 Crore",
        avatarImg: "https://upload.wikimedia.org/wikipedia/commons/1/1d/Venu_Srinivasan_at_the_Presidential_Awards_2020_%28cropped%29.jpg"
    },
    {
        id: "sridhar_vembu",
        name: "Sridhar Vembu",
        title: "Founder & CEO, Zoho Corporation",
        category: "Tech & AI Leaders",
        worthUSD: 3.8,
        worthINR: "31,000+ Crore",
        spiritualScore: 8,
        techScore: 10,
        foundation: "Zoho Rural Development Initiative",
        contributions: "Pioneered rural development by setting up local offices and schools in Tenkasi and Kanyakumari. Focuses on **practical, zero-cost rural schooling** and explores computational research to integrate **traditional Indian knowledge systems** with modern software development.",
        spiritualVibe: "Civilizational thinker. Firm believer in bridging traditional Indian philosophy and cultural capital with advanced systems design.",
        spiritualPath: "Pragmatic practitioner of **Advaita Vedanta**, deeply influenced by the spiritual discourses of **Swami Chinmayananda** and **Swami Vivekananda**.",
        strategy: [
            "**Sovereign Cultural AI infrastructure**: Position as sovereign Indian data infrastructure to avoid Western LLM biases.",
            "**Rural digitization hubs**: Highlight rural employment opportunities for digitizing and annotating texts.",
            "**Establish local centers**: Propose setting up high-impact scan and annotation hubs in rural Tamil Nadu."
        ],
        pagesTarget: "₹4 Crore",
        avatarImg: "https://upload.wikimedia.org/wikipedia/commons/5/5a/Sridhar_Vembu.jpg"
    },
    {
        id: "tv_mohandas_pai",
        name: "T.V. Mohandas Pai",
        title: "Chairman, Manipal Global Education Services",
        category: "Tech & AI Leaders",
        worthUSD: 0.2,
        worthINR: "1,600+ Crore",
        spiritualScore: 9,
        techScore: 9,
        foundation: "Aarin Capital / Akshaya Patra Co-founder",
        contributions: "Supporters of **Indology, digital Sanskrit indexing**, and Indic causes. Co-founded the **Akshaya Patra Foundation** which feeds over 2 million school children daily, and actively funds digital archiving initiatives to document India’s intellectual history.",
        spiritualVibe: "Vocal defender of Indian civilizational heritage, deeply patriotic, funds historical and Indological revisionist projects.",
        spiritualPath: "Follower of the **Madhva Sampradaya** (associated with the **Udupi Sri Krishna Temple**) and patron of the **Chinmaya Mission**'s cultural education programs.",
        strategy: [
            "**Prevent Western model bias**: Emphasize how foreign LLMs misrepresent Sanskrit sources without primary data.",
            "**Advocate Sanskrit-AI integration**: Pitch the technical and civilizational urgency of computational Indology.",
            "**Utilize his network**: Ask him to connect the project with other tech leaders and family offices."
        ],
        pagesTarget: "₹2 Crore",
        avatarImg: "https://upload.wikimedia.org/wikipedia/commons/5/56/T.V._Mohandas_Pai_at_the_Regional_Conference_on_Sovereignty_of_Data_in_India_%28cropped%29.jpg"
    },
    {
        id: "sangita_jindal",
        name: "Sangita Jindal",
        title: "Chairperson, JSW Foundation",
        category: "Mega Philanthropists & Heritage Patrons",
        worthUSD: 22.0,
        worthINR: "1.8 Lakh Crore (Family)",
        spiritualScore: 7,
        techScore: 6,
        foundation: "JSW Foundation",
        contributions: "As Chairperson of JSW Foundation, led the award-winning conservation of the **Krishna Temple in Hampi** (Vijayanagara ruins) and the restoration of the Mughal-era **Shalimar Bagh** in Kashmir, bridging physical architectural heritage with digital preservation.",
        spiritualVibe: "Art historian, patron of historical architecture, highly values conservation of physical and structural Indian heritage.",
        spiritualPath: "Devoted to the **Krishna bhakti** tradition of the Jindal family. Inspired by the teachings of **Swami Chinmayananda** on heritage preservation as a form of worship.",
        strategy: [
            "**Intellectual monuments conservation**: Compare saving manuscripts to JSW's physical restorations (like Hampi).",
            "**Create a digital museum**: Suggest high-resolution scanning to create a national digital Sanskrit gallery.",
            "**Virtual art showcases**: Partner to show digitized arts and manuscripts in modern digital galleries."
        ],
        pagesTarget: "₹4 Crore",
        avatarImg: "https://upload.wikimedia.org/wikipedia/commons/6/64/Sangita_Jindal.jpg"
    },
    {
        id: "gm_rao",
        name: "G.M. Rao",
        title: "Founder Chairman, GMR Group",
        category: "Traditional & Culturally Deep",
        worthUSD: 2.1,
        worthINR: "17,500 Crore",
        spiritualScore: 10,
        techScore: 5,
        foundation: "GMR Varalakshmi Foundation",
        contributions: "Pledged personal family wealth to the **GMR Varalakshmi Foundation**, which runs vocational training hubs and educational institutes. Strongly supports **traditional Vedic gurukuls** and temple restoration trusts across Andhra Pradesh and Telangana.",
        spiritualVibe: "Deeply spiritual and religious. He restructured his entire family business assets inspired by spiritual unity and trust.",
        spiritualPath: "Devout follower of **Sri Sathya Sai Baba**. Runs his entire family trust and business governance model based on the principle of **spiritual trusteeship**.",
        strategy: [
            "**Direct Dharma Seva**: Frame as a direct service to Sanatana Dharma and heritage conservation.",
            "**Sponsor Gurukul scholars**: Provide traditional Sanskrit scholars with career paths in digital indexing.",
            "**Name the archive**: Propose establishing a digital repository named after his family deity."
        ],
        pagesTarget: "₹3 Crore",
        avatarImg: "https://upload.wikimedia.org/wikipedia/commons/0/01/Grandhi_Mallikarjuna_Rao.jpg"
    },
    {
        id: "birla_family",
        name: "Birla Family (KM Birla)",
        title: "Chairman, Aditya Birla Group",
        category: "Traditional & Culturally Deep",
        worthUSD: 22.5,
        worthINR: "1.85 Lakh Crore (Family)",
        spiritualScore: 9,
        techScore: 6,
        foundation: "K.K. Birla Foundation & Birla Mandir Trusts",
        contributions: "Through the K.K. Birla Foundation, promotes literature in Indian languages via the prestigious **Saraswati Samman** and **Vyas Samman**. Built and maintains iconic **Birla Mandir temples** globally, integrating community spaces with cultural learning.",
        spiritualVibe: "Deeply rooted in traditional Sanatana culture, historically one of the premier industrial families supporting Hindu institutions.",
        spiritualPath: "Historically aligned with traditional **Sanatana Dharma Vaishnava** gurus and the ethical/spiritual guidance of **Mahatma Gandhi's spiritual circle**.",
        strategy: [
            "**Promote Sanskrit literature**: Align with the Birla legacy of honoring Indian languages (e.g., Saraswati Samman).",
            "**Fulfill literary mission**: Frame as digitizing the source of all Indian vernaculars.",
            "**BITS Pilani collaboration**: Propose partnering with BITS for tech translation and NLP research."
        ],
        pagesTarget: "₹6 Crore",
        avatarImg: "https://upload.wikimedia.org/wikipedia/commons/5/50/Kumar_Mangalam_Birla.jpg"
    },
    {
        id: "bhavish_aggarwal",
        name: "Bhavish Aggarwal",
        title: "Founder, Ola & Krutrim AI",
        category: "Tech & AI Leaders",
        worthUSD: 1.4,
        worthINR: "11,500 Crore",
        spiritualScore: 7,
        techScore: 10,
        foundation: "Krutrim AI Research Initiative",
        contributions: "Promotes technical self-reliance through Ola and **Krutrim AI**, India's first home-grown AI model. Focuses on building **multilingual LLM training datasets** and computational engines that natively support classical and regional Indian languages.",
        spiritualVibe: "Tech-nationalist. Promotes the pride of Indian computing, actively aligns himself with Indian roots and heritage.",
        spiritualPath: "Inspired by the nationalist-spiritual philosophy of **Swami Vivekananda** and scientific Vedantin ideals of intellectual self-reliance.",
        strategy: [
            "**Train Krutrim AI**: Present Sanskrit corpus as invaluable training data for India's sovereign model.",
            "**Outperform foreign models**: Show how Krutrim can lead in Indian logic (Nyaya Shastra) with native Sanskrit data.",
            "**Ask for compute resources**: Request GPU access or research partnerships instead of simple cash funding."
        ],
        pagesTarget: "₹5 Crore",
        avatarImg: "https://upload.wikimedia.org/wikipedia/commons/c/c9/Bhavish_Aggarwal_at_the_Bengaluru_Space_Expo_2022_%28cropped%29.jpg"
    },
    {
        id: "ajay_piramal",
        name: "Ajay Piramal",
        title: "Chairman, Piramal Group",
        category: "Traditional & Culturally Deep",
        worthUSD: 2.8,
        worthINR: "23,000 Crore",
        spiritualScore: 10,
        techScore: 7,
        foundation: "Piramal Foundation",
        contributions: "Through Piramal Foundation, drives initiatives in healthcare, education, and safe drinking water. He is a deep scholar of the **Bhagavad Gita** and integrates **Vedic wisdom** into leadership training through the **Piramal School of Leadership**.",
        spiritualVibe: "Vedantin. Gives weekly lectures on Bhagavad Gita, believes in the integration of spiritual values with modern corporate management.",
        spiritualPath: "Dedicated disciple of **Swami Chinmayananda (Chinmaya Mission)**. Extensively studies the **Bhagavad Gita** and integrates Vedic leadership principles into business.",
        strategy: [
            "**Preserve philosophical texts**: Pitch the digitization of Upanishads, Gita, and Advaita/Vishishtadvaita literature.",
            "**Gita-based leadership AI**: Propose a specialized module teaching traditional leadership and mental resilience.",
            "**Ethical AI framework**: Use Sanskrit texts to help guide ethical AI guardrails."
        ],
        pagesTarget: "₹3 Crore",
        avatarImg: "https://upload.wikimedia.org/wikipedia/commons/3/30/Ajay_G._Piramal.jpg"
    },
    {
        id: "kris_gopalakrishnan",
        name: "Kris Gopalakrishnan",
        title: "Co-founder, Infosys / Chairman, Axilor Ventures",
        category: "Tech & AI Leaders",
        worthUSD: 3.9,
        worthINR: "32,000+ Crore",
        spiritualScore: 8,
        techScore: 10,
        foundation: "Pratiksha Trust & Itihasa Research",
        contributions: "Co-funded the **Pratiksha Trust** to support advanced brain research at IISc and clinical research at NIMHANS. Founded **itihaasa**, a digital archive chronicling India's IT history, and supports research on the **history of Indian science and technology**.",
        spiritualVibe: "Quiet patron of science and history, deeply interested in Indian scientific heritage (Maths, Astronomy, Ayurveda) written in Sanskrit.",
        spiritualPath: "Follower of **Swami Vivekananda's practical Vedanta**. Focuses on the intersection of modern cognitive science with ancient Indian theories of **consciousness**.",
        strategy: [
            "**Preserve scientific heritage**: Focus on ancient Indian mathematics, astronomy, and Ayurveda.",
            "**Extend digital archives**: Pitch as the ultimate extension of his existing digital history projects.",
            "**Define data standards**: Focus on OCR accuracy, metadata design, and open-source database scaling."
        ],
        pagesTarget: "₹5 Crore",
        avatarImg: "https://upload.wikimedia.org/wikipedia/commons/c/cc/Senapathy_Gopalakrishnan_WSIS_cropped.jpg"
    },
    {
        id: "anand_mahindra",
        name: "Anand Mahindra",
        title: "Chairman, Mahindra Group",
        category: "Mega Philanthropists & Heritage Patrons",
        worthUSD: 3.2,
        worthINR: "26,000+ Crore",
        spiritualScore: 7,
        techScore: 8,
        foundation: "Mahindra Foundation / Naandi Foundation",
        contributions: "Funded the **Mahindra Humanities Center at Harvard** with a $10 million endowment. Promotes Indian cultural heritage by organizing the **Mahindra Kabira Festival** in Varanasi and supporting traditional Indian performing arts and public education.",
        spiritualVibe: "Aesthetic patriot. Believes in soft power, global recognition of Indian arts, and cultural pride.",
        spiritualPath: "Attuned to the syncretic spiritual path of the **mystic poet Kabir** and the philosophical inquiry of **Jiddu Krishnamurti**, emphasizing universal humanism.",
        strategy: [
            "**Global soft power**: Show how Sanskrit AI establishes India as a leader in computational humanities.",
            "**Academic alliances**: Connect the digital database with Harvard or European Indology centers.",
            "**Digital storytelling**: Preserve classical epics, poetry, and philosophical texts in searchable form."
        ],
        pagesTarget: "₹3 Crore",
        avatarImg: "https://upload.wikimedia.org/wikipedia/commons/0/05/Anand_Mahindra_in_July_2023.jpg"
    },
    {
        id: "shiv_nadar",
        name: "Shiv Nadar & Roshni Nadar",
        title: "Founder & Chairperson, HCL Technologies",
        category: "Mega Philanthropists & Heritage Patrons",
        worthUSD: 38.5,
        worthINR: "3.2 Lakh Crore",
        spiritualScore: 8,
        techScore: 9,
        foundation: "Shiv Nadar Foundation",
        contributions: "Through the Shiv Nadar Foundation, has committed over **$1.1 Billion** to education and arts. Founded **Shiv Nadar University**, built VidyaGyan leadership academies for rural children, and established the **Kiran Nadar Museum of Art (KNMA)**.",
        spiritualVibe: "Supporter of classical Indian arts and music. Deeply respects traditional learning systems and gurukuls.",
        spiritualPath: "Follower of **Sri Sathya Sai Baba** and the **Kanchi Kamakoti Peetham**. Aligns his educational trusts with traditional Vedic values of charity (Daana).",
        strategy: [
            "**Establish a Sanskrit-AI Lab**: Propose collaboration with Shiv Nadar University (SNU) research labs.",
            "**High-tech education**: Build digital learning platforms for schools and colleges.",
            "**Heritage mapping**: Connect with Roshni Nadar's interest in mapping and cataloging cultural assets."
        ],
        pagesTarget: "₹8 Crore",
        avatarImg: "https://upload.wikimedia.org/wikipedia/commons/c/c0/Roshni_Nadar.jpg"
    },
    {
        id: "prathap_reddy",
        name: "Dr. Prathap C. Reddy",
        title: "Founder Chairman, Apollo Hospitals",
        category: "Traditional & Culturally Deep",
        worthUSD: 3.1,
        worthINR: "25,000+ Crore",
        spiritualScore: 10,
        techScore: 6,
        foundation: "Apollo Hospitals Charitable Trust",
        contributions: "Through Apollo Hospitals Charitable Trust, runs rural healthcare camps and medical education. Personally funds **traditional Vedic pathashalas** and works to document and validate **traditional Indian wellness and Ayurvedic medicine**.",
        spiritualVibe: "Deeply devout, maintains a temple in almost every hospital, follows traditional Vedic rituals daily.",
        spiritualPath: "Devout follower of the **Kanchi Kamakoti Peetham (Sankaracharya lineage)** and **Sri Sathya Sai Baba**, integrating Vedic wellness concepts into modern healthcare.",
        strategy: [
            "**Digitize ancient wellness**: Focus on Ayurvedic, Siddha, and traditional health manuscripts.",
            "**AI-driven remedies analysis**: Analyze ancient treatises to discover preventive health solutions.",
            "**Vedic medical database**: Make verified medical texts searchable for the global scientific community."
        ],
        pagesTarget: "₹3 Crore",
        avatarImg: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Prathap_C._Reddy_at_the_Presidential_Awards_2010_%28cropped%29.jpg"
    },
    {
        id: "adani_family",
        name: "Adani Family (Gautam Adani)",
        title: "Chairman, Adani Group",
        category: "Mega Philanthropists & Heritage Patrons",
        worthUSD: 85.0,
        worthINR: "7 Lakh Crore",
        spiritualScore: 8,
        techScore: 7,
        foundation: "Adani Foundation",
        contributions: "Through Adani Foundation, drives rural education (Adani Vidya Mandir), healthcare, and infrastructure. Aligns corporate philanthropy with **National Education Policy (NEP) guidelines** to promote traditional Indian knowledge and heritage.",
        spiritualVibe: "Devout, patriotic, aligns strongly with national resurgence, temple construction projects, and large-scale heritage events.",
        spiritualPath: "Devout practitioners of **Pushtimarg Vaishnavism (Shrinathji)**, with deep familial ties to traditional Jain spiritual acharyas and temple trusts.",
        strategy: [
            "**Build the Digital Knowledge Wall**: Frame the project as a massive national strategic asset.",
            "**Sponsor scanning equipment**: Ask the group to fund high-capacity scan centers near heritage hubs.",
            "**Align with NEP goals**: Position under the National Education Policy for Indian Knowledge Systems."
        ],
        pagesTarget: "₹10 Crore",
        avatarImg: "https://upload.wikimedia.org/wikipedia/commons/5/5a/Gautam_Adani.jpg"
    },
    {
        id: "nandan_nilekani",
        name: "Nandan Nilekani",
        title: "Co-founder & Chairman, Infosys / EkStep Foundation",
        category: "Tech & AI Leaders",
        worthUSD: 4.7,
        worthINR: "39,000 Crore",
        spiritualScore: 6,
        techScore: 10,
        foundation: "EkStep Foundation / Co-founder AI4Bharat",
        contributions: "Through EkStep Foundation, co-founded the **AI4Bharat research lab at IIT Madras** to develop open-source translation models for Indian languages. A key architect of India's **Digital Public Infrastructure (DPI)** including Aadhaar.",
        spiritualVibe: "Rationalist but deeply values cultural data inclusion. Focuses on data sovereignty, scale, and building open-source systems.",
        spiritualPath: "Philosophical follower of **Swami Vivekananda's Karma Yoga**. Focuses on selfless service and data democratization without specific guru attachments.",
        strategy: [
            "**Digital Public Infrastructure (DPI)**: Present as open-source DPI for classical Indian languages.",
            "**Benchmark mathematical grammar**: Highlight Paninian grammar structure for language models.",
            "**AI4Bharat collaboration**: Connect with the AI4Bharat translation ecosystem at IIT Madras."
        ],
        pagesTarget: "₹5 Crore",
        avatarImg: "https://upload.wikimedia.org/wikipedia/commons/b/bd/Nandan_Nilekani.jpg"
    },
    {
        id: "k_dinesh",
        name: "K. Dinesh",
        title: "Co-founder, Infosys",
        category: "Low Probability",
        worthUSD: 2.5,
        worthINR: "20,000+ Crore",
        spiritualScore: 9,
        techScore: 8,
        foundation: "Ashraya Hastha Trust",
        contributions: "Through the **Ashraya Hastha Trust**, provides low-profile funding for rural healthcare, sustainable farming, and education. A quiet patron of **classical Indian music** and efforts to digitize rare palm-leaf manuscripts from regional libraries.",
        spiritualVibe: "Deeply humble, values-driven, quiet patron of spiritual organizations and classical music.",
        spiritualPath: "Follower of the spiritual teachings of **Sri Sathya Sai Baba** and the social-welfare ideals of the **Ramakrishna Mission**.",
        strategy: [
            "**Quiet heritage preservation**: Frame as a quiet research-driven project with zero commercial motive.",
            "**Save rare manuscripts**: Focus on decaying palm-leaf collections from regional libraries.",
            "**Sponsor regional scholars**: Establish scholar grants through the Ashraya Hastha Trust."
        ],
        pagesTarget: "₹2 Crore",
        avatarImg: "https://upload.wikimedia.org/wikipedia/commons/3/3f/K._Dinesh.jpg"
    },
    {
        id: "sanjeev_bikhchandani",
        name: "Sanjeev Bikhchandani",
        title: "Founder, Info Edge (Naukri.com)",
        category: "Tech & AI Leaders",
        worthUSD: 3.2,
        worthINR: "26,000+ Crore",
        spiritualScore: 6,
        techScore: 9,
        foundation: "Co-founder, Ashoka University",
        contributions: "A primary founding donor of **Ashoka University**, contributing heavily to the liberal arts, translation studies, and Indological research. Actively supports initiatives that build digital tools to make **Indian history and primary source texts** accessible.",
        spiritualVibe: "Intellectual patriot. Believes in high-quality research, facts, and making Indian history accessible through modern methods.",
        spiritualPath: "Aligned with the ethical and secular moral values of the **Bhagavad Gita**, emphasizing selfless work (Nishkama Karma) as a duty to society.",
        strategy: [
            "**Academic research value**: Provide high-fidelity primary source texts to universities globally.",
            "**Cross-reference ancient ideas**: Enable scholars to search linked philosophical concepts via AI.",
            "**Ashoka University fellowship**: Propose a digital Indology fellowship program at Ashoka."
        ],
        pagesTarget: "₹3 Crore",
        avatarImg: "https://upload.wikimedia.org/wikipedia/commons/9/90/Sanjeev_Bikhchandani.jpg"
    },
    {
        id: "murugappa_family",
        name: "Murugappa Family",
        title: "Promoters, Murugappa Group",
        category: "Traditional & Culturally Deep",
        worthUSD: 8.5,
        worthINR: "70,000+ Crore (Family)",
        spiritualScore: 10,
        techScore: 6,
        foundation: "AMM Foundation",
        contributions: "Through the AMM Foundation, manages hospitals, polytechnics, and schools in Tamil Nadu. The family historically supports **Agamic research, traditional temple architecture**, and runs Vedic pathashalas to preserve South Indian oral traditions.",
        spiritualVibe: "Deeply orthodox, traditional Chettiar business values. Respects Vedic chanting, temple administration, and Agamic traditions.",
        spiritualPath: "Devout followers of **Shaiva Siddhanta** and the **Kanchi Kamakoti Peetham**, supporting traditional Tamil temple rituals and South Indian oral traditions.",
        strategy: [
            "**Preserve Agamic traditions**: Focus on Agamic and temple history manuscripts from South India.",
            "**Backup oral heritage**: Combine digital texts with audio recordings of traditional chanting.",
            "**Pass down Shastras**: Ensure the next generation has digital access to family collections."
        ],
        pagesTarget: "₹4 Crore",
        avatarImg: "https://upload.wikimedia.org/wikipedia/commons/5/53/Chettinad_Mansion.jpg"
    },
    {
        id: "motilal_oswal",
        name: "M. Oswal & R. Agrawal",
        title: "Founders, Motilal Oswal Financial Services",
        category: "Traditional & Culturally Deep",
        worthUSD: 2.2,
        worthINR: "18,000 Crore (Combined)",
        spiritualScore: 10,
        techScore: 7,
        foundation: "Motilal Oswal Foundation",
        contributions: "Through the Motilal Oswal Foundation, supports education, Ekal Vidyalayas, and healthcare. Actively funds **Sanatana Dharma cultural trusts**, Vedic schools in Varanasi, and research on **traditional Indian business ethics**.",
        spiritualVibe: "Highly religious and cultural nationalists. They believe in the core teachings of Sanatana Dharma and regularly support traditional scholars.",
        spiritualPath: "Followers of **Gurudev Sri Sri Ravi Shankar (Art of Living)**. Strongly support Vedic pathashalas and cultural heritage in Varanasi.",
        strategy: [
            "**Digitize Vedic mathematics**: Focus on ancient Indian math (Ganita) and commercial ethics (Arthashastra).",
            "**Defend cultural traditions**: Present as active defense of Sanatana heritage from academic neglect.",
            "**Dharma-AI Fellowships**: Fund scan centers in holy cities like Varanasi or Ujjain."
        ],
        pagesTarget: "₹3 Crore",
        avatarImg: "https://upload.wikimedia.org/wikipedia/commons/6/6b/Motilal_Oswal.jpg"
    },
    {
        id: "r_vijay_anandh",
        name: "R. Vijay Anandh",
        title: "MD & CEO, City Union Bank",
        category: "Traditional & Culturally Deep",
        worthUSD: 0.05,
        worthINR: "5+ Crore (CSR)",
        spiritualScore: 9,
        techScore: 8,
        foundation: "City Union Bank CSR Foundation",
        contributions: "Through City Union Bank's CSR programs, supports the restoration of ancient Chola-era temples, temple tanks, and rural heritage structures. Actively funds traditional Veda pathashalas, Sanskrit studies in Tanjore and Kumbakonam, and environmental conservation projects.",
        spiritualVibe: "Traditionalist, supports Vedic oral traditions and local temple heritage restoration.",
        spiritualPath: "Follower of the **Kanchi Kamakoti Peetham** and major spiritual lineages of the Kumbakonam-Tanjore temple belt.",
        strategy: [
            "**Pitch temple heritage preservation**: Offer to scan and digitize manuscripts from historical temple libraries in Kumbakonam.",
            "**Align with CSR mandates**: Frame the request within their official national heritage preservation funding guidelines.",
            "**Support traditional scholars**: Establish career opportunities for local Veda pathashala students in digital Sanskrit annotation."
        ],
        pagesTarget: "₹1.5 Crore",
        avatarImg: "images/r_vijay_anandh.jpg"
    },

    {
        id: "subhash_chandra",
        name: "Subhash Chandra",
        title: "Chairman Emeritus, Essel Group / Zee",
        category: "Mega Philanthropists & Heritage Patrons",
        worthUSD: 1.0,
        worthINR: "8,000+ Crore",
        spiritualScore: 9,
        techScore: 7,
        foundation: "Ekal Vidyalaya (Supporter) / DSC Foundation",
        contributions: "A major supporter of the **Ekal Vidyalaya movement**, which runs one-teacher schools in over 100,000 rural and tribal villages. Historically promoted Vedic science, yoga, and **Sanskrit education** through television and media networks.",
        spiritualVibe: "Strong believer in Vedic sciences, yoga, and meditation. Promoted spiritual programming on television (Zee Jagran).",
        spiritualPath: "Dedicated disciple of **Acharya Mahashraman (Jain Terapanth)** and long-time practitioner of **Vipassana Meditation** (under **S.N. Goenka**).",
        strategy: [
            "**Popularize Sanskrit media**: Make the translated corpus searchable for television, films, and podcasts.",
            "**Teach values to children**: Use the database to create character-building stories for rural schools.",
            "**Media broadcast partnership**: Leverage media networks to promote the project's achievements globally."
        ],
        pagesTarget: "₹2 Crore",
        avatarImg: "https://upload.wikimedia.org/wikipedia/commons/8/87/Subhash_Chandra.jpg"
    },
    {
        id: "ravi_pillai",
        name: "Ravi Pillai",
        title: "Chairman, RP Group",
        category: "Traditional & Culturally Deep",
        worthUSD: 2.5,
        worthINR: "20,000+ Crore",
        spiritualScore: 10,
        techScore: 5,
        foundation: "RP Foundation",
        contributions: "Through the RP Foundation, provides healthcare charity, community marriages, and education. Made legendary **gold and luxury offerings** to the **Guruvayur Sri Krishna Temple** and funds Kerala-based temple heritage preservation trusts.",
        spiritualVibe: "Deeply devout, famous for massive donations to temples and traditional welfare services. Highly religious.",
        spiritualPath: "Devout worshipper of **Lord Guruvayurappan (Sri Krishna of Guruvayur)**. Aligns his spiritual path with traditional temple devotional rituals of Kerala.",
        strategy: [
            "**Earn spiritual merit**: Frame as sacred Deva Seva to preserve the words of sages.",
            "**Kerala manuscript focus**: Target Kerala's Sanskrit astronomical works and temple texts.",
            "**Direct scan centers**: Request funding to place scanning equipment directly at major temples."
        ],
        pagesTarget: "₹3 Crore",
        avatarImg: "https://upload.wikimedia.org/wikipedia/commons/f/fe/B._Ravi_Pillai.jpg"
    },
    {
        id: "rajinikanth",
        name: "Rajinikanth",
        title: "Superstar & Cultural Icon",
        category: "Traditional & Culturally Deep",
        worthUSD: 0.05,
        worthINR: "430 Crore",
        spiritualScore: 10,
        techScore: 6,
        foundation: "Rajinikanth Foundation",
        contributions: "Promotes traditional Indian values and funds Vedic education and temple renovations. Actively sponsors spiritual pilgrimages and classical arts education.",
        spiritualVibe: "Highly spiritual. Regularly visits the Himalayas, meditates in caves, and openly speaks on Sanatana Dharma.",
        spiritualPath: "Devout follower of **Mahavatar Babaji (Kriya Yoga)**. Regularly visits the **Dunagiri caves** in Uttarakhand for spiritual retreats.",
        strategy: [
            "**Appeal to Himalayan heritage**: Frame the digitization as protecting the sacred transcripts of the sages (Rishis).",
            "**Vedic voice synthesis**: Propose using AI to reconstruct traditional recitation tones of South Indian Vedas.",
            "**Babaji lineage texts**: Focus on digitizing yoga and meditation manuscripts from the Himalayan traditions."
        ],
        pagesTarget: "₹2 Crore",
        avatarImg: "https://upload.wikimedia.org/wikipedia/commons/c/c1/Rajinikanth_at_the_Robo_2.0_press_meet.jpg"
    },
    {
        id: "amitabh_bachchan",
        name: "Amitabh Bachchan",
        title: "Legendary Actor & Philanthropist",
        category: "Mega Philanthropists & Heritage Patrons",
        worthUSD: 0.4,
        worthINR: "3,300 Crore",
        spiritualScore: 8,
        techScore: 7,
        foundation: "Harivansh Rai Bachchan Memorial Trust",
        contributions: "Deeply values Indian literature and traditional poetry. Contributed to the **Ram Mandir construction** and supports Sanskrit literature scholarships.",
        spiritualVibe: "Devout, recites scriptures daily, maintains deep family traditions of Hindu spiritual practice.",
        spiritualPath: "Adheres to traditional **Vaishnavism** and reads the **Ramacharitamanas** daily. Follows the spiritual teachings of traditional family gurus.",
        strategy: [
            "**Digitize poetic classical literature**: Appeal to his love for classical Sanskrit poetry (Kavya) and epics.",
            "**Vocal Sanskrit library**: Propose a project where he narrates translated Sanskrit subhashitas using AI text-to-speech.",
            "**Preserve Avadhi and Sanskrit texts**: Highlight the preservation of Ramayana manuscripts and their commentaries."
        ],
        pagesTarget: "₹2 Crore",
        avatarImg: "https://upload.wikimedia.org/wikipedia/commons/c/c6/Amitabh_Bachchan_at_the_premiere_of_the_film_film_Delhi-6.jpg"
    },
    {
        id: "azim_premji",
        name: "Azim Premji",
        title: "Founder & Former Chairman, Wipro Ltd.",
        category: "Tech & AI Leaders",
        worthUSD: 9.0,
        worthINR: "75,000+ Crore",
        spiritualScore: 6,
        techScore: 10,
        foundation: "Azim Premji Foundation",
        contributions: "Pledged over ₹1.45 Lakh Crore to philanthropy — one of India's largest ever. The **Azim Premji Foundation** drives systemic education reforms across 6 Indian states, supporting public schools, teacher training, and grassroots knowledge access. Champions open research-grade public infrastructure.",
        spiritualVibe: "Education-led humanitarian. Believes in inclusive public institutions as the highest form of social service, resonating with the Nishkama Karma philosophy of the Gita.",
        spiritualPath: "Though not temple-centric, he aligns with universal humanistic values — similar to the **Swami Vivekananda** vision of serving humanity as God. His legacy closely parallels the karma-yoga of tireless selfless service.",
        strategy: [
            "**Public Knowledge Infrastructure:** Frame the Sanskrit corpus as an open, research-grade national asset — like roads, but for the mind.",
            "**AI for India's Languages:** Show how Sanskrit datasets form the root of all 22 Scheduled Languages in India's NLP pipeline.",
            "**Education Systems Impact:** Propose embedding the digitized Sanskrit library into teacher training programs in rural Indian schools."
        ],
        pagesTarget: "₹8 Crore",
        avatarImg: "https://upload.wikimedia.org/wikipedia/commons/3/3c/Azim_Premji_cropped.jpg"
    },
    {
        id: "chandrika_tandon",
        name: "Chandrika Tandon",
        title: "Grammy-Nominated Artist & AI Education Philanthropist",
        category: "Mega Philanthropists & Heritage Patrons",
        worthUSD: 2.0,
        worthINR: "16,500+ Crore (Family)",
        spiritualScore: 10,
        techScore: 9,
        foundation: "Tandon Family Foundation / IIMA AI School",
        contributions: "Pledged **₹100 Crore** to establish the **Krishnamurthy Tandon School of Artificial Intelligence at IIM Ahmedabad**. As founder of **Soul Chants Music**, preserves classical Sanskrit chant, mantra, and devotional music. Her Grammy-nominated album 'Shivoham' showcases Vedic chanting as a global art form.",
        spiritualVibe: "Deep devotee of Sanskrit chanting, mantra science, and classical Indian spiritual tradition.",
        spiritualPath: "Practitioner and ambassador of the **Vedic Mantra and Chanting tradition**. Connected to the **Shankaracharya lineage** through her chanting work. Strong cultural alignment with **Advaita Vedanta** as experienced through music.",
        strategy: [
            "**Sanskrit Chant + AI Fusion:** Pitch the acoustic and phonetic manuscript corpus as the foundation for AI-powered Sanskrit prosody and mantra pronunciation systems.",
            "**IIMA AI School Synergy:** Propose that the Sanskrit manuscript dataset becomes the flagship capstone research dataset for her AI school at IIMA.",
            "**Living Library Vision:** Frame as a 'living library' where ancient manuscripts become accessible through multimodal AI, audio recitation, and educational products."
        ],
        pagesTarget: "₹5 Crore",
        avatarImg: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Chandrika_Tandon.jpg"
    },
    {
        id: "shashi_kiran_shetty",
        name: "Shashi Kiran Shetty",
        title: "Chairman, Allcargo Group",
        category: "Traditional & Culturally Deep",
        worthUSD: 1.8,
        worthINR: "15,000+ Crore",
        spiritualScore: 9,
        techScore: 6,
        foundation: "Allcargo CSR / ISKCON Navi Mumbai Temple",
        contributions: "Spearheaded the steering committee for the **Sri Sri Radha Madanmohanji Temple in Navi Mumbai** (ISKCON) — one of the largest Vaishnava temple projects in Maharashtra. Drives corporate governance as a board member of leading institutions like **IIM Mumbai**.",
        spiritualVibe: "Devout Vaishnava. Leads large-scale temple construction as a service to Lord Krishna and the broader community.",
        spiritualPath: "Follower of **ISKCON (International Society for Krishna Consciousness)** and the Gaudiya Vaishnava tradition of **A.C. Bhaktivedanta Swami Prabhupada**.",
        strategy: [
            "**Heritage Logistics Analogy:** Allcargo runs global supply chains — position manuscript digitization as a 'supply chain from fragile palm leaves to global research access'.",
            "**Vaishnava Manuscript Priority:** Focus on Gaudiya Vaishnava literature, Bhagavatam commentaries, and ISKCON-relevant ancient Sanskrit works.",
            "**ISKCON Global Reach:** Propose distributing the digitized corpus to ISKCON temples globally as a cultural-educational resource."
        ],
        pagesTarget: "₹3 Crore",
        avatarImg: "https://upload.wikimedia.org/wikipedia/commons/5/5f/Shashi_Kiran_Shetty.jpg"
    },
    {
        id: "rohini_nilekani",
        name: "Rohini Nilekani",
        title: "Philanthropist & Founder, Arghyam",
        category: "Mega Philanthropists & Heritage Patrons",
        worthUSD: 3.2,
        worthINR: "26,000+ Crore (Family)",
        spiritualScore: 7,
        techScore: 8,
        foundation: "Rohini Nilekani Philanthropies / Arghyam",
        contributions: "Runs **Rohini Nilekani Philanthropies**, funding large-scale civil society projects in water, education, legal rights, and **digital public infrastructure**. Co-donor of major tech and humanities grants. Wrote 'Samaaj, Sarkaar, Bazaar' advocating for a strong civic society as the bedrock of India's progress.",
        spiritualVibe: "Civilizational thinker. Believes in preserving the traditions that built India's rich intellectual and social fabric.",
        spiritualPath: "While not explicitly temple-centric, she is deeply aligned with India's collective cultural memory. Her support for open knowledge systems reflects the Vedic ethos of **Sarve Janah Sukhino Bhavantu** (may all beings be happy).",
        strategy: [
            "**Samaj Pillar:** Position the Sanskrit manuscript database as serving the civil society pillar — strengthening communities through accessible knowledge.",
            "**Digital Public Infrastructure:** Nandan's DPI vision + Rohini's civil society focus = perfect pitch for an open-source Sanskrit knowledge commons.",
            "**Consortium Ask:** Approach jointly with Nandan Nilekani to request a combined ₹10 Crore for both compute (Nandan) and access infrastructure (Rohini)."
        ],
        pagesTarget: "₹5 Crore",
        avatarImg: "https://upload.wikimedia.org/wikipedia/commons/b/b6/Rohini_Nilekani.jpg"
    },
    {
        id: "asha_jadeja_motwani",
        name: "Asha Jadeja Motwani",
        title: "Venture Capitalist & Founder, Motwani Jadeja Foundation",
        category: "Tech & AI Leaders",
        worthUSD: 0.5,
        worthINR: "4,000+ Crore",
        spiritualScore: 7,
        techScore: 10,
        foundation: "Motwani Jadeja Foundation",
        contributions: "Prominent Silicon Valley–India bridge investor. Through the **Motwani Jadeja Foundation**, supports Indian diaspora entrepreneurs, education, and cultural initiatives. Actively funds India-origin deep-tech projects. Passionate advocate for India's civilizational heritage on global platforms.",
        spiritualVibe: "Civilizational pride-driven. Bridges Western AI innovation with India's deep cultural identity.",
        spiritualPath: "Aligned with the vision of **Swami Vivekananda** — bringing India's ancient intellectual wealth to the global stage through modern methods.",
        strategy: [
            "**India Deep-Tech Civilizational Project:** Position as an India-origin AI project with global impact that the diaspora can be proud of.",
            "**Diaspora Funding Network:** Ask her to co-fund and introduce the project to other Silicon Valley–India investors.",
            "**Sanskrit NLP as Frontier Research:** Frame as cutting-edge computational linguistics research — a niche AI domain where India can lead globally."
        ],
        pagesTarget: "₹2 Crore",
        avatarImg: "https://upload.wikimedia.org/wikipedia/commons/4/4a/Asha_Jadeja_Motwani.jpg"
    },
    {
        id: "jupally_rameshwar_rao",
        name: "Jupally Rameshwar Rao",
        title: "Founder-Chairman, My Home Group",
        category: "Traditional & Culturally Deep",
        worthUSD: 2.8,
        worthINR: "23,000+ Crore",
        spiritualScore: 10,
        techScore: 5,
        foundation: "My Home Constructions / Statue of Equality Trust",
        contributions: "Made landmark philanthropic contributions toward the **216-foot Statue of Equality** in Hyderabad — the world's second-tallest seated statue — dedicated to the Vaishnava philosopher-saint **Sri Ramanujacharya**. His My Home Group spans real estate, cement (Maha Cement), power, education, and media (TV9, 10TV), making him one of Telangana's most influential billionaires.",
        spiritualVibe: "Deeply devout Vaishnava. Champions Ramanuja's philosophy of inclusion and spiritual equality. Built the most expensive cultural monument in recent Indian history as an act of devotion.",
        spiritualPath: "Devoted follower of **Sri Vaishnavism** and the **Ramanuja Sampradaya (Vishishtadvaita)**. His spiritual identity is inseparably tied to the legacy of Ramanujacharya and the **Tirumala Tirupati Devasthanams** tradition.",
        strategy: [
            "**Ramanuja Literature Archive:** Focus on digitizing Vishishtadvaita texts, Ramanujacharya's Sri Bhashya, Gita Bhashya, and Prabandham commentaries.",
            "**Statue of Equality Extension:** Pitch a digital companion to the physical monument — a virtual library of Ramanuja's philosophical corpus accessible worldwide.",
            "**Telangana Heritage Hub:** Propose establishing a scanning center in Hyderabad, creating employment and preserving local temple manuscript collections."
        ],
        pagesTarget: "₹10 Crore",
        avatarImg: "images/Jupally-Rameshwar-Rao.jpg"
    },
    {
        id: "ts_kalyanaraman",
        name: "T.S. Kalyanaraman",
        title: "Founder, Kalyan Jewellers",
        category: "Traditional & Culturally Deep",
        worthUSD: 3.5,
        worthINR: "29,000 Crore",
        spiritualScore: 10,
        techScore: 4,
        foundation: "Kalyan Jewellers Trust / Guruvayur Devaswom Contributions",
        contributions: "Known for his extreme piety and regular high-value philanthropic contributions to legendary South Indian temples including the Guruvayur Temple, Sabarimala, and various traditional religious institutions in Kerala. His daily life and business practices are deeply rooted in temple-centric worship and traditional dharmic values, making him a major patron of heritage preservation in Kerala.",
        spiritualVibe: "Extremely pious, temple-centric devotee. Daily routines are built around spiritual worship, and he places high importance on protecting temple culture and traditional rituals.",
        spiritualPath: "Deeply devoted follower of **Lord Krishna (Guruvayurappan)** and **Lord Ayyappa**. Adheres strictly to traditional Vedic values and ritualistic purity.",
        strategy: [
            "**Kerala Temple Archives:** Frame the pitch around preserving ancient temple archives, palm-leaf granthas, and Vedic ritual manuals from Kerala (such as Tantra and Jyotisha texts).",
            "**Guruvayurappan Digital Library:** Propose sponsoring the digitization of historic documents related to the Guruvayur temple and traditional Kerala art forms.",
            "**Dharmic Heritage Preservation:** Appeal to his commitment to preserving traditional culture by showing how digitizing decaying palm-leaves ensures future generations retain access to authentic Vedic knowledge."
        ],
        pagesTarget: "₹10 Crore",
        avatarImg: "images/traditional_leader.png"
    },
    {
        id: "anil_agarwal",
        name: "Anil Agarwal",
        title: "Chairman, Vedanta Resources",
        category: "Traditional & Culturally Deep",
        worthUSD: 2.0,
        worthINR: "16,000 Crore",
        spiritualScore: 9,
        techScore: 6,
        foundation: "Vedanta Foundation / Gurukul & Temple Trusts",
        contributions: "Chairman of Vedanta Resources. Named his global mining conglomerate after the ancient philosophical system. A massive supporter of traditional Indian education, heavily funding gurukuls, Sanskrit studies, and the restoration of ancient temples across Rajasthan and Odisha.",
        spiritualVibe: "Intellectually and culturally traditional. Speaks passionately about ancient Indian heritage, gurukuls, and aligns his company identity with Vedic philosophy.",
        spiritualPath: "Deeply rooted in **Vedanta Philosophy** and traditional North Indian Hindu practices. Heavily supports heritage temple restorations.",
        strategy: [
            "**The Intellectual Mine:** Present the manuscript database as a scientific extraction project—mining decaying palm leaves for ancient knowledge gold.",
            "**Gurukul Integration:** Pitch how this AI tool will empower modern gurukuls in Rajasthan and Odisha to query and transcribe their own local manuscript archives.",
            "**Vedanta Corpus Dedication:** Offer to name the primary philosophical translation series the 'Vedanta Philosophy AI Archive'."
        ],
        pagesTarget: "₹5 Crore",
        avatarImg: "images/traditional_leader.png"
    },
    {
        id: "savji_dholakia",
        name: "Savji Dholakia",
        title: "Founder & Chairman, Hari Krishna Exports",
        category: "Traditional & Culturally Deep",
        worthUSD: 1.5,
        worthINR: "12,000 Crore",
        spiritualScore: 10,
        techScore: 5,
        foundation: "Dholakia Foundation / BAPS Swaminarayan Sanstha",
        contributions: "Billionaire diamond tycoon from Saurashtra. Known for his spiritual focus on philanthropy and seva, including massive water conservation projects. Heavily involved with the Swaminarayan (BAPS) sect, supporting advanced traditional gurukuls, Sanskrit studies, and temple developments globally.",
        spiritualVibe: "Seva-driven and deeply devotional. Runs his business like a spiritual community, emphasizing karma-yoga and traditional moral values.",
        spiritualPath: "Devout follower of the **Swaminarayan Sampradaya (BAPS)**. Lives and operates on principles of selfless service (seva) and community welfare.",
        strategy: [
            "**Polishing the Diamond:** Pitch how raw manuscripts are like unpolished stones, and our AI acts as the master diamond cutter revealing their inner brilliance.",
            "**BAPS Gurukul Synergy:** Connect with BAPS academic institutions and propose digitizing their collections of Sanskrit and Prakrit manuscripts.",
            "**Saurashtra Heritage Focus:** Offer to establish regional digitization hubs in Gujarat to preserve local traditional libraries."
        ],
        pagesTarget: "₹3 Crore",
        avatarImg: "images/traditional_leader.png"
    },
    {
        id: "radha_kishan_damani",
        name: "Radha Kishan Damani",
        title: "Founder, Avenue Supermarts (DMart)",
        category: "Traditional & Culturally Deep",
        worthUSD: 20.0,
        worthINR: "1.6 Lakh Crore",
        spiritualScore: 9,
        techScore: 6,
        foundation: "Radhakishan Damani Charitable Trust",
        contributions: "Self-made retail billionaire. Quiet, intensely private Marwari philanthropist who regularly supports traditional Vedic institutions, goshalas, and temple trusts. His philanthropic activities are massive but kept completely anonymous, avoiding public relations and media attention.",
        spiritualVibe: "Extremely reclusive, traditional, and humble devotee. Prioritizes pure action and silent seva without any commercial or PR motives.",
        spiritualPath: "Devout devotee of **Lord Shrinathji** and regular pilgrim to **Tirumala Tirupati**. Guided by traditional Marwari customs and temple-centric charity.",
        strategy: [
            "**The Silent Legacy:** Pitch this as a quiet, generational duty to protect the Shastras with zero public relations noise or media spotlight.",
            "**Pure Value:** Show how our open, public-good database matches his philosophy of efficiency and direct utility—free of unnecessary overhead.",
            "**Anonymous Trust Funding:** Structure the support through private trusts with absolute respect for his preference for anonymity."
        ],
        pagesTarget: "₹10 Crore",
        avatarImg: "images/traditional_leader.png"
    },
    {
        id: "pnc_menon",
        name: "P.N.C. Menon",
        title: "Founder & Chairman, Sobha Group",
        category: "Traditional & Culturally Deep",
        worthUSD: 2.5,
        worthINR: "20,000 Crore",
        spiritualScore: 10,
        techScore: 5,
        foundation: "Sri Kurumba Trust",
        contributions: "Real estate billionaire who transformed his ancestral village in Kerala. Built the magnificent Sri Kurumba Bhagavati Temple at immense personal cost, adhering strictly to ancient Vastu Shastra and Agamic principles. Known for running massive welfare projects in education and healthcare.",
        spiritualVibe: "Highly dedicated to aesthetics, architectural perfection, and meticulous temple traditions.",
        spiritualPath: "Devout follower of traditional **Kerala Temple worship** and the **Sri Vidya** tradition. Deeply respects the mathematical and Agamic basis of temple design.",
        strategy: [
            "**The Indestructible Temple:** Contrast physical real estate with a digital temple of knowledge. Stone temples decay over eras, but an AI manuscript repository is permanent.",
            "**Kerala Tantra Digitization:** Focus on digitizing rare Vastu Shastra, Agama, and temple building manuals unique to South India.",
            "**Thrissur Scanning Hub:** Suggest establishing a scanning and preservation hub in Thrissur to digitize traditional temple libraries."
        ],
        pagesTarget: "₹5 Crore",
        avatarImg: "images/traditional_leader.png"
    },
    {
        id: "abhay_firodia",
        name: "Abhay Firodia",
        title: "Chairman, Force Motors",
        category: "Traditional & Culturally Deep",
        worthUSD: 3.0,
        worthINR: "25,000 Crore",
        spiritualScore: 10,
        techScore: 7,
        foundation: "Firodia Trust / Jain Teerth Darshan Museum",
        contributions: "Automotive billionaire and profound scholar of Indian culture. Conceived, designed, and funded the monumental 'Jain Teerth Darshan' museum in Pune. Deeply committed to preserving ancient Prakrit, Sanskrit, and Apabhramsha manuscripts, funding research in Indian epistemology.",
        spiritualVibe: "Highly intellectual, scholarly, and philosophically rigorous. Focuses on the logical, scientific, and ethical foundations of Indian philosophies.",
        spiritualPath: "Devout follower of the **Jain Tradition**. Actively promotes Jain philosophy (Anekantavada), non-violence, and manuscript preservation.",
        strategy: [
            "**The Epistemological Museum:** Pitch the database as an interactive digital museum of Indian thought, translating physical archives into an accessible research portal.",
            "**Prakrit & Jain Manuscripts:** Highlight the inclusion of rare Jain Agamas, Prakrit scriptures, and Apabhramsha texts in our AI transcription training dataset.",
            "**Academic Rigor:** Emphasize the philological precision of our transcription models, showing benchmarks verified by academic pandits."
        ],
        pagesTarget: "₹5 Crore",
        avatarImg: "images/traditional_leader.png"
    },
    {
        id: "karsanbhai_patel",
        name: "Karsanbhai Patel",
        title: "Founder, Nirma Group",
        category: "Traditional & Culturally Deep",
        worthUSD: 3.5,
        worthINR: "29,000 Crore",
        spiritualScore: 9,
        techScore: 6,
        foundation: "Nirma Education & Research Foundation",
        contributions: "Gujarati industrialist who built Nirma Group and Nirma University. Focuses his philanthropy heavily on education and traditional academic research, quietly supporting Shaivite temple trusts and cultural organizations throughout Gujarat.",
        spiritualVibe: "Traditional Gujarati business leader. Believes in national development through indigenous enterprise, education, and cultural pride.",
        spiritualPath: "Devout follower of **Shaivism** and traditional Gujarati Hindu customs. Quiet supporter of religious trusts.",
        strategy: [
            "**The Ultimate Endowment:** Frame the Sanskrit AI project as the ultimate digital endowment, bridging traditional gurukul learning with modern academic research.",
            "**Nirma University Integration:** Propose a research collaboration where Nirma University's computer science department helps validate the Indic NLP models.",
            "**Gujarat Cultural Archives:** Propose digitizing rare Shaiva and cultural manuscripts from ancient libraries in Somnath, Dwarka, and Patan."
        ],
        pagesTarget: "₹5 Crore",
        avatarImg: "images/traditional_leader.png"
    },
    {
        id: "hinduja_family",
        name: "The Hinduja Family",
        title: "Promoters, Hinduja Group",
        category: "Traditional & Culturally Deep",
        worthUSD: 20.0,
        worthINR: "1.6 Lakh Crore",
        spiritualScore: 10,
        techScore: 6,
        foundation: "Hinduja Foundation",
        contributions: "Promoters of the multi-billion-dollar global conglomerate Hinduja Group. Despite their global reach, they are strictly vegetarian and highly religious. The Hinduja Foundation is a massive global donor to Vedic education, healthcare, and the international promotion of Indian culture, including massive support to ISKCON.",
        spiritualVibe: "Globally connected yet intensely traditional. Promotes Sanatana Dharma values and Vedic culture as a universal philosophy.",
        spiritualPath: "Devout followers of the **Vaishnava Tradition** and patrons of the **ISKCON (Hare Krishna)** movement. Grounded in traditional Sindhi-Hindu values.",
        strategy: [
            "**Globalizing the Veda:** Pitch this project as taking India's foundational wisdom global, enabling scholars in London, Geneva, or New York to access manuscripts instantly.",
            "**ISKCON Manuscript Connection:** Highlight how digitizing ancient Vaishnava manuscripts will preserve rare commentaries on the Bhagavad Gita and Bhagavata Purana.",
            "**Hinduja Foundation Partnership:** Propose a flagship sponsorship to establish the 'Hinduja Global Sanskrit AI Archive' as a premier open-access knowledge commons."
        ],
        pagesTarget: "₹10 Crore",
        avatarImg: "images/traditional_leader.png"
    },
    {
        id: "pr_venketrama_raja",
        name: "P. R. Venketrama Raja",
        title: "Chairman, Ramco Group",
        category: "Traditional & Culturally Deep",
        worthUSD: 1.2,
        worthINR: "10,000 Crore",
        spiritualScore: 9,
        techScore: 9,
        foundation: "Ramco Group / Sringeri & Ramana Ashram Contributions",
        contributions: "Chairman of Ramco Group. Despite his global wealth, resides in the small town of Rajapalayam, Tamil Nadu. A massive, quiet patron of the Sringeri Sharada Peetham, the Sri Ramana Ashram, and traditional South Indian temple restorations. Also runs Ramco Systems, a global enterprise software company.",
        spiritualVibe: "Intensely devout, humble, and quiet. Lives a simple life in a Tier-3 town, keeping his spiritual values at the core of his business.",
        spiritualPath: "Ardent follower of the **Advaita Vedanta** tradition under the guidance of the **Sringeri Sharada Peetham** and deeply aligned with the teachings of **Ramana Maharshi**.",
        strategy: [
            "**Enterprise Software for Dharma:** Pitch the Sanskrit manuscript AI database as the ultimate 'enterprise software' for managing and parsing the Shastras, drawing direct analogies to Ramco Systems.",
            "**Advaita Vedanta Corpus:** Focus on digitizing rare Advaita Vedanta commentaries and manuscript archives from the Sringeri Peetham collections.",
            "**Rajapalayam Center:** Suggest setting up a local scanning hub in Rajapalayam to create technology jobs in a Tier-3 town while digitizing regional temple archives."
        ],
        pagesTarget: "₹5 Crore",
        avatarImg: "images/traditional_leader.png"
    },
    {
        id: "sanjay_lalbhai",
        name: "Sanjay Lalbhai",
        title: "Chairman & MD, Arvind Limited",
        category: "Traditional & Culturally Deep",
        worthUSD: 1.5,
        worthINR: "12,000 Crore",
        spiritualScore: 10,
        techScore: 10,
        foundation: "Lalbhai Dalpatbhai Institute of Indology",
        contributions: "Chairman and Managing Director of Arvind Limited. Established and heavily funds the Lalbhai Dalpatbhai Institute of Indology in Ahmedabad, which houses over 75,000 ancient Sanskrit, Prakrit, and Jain manuscripts. His textile empire uses cutting-edge material science.",
        spiritualVibe: "Scholarly, systematic, and traditional preservationist. Takes deep pride in archiving, cataloging, and safeguarding ancient scripts.",
        spiritualPath: "Devout follower of the **Jain Tradition** and supporter of Indological scholarship, focusing on logical and philosophical systems of ancient India.",
        strategy: [
            "**L.D. Institute Digitization:** Pitch the project as an AI engineering layer directly built on top of the physical manuscripts preserved at the L.D. Institute, making them globally accessible.",
            "**Prakrit & Sanskrit NLP:** Focus on the computational challenges of transcribing and parsing ancient Prakrit and Jain texts alongside Sanskrit.",
            "**Indology Center Integration:** Suggest a partnership with the L.D. Institute of Indology to co-host and validate the OCR models."
        ],
        pagesTarget: "₹5 Crore",
        avatarImg: "images/traditional_leader.png"
    },
    {
        id: "gala_family",
        name: "The Gala Family (Dinesh & Shailendra Gala)",
        title: "Promoters, Navneet Education Limited",
        category: "Traditional & Culturally Deep",
        worthUSD: 1.0,
        worthINR: "8,000 Crore",
        spiritualScore: 9,
        techScore: 9,
        foundation: "Navneet Foundation",
        contributions: "Promoters of Navneet Education Limited, India's leading educational publisher. Deeply traditional family that quietly funds massive religious trusts, traditional Vedic/Jain pathashalas, and cultural preservation centers. Actively transitioning Navneet into digital learning.",
        spiritualVibe: "Education-centric and highly traditional. Believes in teaching values and character alongside academic knowledge.",
        spiritualPath: "Devout followers of the **Jain Tradition** and traditional Gujarati Vedic values. Strong believers in the concept of **Vidya Seva**.",
        strategy: [
            "**Teaching the World:** Pitch how Navneet taught modern India to read, and this project is the digital evolution to teach the world to read ancient India.",
            "**Digital Ed-Tech Synergy:** Connect the Sanskrit database to Navneet's digital ed-tech platforms, creating accessible Sanskrit learning modules for children.",
            "**Pathashala Support:** Offer to create simple, free digital study tools for traditional pathashalas funded by the family."
        ],
        pagesTarget: "₹3 Crore",
        avatarImg: "images/traditional_leader.png"
    },
    {
        id: "r_thyagarajan",
        name: "R. Thyagarajan",
        title: "Founder, Shriram Group",
        category: "Traditional & Culturally Deep",
        worthUSD: 1.0,
        worthINR: "8,000 Crore",
        spiritualScore: 9,
        techScore: 9,
        foundation: "Shriram Employee Trust / Carnatic & Sanskrit Trusts",
        contributions: "Founder of Shriram Finance. A mathematics genius who famously gave away over $750 Million of his wealth to an employee trust. Lives in a modest house, drives an old car, and operates purely on Dharmic principles. A legendary, silent patron of Carnatic music and Sanskrit literature.",
        spiritualVibe: "Extremely simple, humble, and intellectually deep. Values mathematics, logic, and pure ethical actions over personal gain.",
        spiritualPath: "Deep devotee of **Sanatana Dharma** and its mathematical foundations. Strongly guided by the philosophy of selfless charity.",
        strategy: [
            "**The Mathematical Algorithm:** Present Sanskrit's Paninian grammar as the original algorithmic system of human language. Appeal to his mathematical genius.",
            "**Vedic Risk Analysis:** Pitch the project as using statistical and mathematical models (AI) to unlock and parse the perfect mathematical structures of Sanskrit.",
            "**Carnatic Music Manuscripts:** Include the digitization of rare palm-leaf treatises on musicology (Gandharva Veda) and Carnatic history."
        ],
        pagesTarget: "₹3 Crore",
        avatarImg: "images/traditional_leader.png"
    },
    {
        id: "grt_family",
        name: "G. R. Ananthapadmanabhan & G. R. Radhakrishnan",
        title: "Managing Directors, GRT Jewellers",
        category: "Traditional & Culturally Deep",
        worthUSD: 2.0,
        worthINR: "16,000 Crore",
        spiritualScore: 10,
        techScore: 9,
        foundation: "GRT Jewellers Charitable Trust",
        contributions: "Managing Directors of GRT Jewellers. Cash-rich and fiercely traditional South Indian business leaders. Massive, silent donors to the Tirumala Tirupati Devasthanams (TTD) and the Kanchi Kamakoti Peetham, actively funding Veda Patashalas across South India.",
        spiritualVibe: "Fiercely traditional, temple-focused, and highly devotional. Associates business success with divine blessings and temple offerings.",
        spiritualPath: "Devout followers of **Sri Vaishnavism** and the **Kanchi Kamakoti Peetham**. Deeply committed to the daily rituals of the Tirupati Temple.",
        strategy: [
            "**The Digital Swarna-Pushpam:** Pitch the project as offering an eternal, digital Swarna-Pushpam (golden flower) of knowledge to the Goddess of Learning, Saraswati.",
            "**Veda Patashala Archive:** Offer to digitize and preserve all rare Veda commentaries and audio recordings of oral chanting styles supported by Kanchi Peetham.",
            "**Tirupati Manuscript Connection:** Partner with TTD archives to digitize Vaishnava Agamas and make them accessible to young scholars."
        ],
        pagesTarget: "₹5 Crore",
        avatarImg: "images/traditional_leader.png"
    },
    {
        id: "kp_ramasamy",
        name: "K. P. Ramasamy",
        title: "Founder & Chairman, KPR Mill",
        category: "Traditional & Culturally Deep",
        worthUSD: 2.8,
        worthINR: "23,000 Crore",
        spiritualScore: 9,
        techScore: 8,
        foundation: "KPR Charities",
        contributions: "Founder & Chairman of KPR Mill, one of India's largest apparel manufacturing companies. A traditional Kongu industrialist who lives simply and runs massive educational institutions prioritizing Indian values. Provides free higher education to thousands of rural female workers.",
        spiritualVibe: "Simple-living, community-oriented, and focused on education as empowerment. Values character and culture in modern youth.",
        spiritualPath: "Rooted in the traditional **Kongu Vellalar** culture of Tamil Nadu, worshipping family deities and local temple lineages.",
        strategy: [
            "**Uplifting Modern Students:** Show how digitizing the Shastras and makes them accessible through AI helps modern rural students connect with their cultural roots.",
            "**Kongu Region Manuscript Survey:** Suggest scanning palm leaves and old family manuscripts in the Kongu region (Coimbatore, Erode, Salem).",
            "**KPR Institution Library:** Propose integrating the Sanskrit AI search engine into KPR Group's university libraries."
        ],
        pagesTarget: "₹5 Crore",
        avatarImg: "images/traditional_leader.png"
    },
    {
        id: "vr_muthu",
        name: "V. R. Muthu",
        title: "Chairman, V.V.V. & Sons Edible Oils (Idhayam)",
        category: "Traditional & Culturally Deep",
        worthUSD: 0.36,
        worthINR: "3,000+ Crore",
        spiritualScore: 9,
        techScore: 8,
        foundation: "Idhayam Charitable Trust",
        contributions: "Chairman of V.V.V. & Sons Edible Oils, famous for Idhayam Sesame Oil. Based in Virudhunagar, Tamil Nadu. One of the largest sponsors of temple Kumbhabhishekams and traditional rituals across South India. His brand is culturally synonymous with temple lamps (Deepam).",
        spiritualVibe: "Deeply connected to traditional temple worship, rituals, and Tamil culture. Believes in lighting up lives through service.",
        spiritualPath: "Devout follower of South Indian **Shaivism** and local village temple traditions. Deeply respects ritualistic temple worship.",
        strategy: [
            "**The Gnana Deepam (Lamp of Knowledge):** Pitch the Sanskrit AI project as the ultimate Gnana Deepam, illuminating the dark, unread pages of ancient manuscripts.",
            "**Temple Kumbhabhishekam Catalog:** Propose digitizing rare Sanskrit Agama texts detailing the engineering and rituals of temple Kumbhabhishekams.",
            "**Virudhunagar Archive:** Establish a regional scanning post in Southern Tamil Nadu to preserve temple and local community archives."
        ],
        pagesTarget: "₹2 Crore",
        avatarImg: "images/traditional_leader.png"
    },
    {
        id: "am_gopalan",
        name: "A. M. Gopalan",
        title: "Chairman, Sree Gokulam Group",
        category: "Traditional & Culturally Deep",
        worthUSD: 1.5,
        worthINR: "12,000 Crore",
        spiritualScore: 10,
        techScore: 9,
        foundation: "Sree Gokulam Educational & Charitable Trust",
        contributions: "Chairman of Sree Gokulam Group. Devout industrialist who built the massive, beautiful Sree Gokulam Temple in Kerala at his own expense. A major patron of the Guruvayur temple and heavily funds traditional Ayurvedic and Vedic research. Operates major medical colleges.",
        spiritualVibe: "Highly devout, temple-focused, and supportive of traditional health and spiritual sciences like Ayurveda.",
        spiritualPath: "Ardent devotee of **Lord Krishna (Guruvayurappan)**. Aligns his life and businesses with the values of Vaishnavism and Guruvayur tradition.",
        strategy: [
            "**A Digital Temple for Krishna:** Frame the Sanskrit AI project as building a digital temple for Lord Krishna's teachings, completing his work on the physical temple.",
            "**Ayurveda Manuscript Preservation:** Focus heavily on scanning rare Ayurvedic manuscripts and Sanskrit treatises on pharmacology and medicine.",
            "**Kerala Vedic Studies Support:** Propose a partnership with Kerala Vedic research centers to digitize ancient Yajur Veda collections."
        ],
        pagesTarget: "₹5 Crore",
        avatarImg: "images/traditional_leader.png"
    },
    {
        id: "ba_ramesh",
        name: "B. A. Ramesh & Family",
        title: "Joint Managing Director, Thangamayil Jewellery",
        category: "Traditional & Culturally Deep",
        worthUSD: 0.6,
        worthINR: "5,000 Crore",
        spiritualScore: 9,
        techScore: 8,
        foundation: "Thangamayil Charitable Trust",
        contributions: "Joint Managing Director of Thangamayil Jewellery, Madurai's iconic jewelry retailer. Ardent devotees of Goddess Meenakshi. Quietly fund massive temple events, traditional Carnatic music festivals, and regional scholarly research in Madurai.",
        spiritualVibe: "Ardent devotee of the Goddess, deeply rooted in the temple-centric heritage of Madurai.",
        spiritualPath: "Devout follower of the **Shakta (Goddess Meenakshi)** and Shaiva traditions of Madurai, Tamil Nadu.",
        strategy: [
            "**The Digital Sangam:** Pitch the Sanskrit AI database as the modern, digital reincarnation of the ancient Tamil Sangam (scholarly academy) of Madurai.",
            "**Meenakshi Temple Manuscripts:** Offer to sponsor the digitization of historic texts, hymns, and treatises from the temple libraries of Madurai.",
            "**Madurai Scanning Initiative:** Set up a temporary scanning center in Madurai to document private manuscripts held by traditional scholar families."
        ],
        pagesTarget: "₹2 Crore",
        avatarImg: "images/traditional_leader.png"
    },
    {
        id: "shashi_kiran_shetty",
        name: "Shashi Kiran Shetty",
        title: "Founder & Chairman, Allcargo Logistics",
        category: "Traditional & Culturally Deep",
        worthUSD: 1.5,
        worthINR: "12,000 Crore",
        spiritualScore: 9,
        techScore: 8,
        foundation: "Avashya Foundation / Allcargo CSR",
        contributions: "Founder & Chairman of Allcargo Logistics. Billionaire deeply connected to the spiritual ecosystem of coastal Karnataka (Dakshina Kannada). Quietly funds traditional temple restorations, regional cultural preservation, and Vedic education.",
        spiritualVibe: "Low-profile, logistics-minded, and culturally protective. Believes in systemic, long-term preservation of heritage.",
        spiritualPath: "Devout devotee of the **Dakshina Kannada Temple Traditions** and supporter of Vedic education and heritage arts.",
        strategy: [
            "**Intellectual Logistics:** Pitch this as the logistics infrastructure for knowledge—moving ancient texts from fragile physical files to a global digital network.",
            "**Coastal Karnataka Digitization:** Propose a specific drive to scan and catalog ancient Tulu, Sanskrit, and Kannada manuscripts from coastal temples.",
            "**Allcargo Heritage Collection:** Offer to name the digitized library of regional commentaries the 'Allcargo Heritage Collection'."
        ],
        pagesTarget: "₹3 Crore",
        avatarImg: "images/traditional_leader.png"
    },
    {
        id: "hema_malini",
        name: "Hema Malini",
        title: "Actress, Dancer & Member of Parliament",
        category: "Low Probability",
        worthUSD: 0.03,
        worthINR: "250 Crore",
        spiritualScore: 10,
        techScore: 3,
        foundation: "Hema Malini Foundation",
        contributions: "Drives cultural preservation in the Braj region, restoring Mathura heritage, Vrindavan temple arts, and supporting traditional classical dance training.",
        spiritualVibe: "Deeply devoted to Lord Krishna, promotes spiritual dancing and pilgrimage site rejuvenation.",
        spiritualPath: "Follower of **Gaudiya Vaishnavism** and deep devotee of **Radhe Krishna**.",
        strategy: [
            "**Braj Sanskrit Heritage:** Appeal to her love for Lord Krishna and classical scriptures detailing Braj Lila.",
            "**Traditional Dance Texts:** Focus on digitizing Natya Shastra and temple dance treatises."
        ],
        pagesTarget: "₹50 Lakh",
        avatarImg: "images/hema_malini.jpg"
    },
    {
        id: "akshay_kumar",
        name: "Akshay Kumar",
        title: "Actor & Veteran Philanthropist",
        category: "Low Probability",
        worthUSD: 0.34,
        worthINR: "2,800 Crore",
        spiritualScore: 8,
        techScore: 6,
        foundation: "Bharat Ke Veer / Private Trusts",
        contributions: "Strong supporter of defense veteran families through **Bharat Ke Veer**. Contributed heavily to the construction of the **Ayodhya Ram Mandir** and traditional healthcare infrastructure.",
        spiritualVibe: "Highly disciplined lifestyle, respects Gurus, deep faith in traditional Indian values and yoga.",
        spiritualPath: "Follower of **Sanatana Dharma** principles and regular pilgrim to **Kedarnath and Golden Temple**.",
        strategy: [
            "**Ram Mandir Connection:** Highlight how Sanskrit AI will digitize ancient texts recovered or related to the Ram Janmabhoomi.",
            "**Practical execution:** Show clear timelines and execution speed (which he values deeply)."
        ],
        pagesTarget: "₹1 Crore",
        avatarImg: "images/akshay_kumar.jpg"
    },
    {
        id: "kangana_ranaut",
        name: "Kangana Ranaut",
        title: "Actress & Member of Parliament",
        category: "Low Probability",
        worthUSD: 0.02,
        worthINR: "150 Crore",
        spiritualScore: 9,
        techScore: 4,
        foundation: "Adishakti Cultural Trust",
        contributions: "Vocal supporter of traditional handlooms, temple revival projects, and preservation of indigenous arts. Frequently campaigns for the digital cataloging of regional history.",
        spiritualVibe: "Sadhana-oriented, practices yoga, deeply aligned with Shaivite and Devi traditions.",
        spiritualPath: "Devout follower of **Sadhguru Jaggi Vasudev (Isha Foundation)** and devotee of **Adiyogi**.",
        strategy: [
            "**Civilizational pride:** Emphasize the recovery of India's ancient intellectual sovereignty through Sanskrit datasets.",
            "**Shaivite literature:** Focus on scanning Kashmiri Shaivism and yoga texts."
        ],
        pagesTarget: "₹50 Lakh",
        avatarImg: "images/kangana_ranaut.jpg"
    },
    {
        id: "sonu_sood",
        name: "Sonu Sood",
        title: "Actor & Humanitarian",
        category: "Low Probability",
        worthUSD: 0.02,
        worthINR: "140 Crore",
        spiritualScore: 7,
        techScore: 5,
        foundation: "Sood Charity Foundation",
        contributions: "Drives grassroots humanitarian projects, scholarship distributions, and free medical care. Promotes student education and career mentoring.",
        spiritualVibe: "Karma-focused, believes in service to humanity as the highest form of worship.",
        spiritualPath: "Believer in the karma-yoga teachings of **Swami Vivekananda** and simple dharmic values.",
        strategy: [
            "**Sanskrit Scholar Scholarships:** Suggest linking funding to educational scholarships for Sanskrit pandits and translators.",
            "**Grassroots Scanning:** Frame as giving jobs to rural students in transcription."
        ],
        pagesTarget: "₹50 Lakh",
        avatarImg: "images/sonu_sood.jpg"
    },
    {
        id: "sonal_mansingh",
        name: "Sonal Mansingh",
        title: "Classical Dancer & Former MP",
        category: "Low Probability",
        worthUSD: 0.005,
        worthINR: "40 Crore",
        spiritualScore: 10,
        techScore: 3,
        foundation: "Centre for Indian Classical Dances (CICD)",
        contributions: "Pioneered the preservation of classical dance traditions (Bharatanatyam, Odissi). Promotes the documentation of Sanskrit Shastras relating to performing arts.",
        spiritualVibe: "Vedic scholar, deep knowledge of Shastras, Upanishads, and Natya tradition.",
        spiritualPath: "Follower of traditional **Sanatana Vedic Dharma** and patron of **Kanchi Kamakoti Peetham**.",
        strategy: [
            "**Natya Shastra Digitization:** Focus on scanning ancient texts on music, dance, and theater (Gandharva Veda).",
            "**Academic prestige:** Frame as a high-prestige cultural archive."
        ],
        pagesTarget: "₹25 Lakh",
        avatarImg: "images/sonal_mansingh.jpg"
    },
    {
        id: "niranjan_hiranandani",
        name: "Niranjan Hiranandani",
        title: "Co-founder, Hiranandani Group",
        category: "Low Probability",
        worthUSD: 1.6,
        worthINR: "13,000 Crore",
        spiritualScore: 7,
        techScore: 5,
        foundation: "Hiranandani Foundation",
        contributions: "Built schools, hospitals, and magnificent temples (like the Kopri Temple) inside his townships. Supports cultural education and Sanskrit studies in Hiranandani schools.",
        spiritualVibe: "Constructs temples as community hubs, respects traditional Vedic architecture.",
        spiritualPath: "Follower of **Swami Chinmayananda** and supports **Chinmaya Mission**'s educational programs.",
        strategy: [
            "**Temple Architecture Texts:** Pitch the scanning of Vastu Shastra and Shilpa Shastra manuscripts.",
            "**School Integration:** Suggest integrating the digitized Sanskrit books with school libraries."
        ],
        pagesTarget: "₹1 Crore",
    },
    {
        id: "pp_reddy_meil",
        name: "P. P. Reddy & P. V. Krishna Reddy",
        title: "Promoters, Megha Engineering & Infrastructures Ltd (MEIL)",
        category: "Traditional & Culturally Deep",
        worthUSD: 5.2,
        worthINR: "40,000+ Crore",
        spiritualScore: 10,
        techScore: 9,
        foundation: "MEIL Foundation & Yadadri Temple Contributions",
        contributions: "Promoters of MEIL. Based in Hyderabad, they are massive donors to traditional causes and closely associated with Chinna Jeeyar Swamy. They recently donated 6 kg of gold to the Yadadri Lakshmi Narasimha Swamy temple and regularly fund massive Vedic rituals.",
        spiritualVibe: "Devout Vaishnavas, deeply connected to traditional pontiffs and monumental temple projects in Telangana and Andhra Pradesh.",
        spiritualPath: "Staunch followers of the **Sri Vaishnava Sampradaya** under the spiritual guidance of **Sri Chinna Jeeyar Swamy**.",
        strategy: [
            "**Physical vs Digital Pipes:** Pitch the Sanskrit manuscript AI database as the digital pipeline for irrigating the modern world with Vedic wisdom, mirroring MEIL's massive lift-irrigation projects.",
            "**Vaishnava Archiving:** Focus on digitizing rare Vaishnava commentaries, agamas, and works of Ramanujacharya and his lineage.",
            "**Telangana Heritage:** Propose setting up digitizing nodes at historic temple towns like Yadadri and Bhadrachalam."
        ],
        pagesTarget: "₹5 Crore",
        avatarImg: "images/traditional_leader.png"
    },
    {
        id: "mangal_lodha",
        name: "Mangal Prabhat Lodha & Family",
        title: "Founder, Macrotech Developers (Lodha Group)",
        category: "Traditional & Culturally Deep",
        worthUSD: 13.0,
        worthINR: "1.05 Lakh Crore",
        spiritualScore: 9,
        techScore: 8,
        foundation: "Lodha Foundation",
        contributions: "A titan of Mumbai real estate, Lodha is deeply rooted in traditional Jain and Hindu values. He mandates the construction of magnificent traditional temples in all his mega-townships, heavily funds Goshalas (cow shelters), and is politically and culturally dedicated to the revival of Dharmic heritage.",
        spiritualVibe: "Temple builder, cow protector, and champion of public Dharmic spaces and traditional heritage sites.",
        spiritualPath: "Follower of traditional **Jain and Vedic philosophies**, dedicating significant resources to community spiritual structures.",
        strategy: [
            "**The Tallest Digital Tower:** Frame the Sanskrit AI project as the tallest 'digital tower' of Indian knowledge. Ask him to build a monumental digital temple that houses our Shastras for eternity.",
            "**Digital Sanctum:** Present the AI database as a 'Digital Sanctum' (Garbhagriha) that safeguards our sacred texts from destruction and decay.",
            "**Jain Agama Focus:** Emphasize the urgent need to digitize rare palm-leaf Jain Agamas preserved in Western Indian bhandars."
        ],
        pagesTarget: "₹10 Crore",
        avatarImg: "images/traditional_leader.png"
    },
    {
        id: "kumar_birla",
        name: "Kumar Mangalam Birla",
        title: "Chairman, Aditya Birla Group",
        category: "Mega Philanthropists & Heritage Patrons",
        worthUSD: 20.0,
        worthINR: "1.6 Lakh Crore",
        spiritualScore: 9,
        techScore: 9,
        foundation: "Aditya Birla Centre for Community Initiatives and Rural Development",
        contributions: "Chairman of Aditya Birla Group. The Birla family name is synonymous with the 'Birla Mandirs' built across India. They operate on a generational philosophy of Dharmic trusteeship, heavily funding traditional Indian heritage, Sanskrit promotion, and vast educational networks like BITS Pilani.",
        spiritualVibe: "Generational patron of public faith, education, and national development. Aligns business with societal progress.",
        spiritualPath: "Follower of the family's long-standing **Sanatana Dharma** heritage, guided by the principles of trusteeship and temple patronage.",
        strategy: [
            "**The Digital Birla Mandir:** Sponsoring this AI manuscript project is the 'Digital Birla Mandir' of the 21st century—protecting the very texts and Shastras those temples were built upon.",
            "**Birla Sanskrit Network:** Connect the database with BITS Pilani's computational linguistics department and Sanskrit academies funded by the family.",
            "**Corporate Trusteeship:** Position this as a cornerstone civilizational contribution under the Aditya Birla legacy."
        ],
        pagesTarget: "₹10 Crore",
        avatarImg: "images/traditional_leader.png"
    },
    {
        id: "murali_divi",
        name: "Dr. Murali Divi",
        title: "Founder, Divi's Laboratories",
        category: "Traditional & Culturally Deep",
        worthUSD: 6.0,
        worthINR: "50,000 Crore",
        spiritualScore: 9,
        techScore: 8,
        foundation: "Divi's Laboratories CSR & TTD Contributions",
        contributions: "An extremely low-profile pharma billionaire from Andhra Pradesh. He is deeply spiritual, heavily funds rural Vedic pathashalas, and is a massive donor to the Tirumala Tirupati Devasthanams (TTD) and the Ayodhya Ram Mandir.",
        spiritualVibe: "Low-profile, quiet, deeply meditative, and highly spiritual. Focuses his wealth on rural spiritual development and grand temple projects.",
        spiritualPath: "Devout follower of **Lord Venkateswara** and patron of traditional Vedic pathashalas and temple rituals.",
        strategy: [
            "**Sanskrit as Civilizational API:** Pitch the Shastras as the APIs of our civilization's spiritual health. Divi's synthesizes complex pharmaceutical APIs; we need funding to 'synthesize and extract' Sanskrit knowledge via AI.",
            "**Vedic Pathashala Integration:** Suggest using the Sanskrit AI app to provide digital learning aids for rural Vedic pathashalas funded by his trust.",
            "**Pharma/Ayurveda Connection:** Pitch the scanning of ancient Sanskrit botanical and medical texts (Ayurvedic shastras)."
        ],
        pagesTarget: "₹5 Crore",
        avatarImg: "images/traditional_leader.png"
    },
    {
        id: "mofatraj_munot",
        name: "Mofatraj Munot",
        title: "Founder Chairman, Kalpataru Group",
        category: "Traditional & Culturally Deep",
        worthUSD: 2.5,
        worthINR: "20,000 Crore",
        spiritualScore: 9,
        techScore: 8,
        foundation: "Kalpataru Group CSR & Jain Spiritual Trusts",
        contributions: "Founder Chairman of Kalpataru Group. An immensely successful infrastructure magnate and a deeply devout Jain. He is a primary funder of massive Jain spiritual trusts, traditional temple architecture, and the preservation of ancient Jain Agamas and philosophical manuscripts.",
        spiritualVibe: "Infrastructure builder with a deep personal devotion to Jain philosophical preservation and scriptural archiving.",
        spiritualPath: "Devout follower of **Jainism** and major patron of **Jain Shvetambara trusts** and manuscript libraries.",
        strategy: [
            "**Grid of Knowledge:** Propose establishing the 'Kalpataru Digital Knowledge Grid' to link manuscript digitizing units across Gujarat and Rajasthan, preventing cultural blackouts.",
            "**Patan and Marwar Digitization:** Focus on the urgent need to digitize Jain manuscript bhandars in Western India.",
            "**Philosophical Transmission:** Pitch the database as a means to transmit Jain epistemology and logic to global academic institutions."
        ],
        pagesTarget: "₹3 Crore",
        avatarImg: "images/traditional_leader.png"
    },
    {
        id: "gvk_reddy",
        name: "Dr. G. V. K. Reddy",
        title: "Founder Chairman, GVK Group",
        category: "Traditional & Culturally Deep",
        worthUSD: 1.5,
        worthINR: "12,000 Crore",
        spiritualScore: 9,
        techScore: 8,
        foundation: "GVK Foundation & TTD Contributions",
        contributions: "Founder Chairman of GVK Group. Fiercely traditional. He is a major, multi-generational patron of the Tirumala Tirupati Devasthanams (TTD) and has spent decades funding the preservation of traditional Indian arts, classical music, and Sanatana Dharma propagation.",
        spiritualVibe: "Patron of classical aesthetics, traditional fine arts, and large-scale temple infrastructure.",
        spiritualPath: "Devout follower of the **South Indian Temple Traditions** and supporter of the spiritual projects of the **Tirupati Temple**.",
        strategy: [
            "**The Intellectual Airport:** GVK builds world-class physical airports; sponsoring this Sanskrit AI database builds a world-class 'intellectual airport' for exploring India's ancient mind.",
            "**Art and Music Shastras:** Pitch the digitization of rare manuscripts concerning classical music, dance (Bharatanatyam), and the temple architecture of South India.",
            "**TTD Partnership:** Leverage his connections to facilitate a formal partnership between our AI project and TTD's manuscript library."
        ],
        pagesTarget: "₹3 Crore",
        avatarImg: "images/traditional_leader.png"
    },
    {
        id: "ravi_pillai",
        name: "Ravi Pillai",
        title: "Founder Chairman, RP Group",
        category: "Mega Philanthropists & Heritage Patrons",
        worthUSD: 3.2,
        worthINR: "26,000 Crore",
        spiritualScore: 9,
        techScore: 8,
        foundation: "RP Group CSR & Guruvayur Contributions",
        contributions: "A construction titan who built his empire in the Middle East, yet remains fiercely devoted to his roots. He is legendary for his massive donations to the Guruvayur Temple in Kerala, including offering a multi-crore golden crown and funding massive traditional temple festivals.",
        spiritualVibe: "Fiercely devoted Gulf-based patron who channelizes corporate success into glorifying Guruvayur temple and traditional Kerala arts.",
        spiritualPath: "Ardent devotee of **Lord Krishna (Guruvayurappan)** and supporter of traditional Kerala temple rituals.",
        strategy: [
            "**The Digital Crown of Knowledge:** Sponsoring this database is like offering a digital, imperishable crown of knowledge to the Lord, lasting for millennia.",
            "**Kerala Manuscript Digitization:** Focus on scanning ancient palm-leaf manuscripts preserved in Kerala's traditional houses (Illams) and temple storehouses.",
            "**Guruvayurappan AI Hub:** Suggest funding a regional scanning node near Guruvayur."
        ],
        pagesTarget: "₹5 Crore",
        avatarImg: "images/traditional_leader.png"
    },
    {
        id: "hm_bangur",
        name: "Hari Mohan Bangur",
        title: "Chairman, Shree Cement",
        category: "Traditional & Culturally Deep",
        worthUSD: 8.0,
        worthINR: "66,000 Crore",
        spiritualScore: 10,
        techScore: 9,
        foundation: "Shree Cement CSR & Bangur Charitable Trusts",
        contributions: "Chairman of Shree Cement. An extremely traditional Marwari billionaire based in Kolkata/Rajasthan. He operates with immense financial discipline driven entirely by Dharmic values. His family quietly funds huge educational, Sanskrit, and cultural initiatives, treating their wealth strictly as a societal trust.",
        spiritualVibe: "Ultra-traditional Marwari industrialist with high ethical standards, deep humility, and a strong sense of societal duty.",
        spiritualPath: "Devout follower of **Sanatana Dharma** and its traditional values of charity, humility, and temple worship.",
        strategy: [
            "**The Unbreakable Foundation:** Shree Cement provides the physical foundation; this project provides the unbreakable digital foundation for India's intellectual heritage.",
            "**Sanskrit Pathashala Integration:** Suggest providing the Sanskrit AI transcription tool to the traditional pathashalas supported by the Bangur family.",
            "**Patan and Marwar Digitization:** Propose a scanning sweep of old libraries in Rajasthan and West Bengal."
        ],
        pagesTarget: "₹8 Crore",
        avatarImg: "images/traditional_leader.png"
    },
    {
        id: "c_visweswara_rao",
        name: "C. Visweswara Rao",
        title: "Chairman, Navayuga Engineering Company",
        category: "Traditional & Culturally Deep",
        worthUSD: 1.5,
        worthINR: "12,000 Crore",
        spiritualScore: 10,
        techScore: 8,
        foundation: "Navayuga CSR & Maha Yagna Patronage",
        contributions: "Chairman of Navayuga Engineering Company. Deeply religious and traditional. He is famous across Andhra Pradesh for funding and organizing massive, multi-day Maha Yagnas for universal peace and prosperity, and for being a silent patron of traditional Vedic scholars and priests.",
        spiritualVibe: "Devout ritualistic patron, sponsor of grand Yagnas, and a dedicated supporter of traditional Vedic priesthood.",
        spiritualPath: "Ardent follower of traditional **Vedic ritualism (Shrauta Dharma)** and supporter of the **Peethams of South India**.",
        strategy: [
            "**The Gnana Yagna:** Physical Yagnas preserve cosmic order; this AI project is a 'Gnana Yagna' (sacrifice of knowledge) where funding OCR is the ultimate oblation.",
            "**Mantra and Yajur Veda Archiving:** Focus on digitizing rare Shrauta and Grihya Sutra manuscripts detailing Vedic ritual architecture.",
            "**Vedic Priest Network:** Suggest using the platform to archive and connect traditional scholar lineages."
        ],
        pagesTarget: "₹3 Crore",
        avatarImg: "images/traditional_leader.png"
    },
    {
        id: "bhadresh_shah",
        name: "Bhadresh Shah",
        title: "Managing Director, AIA Engineering",
        category: "Traditional & Culturally Deep",
        worthUSD: 2.5,
        worthINR: "20,000 Crore",
        spiritualScore: 9,
        techScore: 8,
        foundation: "AIA Engineering CSR & Local Temple Trusts",
        contributions: "Managing Director of AIA Engineering. Extremely low-profile and deeply spiritual metallurgical genius based in Ahmedabad. Devout devotee of traditional Hindu seats in Gujarat, and quietly funds Sanskrit studies, traditional schools, and cultural archiving.",
        spiritualVibe: "High-precision metallurgical mind with a silent, deep reverence for Gujarat's Shaiva and Vaishnava spiritual lineages.",
        spiritualPath: "Follower of traditional **Sanatana Dharma** in Gujarat, supporting spiritual seats and traditional Sanskrit education.",
        strategy: [
            "**The Refinery of Knowledge:** AIA designs high-chromium grinding parts to refine materials; this AI engine is the ultimate 'refining mill' for our Shastras, grinding scans into parsed text with zero wear-and-tear.",
            "**Redundant OCR Verification:** Show how our validation engine aligns with his high metallurgical tolerance standards.",
            "**Gujarat Temple Archiving:** Propose a targeted manuscript scanning initiative in historic centers of Gujarat like Dwarka and Prabhas Patan."
        ],
        pagesTarget: "₹3 Crore",
        avatarImg: "images/traditional_leader.png"
    },
    {
        id: "shrinivasa_varakhedi",
        name: "Prof. Shrinivasa Varakhedi",
        title: "Vice Chancellor, Central Sanskrit University (CSU)",
        category: "Low Probability",
        worthUSD: 0.001,
        worthINR: "8 Crore",
        spiritualScore: 10,
        techScore: 3,
        foundation: "Central Sanskrit University (CSU)",
        contributions: "Vice Chancellor of Central Sanskrit University. A pioneer in Sanskrit Computational Linguistics, Navyanyaya, and language technology. Actively leads national initiatives to integrate traditional Shastric learning with modern computer science and AI models.",
        spiritualVibe: "Scholarly, authoritative, and visionary. Bridges ancient Nyaya logic with modern computer logic.",
        spiritualPath: "Distinguished scholar of **Dwaita Vedanta** and expert in **Navyanyaya (Navya-Nyaya) logic**.",
        strategy: [
            "**Academic & Institutional Validator:** Pitch this as the primary validation partner for the Sanskrit OCR and AI parser models, seeking academic endorsement rather than capital.",
            "**Joint Research Submissions:** Propose collaborating with CSU to submit joint research proposals for central government funding under the NEP (National Education Policy).",
            "**Sanskrit NLP Standards:** Leverage his pioneering status in Sanskrit NLP to set national standards for digital manuscript transcription."
        ],
        pagesTarget: "₹10 Lakh",
        avatarImg: "images/traditional_leader.png"
    },
    {
        id: "baba_ramdev",
        name: "Baba Ramdev",
        title: "Co-founder, Patanjali Ayurved & Patanjali Yogpeeth",
        category: "Traditional & Culturally Deep",
        worthUSD: 1.6,
        worthINR: "13,000 Crore",
        spiritualScore: 10,
        techScore: 8,
        foundation: "Patanjali Research Foundation / Patanjali Yogpeeth",
        contributions: "Co-founder of Patanjali. Built a global Ayurveda and yoga empire. Quietly funds and operates massive traditional gurukuls (Acharyakulams) and Sanskrit academies, championing the revival of Vedic knowledge.",
        spiritualVibe: "Dynamic, activist, and reformative. Combines Hatha Yoga with civilizational Swadeshi pride.",
        spiritualPath: "Distinguished teacher of **Patanjali Raja Yoga** and promoter of **Vedic Swadeshi culture**.",
        strategy: [
            "**Patanjali Sanskrit Integration:** Pitch this as a collaborative effort to feed our AI parser into Patanjali University's database and Acharyakulam digital school curriculums.",
            "**Ayurveda & Herbology Texts:** Focus on digitizing and translating rare manuscripts on Dravya-guna (pharmacology), Rasashastra, and traditional yoga manuals.",
            "**Swadeshi Technology:** Frame the project as a 'Swadeshi AI'—an independent Indian technological model trained on classical roots, bypassing foreign Big Tech bias."
        ],
        pagesTarget: "₹5 Crore",
        avatarImg: "images/traditional_leader.png"
    }
];

// Placeholder mappings for local download fallback
const placeholderMapping = {
    nita_ambani: "images/female_leader.png",
    sudha_murty: "images/female_leader.png",
    sangita_jindal: "images/female_leader.png",
    hema_malini: "images/female_leader.png",
    kangana_ranaut: "images/female_leader.png",
    sonal_mansingh: "images/female_leader.png",
    
    sridhar_vembu: "images/male_leader.png",
    tv_mohandas_pai: "images/male_leader.png",
    bhavish_aggarwal: "images/male_leader.png",
    kris_gopalakrishnan: "images/male_leader.png",
    anand_mahindra: "images/male_leader.png",
    shiv_nadar: "images/male_leader.png",
    nandan_nilekani: "images/male_leader.png",
    k_dinesh: "images/male_leader.png",
    sanjeev_bikhchandani: "images/male_leader.png",
    sonu_sood: "images/male_leader.png",
    akshay_kumar: "images/male_leader.png",
    r_vijay_anandh: "images/traditional_leader.png",
    niranjan_hiranandani: "images/traditional_leader.png",
    shashi_kiran_shetty: "images/traditional_leader.png",

    chandrika_tandon: "images/female_leader.png",
    rohini_nilekani: "images/female_leader.png",
    asha_jadeja_motwani: "images/female_leader.png",

    azim_premji: "images/male_leader.png",
    rohan_murty: "images/male_leader.png",
    jupally_rameshwar_rao: "images/traditional_leader.png",
    ts_kalyanaraman: "images/traditional_leader.png",
    anil_agarwal: "images/traditional_leader.png",
    savji_dholakia: "images/traditional_leader.png",
    radha_kishan_damani: "images/traditional_leader.png",
    pnc_menon: "images/traditional_leader.png",
    abhay_firodia: "images/traditional_leader.png",
    karsanbhai_patel: "images/traditional_leader.png",
    hinduja_family: "images/traditional_leader.png",
    pr_venketrama_raja: "images/traditional_leader.png",
    sanjay_lalbhai: "images/traditional_leader.png",
    gala_family: "images/traditional_leader.png",
    r_thyagarajan: "images/traditional_leader.png",
    grt_family: "images/traditional_leader.png",
    kp_ramasamy: "images/traditional_leader.png",
    vr_muthu: "images/traditional_leader.png",
    am_gopalan: "images/traditional_leader.png",
    ba_ramesh: "images/traditional_leader.png",
    pp_reddy_meil: "images/traditional_leader.png",
    mangal_lodha: "images/traditional_leader.png",
    kumar_birla: "images/traditional_leader.png",
    murali_divi: "images/traditional_leader.png",
    mofatraj_munot: "images/traditional_leader.png",
    gvk_reddy: "images/traditional_leader.png",
    ravi_pillai: "images/traditional_leader.png",
    hm_bangur: "images/traditional_leader.png",
    c_visweswara_rao: "images/traditional_leader.png",
    bhadresh_shah: "images/traditional_leader.png",
    shrinivasa_varakhedi: "images/traditional_leader.png",
    baba_ramdev: "images/traditional_leader.png"
};


// Detailed meeting approach guides for each target in simple English and bullet points
const approachPlaybooks = {
    pr_venketrama_raja: [
        "**Get in Touch:** Reach out through the Ramco Systems Chennai office or via advisors connected with the Sringeri Sharada Peetham.",
        "**The Hook:** Pitch the Sanskrit manuscript AI database as the ultimate 'enterprise software' for managing and parsing the Shastras.",
        "**The Link:** Highlight his unique position at the intersection of deep Vedic roots (Sringeri patron) and enterprise systems (Ramco Systems).",
        "**The Ask:** Request a ₹5 Crore grant to establish the 'Ramco Peetham Digital Archive' to digitize Advaita Vedanta collections.",
        "**Handling Doubts:** Focus on the robust data security, scalability, and structural logic of the database, mirroring corporate ERP models."
    ],
    sanjay_lalbhai: [
        "**Get in Touch:** Connect through the Lalbhai Dalpatbhai Institute of Indology administration in Ahmedabad or the Arvind Ltd MD's office.",
        "**The Hook:** Offer to build an AI engineering layer directly on top of the physical manuscripts preserved at the L.D. Institute.",
        "**The Link:** Connect his textile automation with computational linguistics, showing how AI scans turn physical pages into structured digital data.",
        "**The Ask:** Request a ₹5 Crore partnership grant to digitize and index the L.D. Institute's unique Jain and Prakrit collections.",
        "**Handling Doubts:** Assure him that the physical manuscripts remain completely safe during scanning, using advanced overhead cold-light capture."
    ],
    gala_family: [
        "**Get in Touch:** Reach out via the Navneet Foundation trustees in Mumbai or through business partners in Ahmedabad.",
        "**The Hook:** Frame the pitch around the concept of Vidyadaan—Navneet taught modern India to read, and this AI teaches the world to read ancient India.",
        "**The Link:** Connect this to Navneet's active transition into digital ed-tech, framing the database as foundational Indian content.",
        "**The Ask:** Request a ₹3 Crore grant to digitize and format ancient pedagogic texts, grammar treatises, and school-level Sanskrit books.",
        "**Handling Doubts:** Focus on student accessibility, showing how the database will be open and free for children and educators."
    ],
    r_thyagarajan: [
        "**Get in Touch:** Contact through trusted members of the Shriram Group Chennai headquarters or classical music circles.",
        "**The Hook:** Present Sanskrit's Paninian grammar as the original algorithmic system of human language, appealing to his mathematical genius.",
        "**The Link:** Connect his math background with our computational models that use statistics to decode Sanskrit syntax.",
        "**The Ask:** Request ₹3 Crore to establish the 'Shriram Sanskrit Mathematical & Musicological Digital Library'.",
        "**Handling Doubts:** He is intensely humble. Keep the pitch simple, emphasizing pure logical utility and high ethical governance."
    ],
    grt_family: [
        "**Get in Touch:** Approach through the GRT Jewellers corporate headquarters in Chennai or via Kanchi Peetham coordinators.",
        "**The Hook:** Pitch the Sanskrit digitization as offering an eternal, digital Swarna-Pushpam (golden flower) of knowledge to the Goddess of Learning.",
        "**The Link:** Connect their temple philanthropy (TTD, Kanchi Peetham) with a systematic campaign to digitize peetham archives and pathashala manuscripts.",
        "**The Ask:** Request a ₹5 Crore sponsorship to establish the 'GRT Vedic Heritage Digital Platform'.",
        "**Handling Doubts:** Focus on the authenticity of translations, showing that every scanned page is validated by traditional scholars and shastris."
    ],
    kp_ramasamy: [
        "**Get in Touch:** Coordinate through KPR Mill corporate offices in Coimbatore or via administrators of the KPR educational institutions.",
        "**The Hook:** Connect the project to his mission of education—showing how digitizing the Shastras helps modern students connect with their cultural roots.",
        "**The Link:** Emphasize that his modern automation facilities align perfectly with our use of cutting-edge computing to preserve ancient texts.",
        "**The Ask:** Request a ₹5 Crore grant to establish the 'KPR Kongu Region Digital Manuscript Center' in Coimbatore.",
        "**Handling Doubts:** He is a practical industrialist. Show a clear budget breakdown of scanning costs, salaries, and localized operations."
    ],
    vr_muthu: [
        "**Get in Touch:** Reach out through the Idhayam corporate office in Virudhunagar, Tamil Nadu, or through South Indian temple trusts.",
        "**The Hook:** Pitch the project as a 'Gnana Deepam' (lamp of knowledge) that will illuminate the dark, unread pages of our ancient Shastras.",
        "**The Link:** Connect his brand (Idhayam oil, used for lighting temple lamps) to the spiritual duty of lighting the lamp of knowledge.",
        "**The Ask:** Request a ₹2 Crore sponsorship for the 'Idhayam Temple ritual and Shaiva Agama Digital Library'.",
        "**Handling Doubts:** Demonstrate how simple and local the technology is, showing that a small scanning team can achieve massive preservation goals."
    ],
    am_gopalan: [
        "**Get in Touch:** Reach out through Sree Gokulam Group corporate headquarters in Chennai or via administrators of Gokulam medical colleges.",
        "**The Hook:** Frame the Sanskrit AI project as building a digital temple for Lord Krishna's teachings, completing his physical temple projects.",
        "**The Link:** Focus heavily on digitizing rare Ayurvedic manuscripts and Sanskrit medical treatises, aligning with his healthcare and medical focus.",
        "**The Ask:** Request a ₹5 Crore grant to sponsor the 'Sree Gokulam Ayurveda & Vedic Digital Library'.",
        "**Handling Doubts:** Highlight the clinical and scientific relevance of transcribing ancient medical texts for modern pharmacological research."
    ],
    ba_ramesh: [
        "**Get in Touch:** Approach the Thangamayil corporate office in Madurai, or contact through patrons of the Madurai Meenakshi temple.",
        "**The Hook:** Present the project as a modern, digital reincarnation of the ancient Madurai Tamil Sangam (scholarly academy).",
        "**The Link:** Connect their deep devotion to Goddess Meenakshi with a dedicated effort to digitize regional temple libraries and Shakta texts.",
        "**The Ask:** Request a ₹2 Crore sponsorship to digitize the Shakta and temple archives of Southern Tamil Nadu.",
        "**Handling Doubts:** Show him our high-resolution mobile scanners that allow scanning archives directly on-site at local temple vaults."
    ],
    anil_agarwal: [
        "**Get in Touch:** Reach out through the Vedanta Foundation leadership or contact via Rajasthan state cultural development partners.",
        "**The Hook:** Pitch the Sanskrit manuscript database as a scientific extraction project—mining decaying palm leaves for ancient knowledge gold.",
        "**The Link:** Connect his global mining success to the ultimate 'mining' operation of preserving India's intellectual raw materials.",
        "**The Ask:** Request a ₹5 Crore grant to establish the 'Vedanta Sanskrit Science & Philosophy Archive' to digitize scientific texts.",
        "**Handling Doubts:** Emphasize the long-term industrial and scientific heritage value of the texts, showing he is extracting eternal wealth."
    ],
    savji_dholakia: [
        "**Get in Touch:** Reach out through the Dholakia Foundation in Surat or via the BAPS Swaminarayan Sanstha institutional coordinators.",
        "**The Hook:** Present the raw, unreadable manuscripts as rough diamonds, and our Sanskrit AI model as the master diamond cutter revealing their inner light.",
        "**The Link:** Connect this to his BAPS spiritual alignment, showcasing how BAPS Sanskrit colleges can collaborate to review transcripts.",
        "**The Ask:** Request a ₹3 Crore sponsorship to scan and translate ancient Gujarat and Swaminarayan tradition manuscripts.",
        "**Handling Doubts:** Share a live demo of transcription to build high confidence, showing how easily it fits into traditional Gurukul classrooms."
    ],
    radha_kishan_damani: [
        "**Get in Touch:** Approach privately via his family office or trusted advisors of the Radhakishan Damani Charitable Trust in Mumbai.",
        "**The Hook:** Frame the pitch around silent duty (Dharma Seva) and generational preservation without public relations noise or media spotlight.",
        "**The Link:** Emphasize the pure, direct value of protecting the Shastras—matching his philosophy of quiet and highly efficient action.",
        "**The Ask:** Request a ₹10 Crore anonymous contribution to digitize Shrinathji and traditional Marwari temple manuscripts.",
        "**Handling Doubts:** Assure him that the project is completely non-commercial and his backing can remain entirely anonymous with zero PR releases."
    ],
    pnc_menon: [
        "**Get in Touch:** Contact through the Sri Kurumba Trust in Thrissur or the Sobha Group executive chairman's office.",
        "**The Hook:** Contrast physical real estate projects with a digital temple of knowledge. Physical stones decay, but an AI manuscript repository is permanent.",
        "**The Link:** Connect his architectural perfectionism (seen in the Sri Kurumba Bhagavati Temple) with the meticulous digital archiving of ancient texts.",
        "**The Ask:** Request a ₹5 Crore dedication grant to establish the 'Sobha Kerala Temple Manuscript Project' for Agamic and Tantra literature.",
        "**Handling Doubts:** Show how the digital platform uses precise data models to mirror the architectural integrity he values in construction."
    ],
    abhay_firodia: [
        "**Get in Touch:** Coordinate through the Firodia Trust or the curators of the Jain Teerth Darshan museum in Pune.",
        "**The Hook:** Pitch the Sanskrit and Prakrit AI database as a monumental extension of his work in documentation, creating a digital museum of Indian thought.",
        "**The Link:** Highlight the preservation of Jain Agamas, Prakrit scriptures, and Apabhramsha texts to showcase the full intellectual spectrum of India.",
        "**The Ask:** Request a ₹5 Crore research grant to catalog and index ancient non-sectarian and philosophical texts.",
        "**Handling Doubts:** Share our academic validation benchmarks and support from top Sanskrit and Prakrit philological universities."
    ],
    karsanbhai_patel: [
        "**Get in Touch:** Contact via the Nirma Education & Research Foundation or the office of the President at Nirma University.",
        "**The Hook:** Frame the Sanskrit AI project as the ultimate digital endowment, bridging traditional gurukuls with modern research universities.",
        "**The Link:** Suggest a partnership with Nirma University's Computer Science department to validate the Indic OCR models.",
        "**The Ask:** Request ₹5 Crore to digitize the Shaivite and classical academic libraries of Gujarat (Somnath and Dwarka).",
        "**Handling Doubts:** Demonstrate our machine-learning technical pipeline, appealing to his engineering and educational foundation mindset."
    ],
    hinduja_family: [
        "**Get in Touch:** Connect through the Hinduja Foundation in London/Mumbai or via senior coordinators at ISKCON global headquarters.",
        "**The Hook:** Position this project as globalizing the Vedas, taking India's foundational wisdom to researchers in London, Geneva, or New York.",
        "**The Link:** Connect with their massive global backing of ISKCON by focusing on preserving rare Vaishnava commentaries on the Bhagavad Gita.",
        "**The Ask:** Request a ₹10 Crore flagship grant to fund the 'Hinduja Global Sanskrit AI Initiative' with international digital accessibility.",
        "**Handling Doubts:** Show our scalable cloud architecture, proving that the system can handle global queries with millisecond latency."
    ],
    ts_kalyanaraman: [
        "**Get in Touch:** Reach out through the Kalyan Jewellers corporate headquarters in Thrissur, Kerala, or via prominent Kerala temple dewaswom trust members.",
        "**The Hook:** Start by highlighting the vulnerability of ancient Kerala palm-leaf manuscripts (Grantha script) held in traditional temple repositories and family archives.",
        "**The Link:** Connect our digitization and AI indexing technology to his lifelong dedication to temple worship and cultural preservation, specifically Guruvayur and Sabarimala.",
        "**The Ask:** Request a ₹10 Crore dedication grant to establish the 'Kalyan Traditional Kerala Sanskrit Archive' for preserving rare temple texts, Tantra manuals, and ritual treatises.",
        "**Handling Doubts:** Address any concerns by showcasing our non-commercial heritage focus and commitment to absolute fidelity to original texts, guided by local traditional scholars."
    ],
    rohan_murty: [
        "**Get in Touch:** Reach directly through Harvard University Press / Murty Classical Library editorial office, or via academic contacts at IIT Madras / TIFR who collaborate with the Library.",
        "**The Hook:** Open with a stark fact — only 3% of known Sanskrit manuscripts have ever been edited or published. Our AI can process the other 97%.",
        "**The Link:** Position our Sanskrit OCR and retrieval AI as a direct force multiplier for the Murty Classical Library — dramatically accelerating its editorial pipeline from decades to years.",
        "**The Ask:** Request ₹10 Crore as a founding grant. Propose naming the core AI engine the 'Murty Sanskrit Intelligence Layer' and offer a seat on the project's academic advisory board.",
        "**Handling Doubts:** He will ask about scholarly accuracy. Show our quality benchmarks — human-in-the-loop proofreading by trained pandits, philological validation pipelines."
    ],
    jupally_rameshwar_rao: [
        "**Get in Touch:** Reach out through the My Home Group's Hyderabad corporate office or via the Statue of Equality Trust administrators.",
        "**The Hook:** Open by honoring his monumental contribution to the Statue of Equality — and show how a digital Sanskrit corpus completes the philosophical arc of Ramanujacharya's legacy.",
        "**The Link:** The Statue stands as the physical embodiment of Ramanuja's philosophy; our database will be its digital soul — making every text he wrote accessible to the world forever.",
        "**The Ask:** Request ₹10 Crore to fund the digitization of Vishishtadvaita and Sri Vaishnava manuscript collections. Offer to name the Ramanuja corpus collection the 'My Home Heritage Archive'.",
        "**Handling Doubts:** Emphasize that this is a non-commercial, temple-grade project with scholarly oversight. Show the connection to Tirumala Tirupati and Srirangam manuscript libraries."
    ],
    nita_ambani: [
        "**Get in Touch:** Connect through the Reliance Foundation leadership or cultural coordinators at NMACC (Nita Mukesh Ambani Cultural Centre).",
        "**The Hook:** Start by showing how scanning 4 Crore Sanskrit pages protects India's heritage. Use videos of traditional Sanskrit chanting to set the tone.",
        "**The Link:** Connect this to Jio's AI plans (like Jio Brain). Explain that these digitized texts will train India's own AI models to speak and understand our heritage.",
        "**The Ask:** Request ₹10 Crore to sponsor 1 Crore pages. Offer to name the primary digital scanning hub the 'Reliance-NMACC Sanskrit AI Hub'.",
        "**Handling Doubts:** If she asks about technology, explain that our OCR engines are developed in collaboration with top academic research institutions."
    ],
    sudha_murty: [
        "**Get in Touch:** Coordinate through the Infosys co-founders' network in Bangalore. Refer to Nandan Nilekani's technical backing to establish credibility.",
        "**The Hook:** Focus on saving ancient palm-leaf manuscripts from physical decay. Present as a pure cultural preservation project.",
        "**The Link:** Emphasize that the digitized pages will feed into open-source translation models, helping school children read Sanskrit wisdom in local languages.",
        "**The Ask:** Request ₹5 Crore to sponsor 50 Lakh pages of classical literature as part of a coordinated Infosys Founders' heritage initiative.",
        "**Handling Doubts:** Provide transparent accounting of scanner and scholar salaries. She values absolute integrity and humble execution."
    ],
    venu_srinivasan: [
        "**Get in Touch:** Reach out through the Srinivasan Services Trust or South Indian temple administration boards where he is a trustee.",
        "**The Hook:** Speak about 'Dharma Seva' (service to culture). Highlight the preservation of South Indian temple manuscripts and Vedic Shastras.",
        "**The Link:** Explain that without digital backups, these rare books in temple archives will be lost forever to dust and moisture.",
        "**The Ask:** Request ₹3 Crore to sponsor 30 Lakh pages. Offer to set up dedicated scanning centers at historical temples like Srirangam.",
        "**Handling Doubts:** If he is skeptical about modern AI, explain that AI is only the tool to read the texts; our final goal is pure preservation of Rishi-wisdom."
    ],
    sridhar_vembu: [
        "**Get in Touch:** Message him directly on X (Twitter) or email his Zoho rural office. He is highly accessible for civilizational projects.",
        "**The Hook:** Pitch this as building 'Sovereign Digital Infrastructure' so India does not depend on Western tech giants to read Sanskrit.",
        "**The Link:** Show how we can create scanning hubs in rural India, giving employment to rural youth and training them in Sanskrit and basic coding.",
        "**The Ask:** Request ₹4 Crore to fund 40 Lakh pages, or ask for tech collaboration to host the databases on Zoho servers.",
        "**Handling Doubts:** He will ask about execution speed. Show him a working demo of our scanning pipeline and the rural employment model."
    ],
    tv_mohandas_pai: [
        "**Get in Touch:** Reach out via Aarin Capital or send a direct message on social media (he is highly active online).",
        "**The Hook:** Show how global AI models lack high-quality Sanskrit training data, leading to biased and incorrect explanations of Indian texts.",
        "**The Link:** Explain that high-quality Sanskrit datasets are needed to keep India ahead in the global AI race.",
        "**The Ask:** Request ₹2 Crore to sponsor 20 Lakh pages, and ask him to introduce the team to other tech leaders.",
        "**Handling Doubts:** He moves fast. Keep slides short, show immediate action steps, and focus on high-impact public outreach."
    ],
    sangita_jindal: [
        "**Get in Touch:** Contact through the JSW Foundation art and heritage conservation team.",
        "**The Hook:** Treat digitized manuscripts as 'intellectual monuments'. Compare preserving them to JSW's restoration of temples in Hampi.",
        "**The Link:** Show how digitized pages can be displayed in beautiful virtual museums and art galleries worldwide.",
        "**The Ask:** Request ₹4 Crore to sponsor 40 Lakh pages. Offer to name a digital gallery after her.",
        "**Handling Doubts:** She may worry about quality. Assure her that we use high-resolution color scanners that capture every detail of the original page."
    ],
    gm_rao: [
        "**Get in Touch:** Reach out through the GMR Varalakshmi Foundation or family office trustees in Hyderabad.",
        "**The Hook:** Frame the pitch around preserving sacred texts as a service to the family deity and the nation.",
        "**The Link:** Show how this project will support traditional Sanskrit schools (Gurukuls) by providing students with modern digital careers.",
        "**The Ask:** Request ₹3 Crore to sponsor 30 Lakh pages. Offer to establish a scanning archive named after the GMR family deity.",
        "**Handling Doubts:** He values trust and values. Show how the project is run by transparent, dedicated Sanskrit scholars."
    ],
    birla_family: [
        "**Get in Touch:** Contact through the Aditya Birla Group family office or the Saraswati Samman committee administrators.",
        "**The Hook:** Speak to the long Birla family legacy of funding temples, education, and literary awards.",
        "**The Link:** Explain that Sanskrit is the mother of all modern Indian languages, and saving it benefits all regional literatures.",
        "**The Ask:** Request ₹6 Crore to sponsor 60 Lakh pages. Propose a technical partnership with Birla Institute of Technology (BITS).",
        "**Handling Doubts:** If they ask about management, show a robust corporate-style governance and auditing structure for the funds."
    ],
    bhavish_aggarwal: [
        "**Get in Touch:** Reach out through Krutrim AI developers or direct executive channels at Ola HQ.",
        "**The Hook:** Pitch Sanskrit as the ultimate structured dataset to make Krutrim AI beat OpenAI and Google in Indian contexts.",
        "**The Link:** Explain that Panini's Sanskrit grammar is highly mathematical and perfect for training advanced AI language models.",
        "**The Ask:** Ask for ₹5 Crore or equivalent computing power (GPUs) on Krutrim Cloud to train the Sanskrit LLM.",
        "**Handling Doubts:** He is highly competitive. Focus on how this dataset will give Krutrim a unique advantage over global competitors."
    ],
    ajay_piramal: [
        "**Get in Touch:** Write to the Piramal Foundation trustees or reach out through corporate governance networks.",
        "**The Hook:** Focus on Upanishadic philosophy and Bhagavad Gita texts. Show how ancient wisdom can help guide modern leadership.",
        "**The Link:** Show a prototype of an AI chat tool that gives ethical leadership advice based directly on Sanskrit scriptures.",
        "**The Ask:** Request ₹3 Crore to sponsor 30 Lakh pages of philosophy and leadership texts.",
        "**Handling Doubts:** He studies corporate ethics deeply. Explain how we ensure the AI tool does not misquote or distort the sacred verses."
    ],
    kris_gopalakrishnan: [
        "**Get in Touch:** Connect through the Pratiksha Trust or coordinate with Nandan Nilekani via the AI4Bharat / IIT Madras board.",
        "**The Hook:** Frame Sanskrit digitization as computational archiving of ancient Indian astronomy, mathematics, and linguistics.",
        "**The Link:** Highlight the open-source nature of the corpus, aligning with his support of computing architectures and scientific databases.",
        "**The Ask:** Request ₹5 Crore to sponsor 50 Lakh pages as a co-grant along with Nandan and Sudha Murty.",
        "**Handling Doubts:** Focus on scanning speeds, OCR accuracy, open database schemas, and long-term server durability."
    ],
    anand_mahindra: [
        "**Get in Touch:** Tag him on X (Twitter) with a high-quality video demo, or contact the Mahindra Foundation board.",
        "**The Hook:** Focus on global soft power. Explain how this project puts Indian cultural AI on the global map.",
        "**The Link:** Align the project with global humanities centers (like the Mahindra Humanities Center at Harvard).",
        "**The Ask:** Request ₹3 Crore to sponsor 30 Lakh pages. Propose a 'Mahindra Global Sanskrit AI fellowship'.",
        "**Handling Doubts:** He loves creative and bold ideas. Ensure the pitch deck has stunning visuals and a strong emotional story."
    ],
    shiv_nadar: [
        "**Get in Touch:** Reach out through the Shiv Nadar Foundation directors or Shiv Nadar University computer science head.",
        "**The Hook:** Pitch this as a joint research project combining high-tech computing with classical Indian humanities.",
        "**The Link:** Suggest using Shiv Nadar University students to help write AI algorithms for reading old hand-written scripts.",
        "**The Ask:** Request ₹8 Crore to sponsor 80 Lakh pages. Offer to co-brand the research laboratory.",
        "**Handling Doubts:** If they ask about longevity, show how the digital repository will be hosted permanently at university servers."
    ],
    prathap_reddy: [
        "**Get in Touch:** Contact through the Apollo Hospitals executive board or his family trust managers.",
        "**The Hook:** Focus on Ayurveda and ancient Sanskrit health manuscripts. Pitch this as preserving the roots of Indian medicine.",
        "**The Link:** Explain how AI can search thousands of old pages to find natural cures and healthy lifestyle guidelines.",
        "**The Ask:** Request ₹3 Crore to sponsor 30 Lakh pages of medical and wellness scriptures.",
        "**Handling Doubts:** If he asks about verification, show that we work with certified Ayurvedic doctors to double-check the text translations."
    ],
    adani_family: [
        "**Get in Touch:** Contact through the Adani Foundation leadership in Ahmedabad.",
        "**The Hook:** Pitch this as a grand national infrastructure project—creating the 'Digital Knowledge Wall of India'.",
        "**The Link:** Explain the scale: scanning 4 Crore pages is a massive logistics task. Suggest they fund the scanning hardware and hubs.",
        "**The Ask:** Request ₹10 Crore to sponsor 1 Crore pages and host scanning hubs in remote Indian regions.",
        "**Handling Doubts:** Show them our plan for managing regional scanning hubs, proving we can handle large-scale operations."
    ],
    nandan_nilekani: [
        "**Get in Touch:** Reach out through the EkStep Foundation or the AI4Bharat research team at IIT Madras, coordinating with Kris Gopalakrishnan.",
        "**The Hook:** Pitch this as building 'Sanskrit Digital Public Infrastructure (DPI)' to bootstrap native Indian language models.",
        "**The Link:** Explain that clean Sanskrit datasets are foundational for AI4Bharat to improve translation accuracy across all modern regional languages.",
        "**The Ask:** Request ₹5 Crore to fund 50 Lakh pages. Propose a combined 'Infosys Founders Sanskrit NLP Lab' at IIT Madras.",
        "**Handling Doubts:** Present clear guidelines on open-source dataset licenses, OCR error cleaning pipelines, and API developer accessibility."
    ],
    k_dinesh: [
        "**Get in Touch:** Contact via the Ashraya Hastha Trust. Note: Reference Sudha Murty's Infosys Foundation heritage projects to showcase model validation.",
        "**The Hook:** Pitch the quiet preservation of rare, decaying palm-leaf texts in remote libraries to save them from permanent loss.",
        "**The Link:** Highlight the non-profit, academic research scope of the project, focusing on backing up classical manuscripts.",
        "**The Ask:** Request ₹2 Crore to sponsor 20 Lakh pages as part of the unified Infosys Founders' heritage preservation block.",
        "**Handling Doubts:** He prefers low-profile initiatives. Guarantee that the grant will be handled quietly with zero marketing display."
    ],
    sanjeev_bikhchandani: [
        "**Get in Touch:** Reach out through Ashoka University's founders or directly at the Info Edge corporate office.",
        "**The Hook:** Focus on academic value—giving university scholars clean, searchable Sanskrit texts for historical research.",
        "**The Link:** Show how the AI tool makes Sanskrit books searchable by key ideas, helping students write research papers faster.",
        "**The Ask:** Request ₹3 Crore to sponsor 30 Lakh pages, and propose a Sanskrit research fellowship at Ashoka University.",
        "**Handling Doubts:** He values evidence and facts. Show clear research goals and academic milestones for the next 3 years."
    ],
    murugappa_family: [
        "**Get in Touch:** Reach out through the AMM Foundation or temple trusts in Chennai.",
        "**The Hook:** Focus on South Indian temple history, Agamic texts, and traditional chanting manuscripts.",
        "**The Link:** Explain that these texts contain centuries of temple architecture and rituals that are currently locked in physical libraries.",
        "**The Ask:** Request ₹4 Crore to sponsor 40 Lakh pages. Offer to scan regional temple archives across Tamil Nadu.",
        "**Handling Doubts:** They are very traditional. Reassure them that the physical manuscripts will be handled with utmost respect during scanning."
    ],
    motilal_oswal: [
        "**Get in Touch:** Contact through the Motilal Oswal Foundation directors.",
        "**The Hook:** Focus on Vedic mathematics and ancient Indian finance/governance principles (like Arthashastra) written in Sanskrit.",
        "**The Link:** Explain how digitizing these books will teach young students about India's ancient contribution to math and science.",
        "**The Ask:** Request ₹3 Crore to sponsor 30 Lakh pages. Offer to name the project's mathematics database after them.",
        "**Handling Doubts:** They are practical business leaders. Show them a clear cost-per-page breakdown to prove efficiency."
    ],

    subhash_chandra: [
        "**Get in Touch:** Reach out through the Ekal Vidyalaya national coordinators or Zee media office.",
        "**The Hook:** Pitch the power of popularizing Sanskrit. Show how the database can be used to teach moral stories to village children.",
        "**The Link:** Suggest integration with Ekal Vidyalaya tablet-learning programs so rural children can learn Sanskrit easily.",
        "**The Ask:** Request ₹2 Crore to sponsor 20 Lakh pages, or ask for media slots on Zee networks to raise public awareness.",
        "**Handling Doubts:** If he asks about public appeal, show how we turn dry grammar into fun, interactive quizzes using our AI tool."
    ],
    ravi_pillai: [
        "**Get in Touch:** Contact through the RP Foundation or the Guruvayur Temple advisory committee.",
        "**The Hook:** Pitch this as a sacred duty (Punya) to preserve the words of sages and Sri Krishna.",
        "**The Link:** Focus on Kerala's unique manuscripts, including ancient works on Sanskrit astronomy and ayurveda.",
        "**The Ask:** Request ₹3 Crore to sponsor 30 Lakh pages, and suggest setting up a scan center in Guruvayur.",
        "**Handling Doubts:** He is a major temple donor. Explain how digital preservation is the modern way of writing texts on copper plates."
    ],
    rajinikanth: [
        "**Get in Touch:** Reach out through his close circles or the Rajinikanth Foundation directors in Chennai.",
        "**The Hook:** Speak about 'Babaji' and Himalayan spiritual knowledge. Frame digitization as saving the wisdom of the sages.",
        "**The Link:** Emphasize that digital scans are the modern equivalent of etching sacred scriptures on stone walls.",
        "**The Ask:** Request ₹2 Crore to sponsor 20 Lakh pages. Offer to place scanning hubs near holy Himalayan ashrams.",
        "**Handling Doubts:** He is very simple. Keep the pitch short, focus on the spiritual duty, and avoid dry corporate slides."
    ],
    amitabh_bachchan: [
        "**Get in Touch:** Write to his executive office in Mumbai or connect via literary foundations.",
        "**The Hook:** Appeal to his deep love for classical Sanskrit poetry and traditional epics like Ramayana.",
        "**The Link:** Propose using AI to translate complex Sanskrit grammar into simple, lyrical local poetry.",
        "**The Ask:** Request ₹2 Crore to sponsor 20 Lakh pages. Ask him to narrate selected Sanskrit subhashitas.",
        "**Handling Doubts:** He values precision. Show a working demo of the database with clean OCR outputs."
    ],
    r_vijay_anandh: [
        "**Get in Touch:** Contact through the City Union Bank CSR committee or the corporate headquarters in Kumbakonam.",
        "**The Hook:** Focus on preserving Tamil Nadu's temple manuscripts. Speak about Kumbakonam and Tanjore's rich literary history.",
        "**The Link:** Connect digitization to CUB's CSR pillar of protecting national heritage and historical monuments.",
        "**The Ask:** Request ₹1.5 Crore to sponsor 15 Lakh pages, and offer to name the South Indian temple digitizing project the 'CUB Heritage Digital Archive'.",
        "**Handling Doubts:** Assure him that the project follows strict non-profit guidelines and matches national NEP goals."
    ],
    hema_malini: [
        "**Get in Touch:** Contact through her classical dance school administrators or parliamentary office staff.",
        "**The Hook:** Focus on preserving classical Braj literature and Lord Krishna's lila treatises.",
        "**The Link:** Highlight how digital archives can help young dancers research the original Sanskrit shastras on Natya.",
        "**The Ask:** Request ₹50 Lakh to sponsor 5 Lakh pages, focused on Braj literature.",
        "**Handling Doubts:** Focus on the aesthetics of the digital gallery where the texts will be displayed."
    ],
    akshay_kumar: [
        "**Get in Touch:** Tag him on social media with a demo, or contact the Hari Om Entertainment office.",
        "**The Hook:** Pitch this as high-speed digital action to save decaying national heritage records.",
        "**The Link:** Show him that our OCR engines convert pages in milliseconds (highly efficient).",
        "**The Ask:** Request ₹1 Crore to sponsor 10 Lakh pages.",
        "**Handling Doubts:** He wants to see instant progress. Be ready to start scanning within a week of funding."
    ],
    kangana_ranaut: [
        "**Get in Touch:** Contact her office in Mandi (Himachal Pradesh) or through cultural networks.",
        "**The Hook:** Pitch this as restoring India's civilizational identity and linguistic history.",
        "**The Link:** Show how Sanskrit AI protects our scriptures from misinterpretation by Western researchers.",
        "**The Ask:** Request ₹50 Lakh to sponsor 5 Lakh pages.",
        "**Handling Doubts:** She values bold, nationalistic execution. Focus on how the project aligns with Atmanirbhar Bharat."
    ],
    sonu_sood: [
        "**Get in Touch:** Reach out through the Sood Charity Foundation coordinators.",
        "**The Hook:** Pitch this as a dual-purpose project: cultural conservation and creating digital transcription jobs for youth.",
        "**The Link:** Show how we hire and train underprivileged students in rural towns as scanning operators.",
        "**The Ask:** Request ₹50 Lakh to fund scholar salaries and local digitizing centers.",
        "**Handling Doubts:** Focus on how transparently the money goes directly to scanning salaries."
    ],
    sonal_mansingh: [
        "**Get in Touch:** Write to the CICD office or contact via Sangeet Natak Akademi peers.",
        "**The Hook:** Appeal to her deep knowledge of Upanishads, Natya Shastra, and Gandharva Veda.",
        "**The Link:** Discuss the digitization of Sanskrit performing arts manuals and manuscripts.",
        "**The Ask:** Request ₹25 Lakh to digitize the performing arts category of manuscripts.",
        "**Handling Doubts:** Assure her of high-fidelity scholarly standards for the digital translations."
    ],
    niranjan_hiranandani: [
        "**Get in Touch:** Reach out through Hiranandani schools or township managers in Mumbai.",
        "**The Hook:** Frame the pitch around community values and building beautiful virtual structures for Sanskrit books.",
        "**The Link:** Suggest integrating Sanskrit AI training platforms into Hiranandani's high schools.",
        "**The Ask:** Request ₹1 Crore to sponsor 10 Lakh pages.",
        "**Handling Doubts:** He is business-oriented. Show the long-term educational impact of the project on his townships."
    ],
    azim_premji: [
        "**Get in Touch:** Contact through the Azim Premji Foundation's Bangalore office or university channel partners.",
        "**The Hook:** Frame Sanskrit manuscripts as the missing open-source root layer for all 22 Scheduled Languages of India.",
        "**The Link:** Show how clean Sanskrit datasets directly improve NLP model accuracy for Hindi, Tamil, Kannada, and Telugu — languages of the communities his foundation serves.",
        "**The Ask:** Request ₹8 Crore to sponsor 80 Lakh pages and propose a research fellowship at Azim Premji University.",
        "**Handling Doubts:** Emphasize the non-profit, open-access model and how it aligns with his vision of systemic public infrastructure for education."
    ],
    chandrika_tandon: [
        "**Get in Touch:** Reach out through IIM Ahmedabad's AI school or her Soul Chants Music foundation channels.",
        "**The Hook:** Open with Sanskrit phonetics — demonstrate AI that reconstructs the exact pronunciation of a 2,000-year-old mantra from manuscript notation.",
        "**The Link:** Propose that the manuscript corpus becomes the flagship research dataset for the Krishnamurthy Tandon AI School at IIMA.",
        "**The Ask:** Request ₹5 Crore to fund the phonetics and chanting manuscript category, naming the audio Sanskrit AI module after the Tandon Foundation.",
        "**Handling Doubts:** Show a demo combining AI-generated Sanskrit text-to-speech with scanned manuscript images to make the vision tangible."
    ],
    shashi_kiran_shetty: [
        "**Get in Touch:** Approach via Allcargo CSR team or ISKCON Navi Mumbai temple committee connections.",
        "**The Hook:** Use the logistics analogy — this is a global supply chain from fragile palm leaves to a digital global research network.",
        "**The Link:** Focus on Gaudiya Vaishnava texts: Bhagavatam commentaries, Chaitanya literature, and ISKCON-relevant Sanskrit works.",
        "**The Ask:** Request ₹3 Crore to sponsor 30 Lakh pages, offering to name the Vaishnava literature collection the 'Allcargo Heritage Archive'.",
        "**Handling Doubts:** Highlight how the digitized texts will be shared with ISKCON temples globally — extending his temple project's reach beyond bricks and mortar."
    ],
    rohini_nilekani: [
        "**Get in Touch:** Contact through Rohini Nilekani Philanthropies or Arghyam foundation trustees.",
        "**The Hook:** Frame this as building a Sanskrit Digital Public Good — an open knowledge commons for all of India, echoing her Samaaj-first philosophy.",
        "**The Link:** Propose a joint consortium approach with Nandan Nilekani — Nandan funds the compute infrastructure, Rohini funds the civil society access layer.",
        "**The Ask:** Request ₹5 Crore as co-patron alongside Nandan for a combined 'Nilekani Sanskrit DPI Initiative'.",
        "**Handling Doubts:** Present clear open-access licensing terms and show how rural and urban scholars alike can access the database for free."
    ],
    asha_jadeja_motwani: [
        "**Get in Touch:** Reach out via LinkedIn or through Silicon Valley India networks and Motwani Jadeja Foundation events.",
        "**The Hook:** Pitch as the most unique AI dataset in the world — 4 Crore pages of Sanskrit, the mother of all Indian languages, never before digitized at scale.",
        "**The Link:** Show how Sanskrit NLP is an open research frontier where Indian-origin talent can lead globally — a perfect match for her diaspora innovation mission.",
        "**The Ask:** Request ₹2 Crore and ask her to open doors to 5 more Silicon Valley family offices for co-investment.",
        "**Handling Doubts:** Provide a clear technical roadmap showing how the dataset feeds directly into open-source Indic LLM training pipelines."
    ],
    pp_reddy_meil: [
        "**Get in Touch:** Reach out through MEIL's Hyderabad corporate office or via administrators of the Yadadri Temple Trust.",
        "**The Hook:** Connect the project with MEIL's specialty: building massive physical infrastructure like lift-irrigation systems. Pitch this as the 'intellectual irrigation' pipeline for Sanskrit.",
        "**The Link:** Explain that just like water needs canals, ancient wisdom needs digitized data pipelines to reach modern minds.",
        "**The Ask:** Request ₹5 Crore to sponsor the scanning of all Andhra/Telangana temple manuscript collections.",
        "**Handling Doubts:** Highlight that MEIL's execution speed is legendary, and our team is ready to scale scanning quickly with industrial efficiency."
    ],
    mangal_lodha: [
        "**Get in Touch:** Contact through the Lodha Foundation or Macrotech Developers HQ in Mumbai.",
        "**The Hook:** Challenge him to fund the ultimate 'digital tower' of Indian heritage. He builds physical landmarks; we are building a civilizational landmark.",
        "**The Link:** Just as he builds physical temples in his townships, this AI database is a digital sanctuary for our Shastras.",
        "**The Ask:** Request ₹10 Crore to fund the creation of the 'Lodha Digital Shastra Sanctuary'.",
        "**Handling Doubts:** Address concerns about preservation by showing how our digitized texts are stored across redundant, decentralized servers."
    ],
    kumar_birla: [
        "**Get in Touch:** Coordinate through the Aditya Birla Group corporate affairs office in Mumbai or Birla family foundations.",
        "**The Hook:** Invoke the legacy of 'Birla Mandirs' built across India. Frame this as the 'Digital Birla Mandir' of the 21st century.",
        "**The Link:** Tie this to BITS Pilani's academic prestige, suggesting research partnerships in NLP and machine translation.",
        "**The Ask:** Request ₹10 Crore as a founding grant for the 'Aditya Birla Digital Heritage Initiative'.",
        "**Handling Doubts:** Emphasize the institutional, long-term governance of the non-profit archive to match Birla's high standards of trust."
    ],
    murali_divi: [
        "**Get in Touch:** Coordinate through Divi's Laboratories corporate office in Hyderabad or TTD trust connections.",
        "**The Hook:** Pitch Sanskrit texts as the Active Pharmaceutical Ingredients (APIs) of civilizational wisdom. Draw a parallel to Divi's API synthesis.",
        "**The Link:** Show how AI acts as the refinery that synthesizes raw manuscript scans into clear, actionable knowledge.",
        "**The Ask:** Request ₹5 Crore to digitize medical, botanical, and astronomical Sanskrit manuscripts.",
        "**Handling Doubts:** Reassure him of his low-profile preference: offer complete anonymity or silent patronage status for his contributions."
    ],
    mofatraj_munot: [
        "**Get in Touch:** Contact through the Kalpataru Group Mumbai headquarters or Jain Shvetambara trust administrators.",
        "**The Hook:** Frame this as the 'Kalpataru Knowledge Grid.' Kalpataru transmits power; this database transmits ancient Jain and Vedic wisdom.",
        "**The Link:** Focus on the preservation of ancient Jain Agamas and palm-leaf manuscripts in Western India, preventing cultural blackouts.",
        "**The Ask:** Request ₹3 Crore to fund scanning hubs in Gujarat and Rajasthan.",
        "**Handling Doubts:** Provide details on our non-destructive, cold-light scanning technology designed specifically for fragile palm leaves."
    ],
    gvk_reddy: [
        "**Get in Touch:** Connect through GVK Group's executive office in Hyderabad or through TTD board members.",
        "**The Hook:** Pitch the Sanskrit AI database as the 'intellectual airport' of India. He builds world-class airports; we build world-class knowledge portals.",
        "**The Link:** Highlight how the platform will host treatises on traditional Indian performing arts (Natya Shastra) and temple architecture.",
        "**The Ask:** Request ₹3 Crore to digitize the performing arts and temple architecture manuscripts.",
        "**Handling Doubts:** Assure him that the database will be open-access and free for traditional scholars, priests, and artists globally."
    ],
    ravi_pillai: [
        "**Get in Touch:** Reach out through RP Group's offices in Dubai/Kerala or advisors close to the Guruvayur Temple board.",
        "**The Hook:** Frame the sponsorship as an imperishable, digital crown of knowledge offered to Lord Guruvayurappan.",
        "**The Link:** Focus on scanning palm-leaf manuscripts in Kerala (Tantra Shastra, Yajur Veda traditions) which are decaying due to humidity.",
        "**The Ask:** Request ₹5 Crore to launch the 'Guruvayurappan Sanskrit AI Scanning Hub' in Kerala.",
        "**Handling Doubts:** Demonstrate how the digitized texts will be translated into Malayalam and other regional languages for local access."
    ],
    hm_bangur: [
        "**Get in Touch:** Contact via Shree Cement's Kolkata office or through traditional Marwari charity networks.",
        "**The Hook:** Compare Shree Cement's unbreakable concrete foundations to the unbreakable digital foundation this database provides for Sanskrit.",
        "**The Link:** Align with the family's value of quiet, institutional trusteeship, offering tools to pathashalas they support.",
        "**The Ask:** Request ₹8 Crore to establish the 'Bangur Sanskrit Digital Commons' for Western and Northern India.",
        "**Handling Doubts:** Present a detailed audit of cost per page scanned (less than ₹10/page) to satisfy his strict financial discipline."
    ],
    c_visweswara_rao: [
        "**Get in Touch:** Reach out through Navayuga Engineering's Nellore/Hyderabad corporate offices.",
        "**The Hook:** Frame the project as a massive 'Gnana Yagna' (sacrifice of knowledge). Sponsoring the AI database is the ultimate oblation.",
        "**The Link:** Focus on digitizing rare Shrauta and Grihya Sutra manuscripts detailing ancient Vedic ritual architecture and engineering.",
        "**The Ask:** Request ₹3 Crore to sponsor the Vedic rituals and mantras collection.",
        "**Handling Doubts:** Confirm that traditional priests and scholars will be hired to validate the transcripts, maintaining sacred accuracy."
    ],
    bhadresh_shah: [
        "**Get in Touch:** Contact through AIA Engineering corporate office in Ahmedabad or local Jain/Hindu educational trusts.",
        "**The Hook:** Present the Sanskrit manuscript AI project as a high-precision, industrial-grade data refinement pipeline.",
        "**The Link:** Draw a direct analogy between AIA's wear-resistant grinding technology and our high-accuracy, loss-free OCR text extraction.",
        "**The Ask:** Request a ₹3 Crore grant to fund the Gujarat and Western India manuscript scanning division.",
        "**Handling Doubts:** Highlight that the digitization pipeline uses redundant validation algorithms to guarantee 99.9% textual accuracy."
    ],
    shrinivasa_varakhedi: [
        "**Get in Touch:** Reach out through the Vice Chancellor's Office at Central Sanskrit University, New Delhi, or via computational Sanskrit academic conferences.",
        "**The Hook:** Pitch the project as a major academic collaboration to establish the definitive digital corpus and NLP training pipeline for Sanskrit manuscripts.",
        "**The Link:** Highlight his pioneering work in computational linguistics and show how this AI pipeline scales his lifelong vision of merging Nyaya logic with computer logic.",
        "**The Ask:** Request institutional partnership, academic endorsement, and a joint submission for Ministry of Education digital humanities grants.",
        "**Handling Doubts:** He will ask about linguistic accuracy. Show him our multi-layered validation system combining traditional pandit proofreading with modern transformer-based model correction."
    ],
    baba_ramdev: [
        "**Get in Touch:** Coordinate through the Patanjali Yogpeeth office in Haridwar or via executive trustees of the Patanjali Research Foundation.",
        "**The Hook:** Open with the concept of a 'Swadeshi AI'—an independent Indian cognitive system built directly on top of the original Sanskrit Shastras.",
        "**The Link:** Connect the database to Patanjali's extensive research database of ancient herbal formulations and yoga texts, showing how AI speeds up scientific validation.",
        "**The Ask:** Request ₹5 Crore to sponsor the complete digitization of ancient manuscripts on Ayurveda and Hatha Yoga.",
        "**Handling Doubts:** Ensure that the OCR engines and training models are developed open-source in India, ensuring national digital sovereignty."
    ]
};

contributorsData.forEach(item => {
    item.fallbackImg = placeholderMapping[item.id] || "images/traditional_leader.png";
    item.wikiImg = item.avatarImg;
    if (item.id === "sridhar_vembu") {
        item.localImg = "images/Sridhar_Vembu.jpg";
    } else if (item.id === "sanjeev_bikhchandani") {
        item.localImg = "images/Sanjeev Bikhchandani.jpg";
    } else if (item.id === "motilal_oswal") {
        item.localImg = "images/oswal.jpg";
    } else if (item.id === "gm_rao") {
        item.localImg = "images/g.m.rao.jpg";
    } else if (item.id === "bhavish_aggarwal") {
        item.localImg = "images/bhavish.jpg";
    } else if (item.id === "tv_mohandas_pai") {
        item.localImg = "images/tvmohandaspai.jpg";
    } else if (item.id === "r_vijay_anandh") {
        item.localImg = "images/Vijay Anandh CUB.jpg";
    } else if (item.id === "jupally_rameshwar_rao") {
        item.localImg = "images/Jupally-Rameshwar-Rao.jpg";
    } else {
        item.localImg = "images/" + item.id + ".jpg";
    }
    item.avatarImg = item.localImg;
    item.worthINRCrore = Math.round(item.worthUSD * 8350);
    
    // Bind specific approach playbooks
    item.approachPlaybook = approachPlaybooks[item.id] || [
        "**Get in Touch:** Reach out through standard organizational channels.",
        "**The Hook:** Pitch digital preservation of India's Sanskrit corpus.",
        "**The Link:** Highlight modern access to ancient scriptures.",
        "**The Ask:** Ask for funding sponsorship support to scan decaying pages."
    ];
    
    // Extract clean display INR (removing suffixes like (Family) or (Combined))
    let cleanINR = item.worthINR;
    if (cleanINR.includes("(Family)")) {
        cleanINR = cleanINR.replace("(Family)", "").trim();
    }
    if (cleanINR.includes("(Combined)")) {
        cleanINR = cleanINR.replace("(Combined)", "").trim();
    }
    item.displayINR = cleanINR;
});

// Active State
let chartInstances = {};

// ==================== MULTI-SELECT STATE ====================
const selectedTargets = new Set();

function toggleSelection(id, e) {
    e.stopPropagation(); // don't open modal
    if (selectedTargets.has(id)) {
        selectedTargets.delete(id);
    } else {
        selectedTargets.add(id);
    }
    // Update card border
    const card = document.getElementById(`card-${id}`);
    if (card) {
        if (selectedTargets.has(id)) {
            card.style.outline = "2px solid rgba(212,175,55,0.85)";
            card.style.boxShadow = "0 0 20px rgba(212,175,55,0.25), 0 4px 24px rgba(0,0,0,0.5)";
            card.querySelector(".select-check").style.background = "var(--accent-gold)";
            card.querySelector(".select-check").style.color = "#000";
            card.querySelector(".select-check").textContent = "✓";
        } else {
            card.style.outline = "";
            card.style.boxShadow = "";
            card.querySelector(".select-check").style.background = "rgba(255,255,255,0.07)";
            card.querySelector(".select-check").style.color = "var(--text-muted)";
            card.querySelector(".select-check").textContent = "○";
        }
    }
    updateSelectionKPI();
}

function updateSelectionKPI() {
    const el = document.getElementById("kpi-selected-count");
    const sub = document.getElementById("kpi-selected-sub");
    if (el) el.textContent = `${selectedTargets.size} Selected`;
    if (sub) {
        if (selectedTargets.size === 0) {
            sub.textContent = "Click ○ on cards to select";
        } else {
            const names = [...selectedTargets].map(id => {
                const item = contributorsData.find(c => c.id === id);
                return item ? item.name.split(" ")[0] : id;
            });
            sub.textContent = names.slice(0, 3).join(", ") + (names.length > 3 ? ` +${names.length - 3} more` : "");
        }
    }
}

function selectAllVisible() {
    // Get all currently visible card IDs from the DOM
    const visibleCards = document.querySelectorAll("#grid-content .profile-card");
    const allSelected = [...visibleCards].every(card => {
        const id = card.id.replace("card-", "");
        return selectedTargets.has(id);
    });

    visibleCards.forEach(card => {
        const id = card.id.replace("card-", "");
        if (allSelected) {
            // All already selected → deselect all visible
            selectedTargets.delete(id);
            card.style.outline = "";
            card.style.boxShadow = "";
            const chk = card.querySelector(".select-check");
            if (chk) { chk.style.background = "rgba(255,255,255,0.07)"; chk.style.color = "var(--text-muted)"; chk.textContent = "○"; }
        } else {
            // Select all visible
            selectedTargets.add(id);
            card.style.outline = "2px solid rgba(212,175,55,0.85)";
            card.style.boxShadow = "0 0 20px rgba(212,175,55,0.25), 0 4px 24px rgba(0,0,0,0.5)";
            const chk = card.querySelector(".select-check");
            if (chk) { chk.style.background = "var(--accent-gold)"; chk.style.color = "#000"; chk.textContent = "✓"; }
        }
    });

    // Toggle button label
    const btn = document.getElementById("btn-select-all");
    if (btn) btn.textContent = allSelected ? "✓ Select All" : "✓ All Selected";

    updateSelectionKPI();
}

function clearAllSelections() {
    // Clear all — even across filter views
    selectedTargets.clear();
    document.querySelectorAll("#grid-content .profile-card").forEach(card => {
        card.style.outline = "";
        card.style.boxShadow = "";
        const chk = card.querySelector(".select-check");
        if (chk) { chk.style.background = "rgba(255,255,255,0.07)"; chk.style.color = "var(--text-muted)"; chk.textContent = "○"; }
    });
    const btn = document.getElementById("btn-select-all");
    if (btn) btn.textContent = "✓ Select All";
    updateSelectionKPI();
}

// On Load
document.addEventListener("DOMContentLoaded", () => {
    initApp();
    lucide.createIcons();
});

function initApp() {
    // Setup Switch View Event Listeners
    document.querySelectorAll(".btn-toggle").forEach(btn => {
        btn.addEventListener("click", (e) => {
            const targetView = e.currentTarget.dataset.view;
            switchView(targetView);
        });
    });

    // Dashboard Render & Logic
    renderDashboard();
    setupDashboardFilters();

    // Sandbox Sliders Initialization
    initSandbox();

    // Default View
    switchView("dashboard");
}

// Render view swapping
function switchView(viewName) {
    document.querySelectorAll(".btn-toggle").forEach(btn => {
        if (btn.dataset.view === viewName) {
            btn.classList.add("active");
        } else {
            btn.classList.remove("active");
        }
    });

    document.querySelectorAll(".view-section").forEach(sec => {
        if (sec.id === `${viewName}-view`) {
            sec.classList.add("active");
        } else {
            sec.classList.remove("active");
        }
    });

    // Specific View Init
    if (viewName === "analytics") {
        setTimeout(() => { initSandbox(); initAnalyticsCharts(); }, 100);
    } else if (viewName === "playbook") {
        setTimeout(initPlaybookView, 100);
    }
}

function prevSlide() {
    if (currentSlideIndex > 0) {
        currentSlideIndex--;
        updateSlideControls();
    }
}


// ==================== DASHBOARD GRID LOGIC ====================
function renderDashboard() {
    const grid = document.getElementById("grid-content");
    grid.innerHTML = ""; // Clear

    const searchQuery = document.getElementById("search-input").value.toLowerCase();
    const activeCategory = document.querySelector(".filter-tab.active").dataset.category;
    const sortBy = document.getElementById("sort-select").value;

    // Filter
    let filteredData = contributorsData.filter(item => {
        const matchesSearch = item.name.toLowerCase().includes(searchQuery) || 
                              item.title.toLowerCase().includes(searchQuery) ||
                              item.contributions.toLowerCase().includes(searchQuery);
        
        const matchesCategory = activeCategory === "all" ? item.category !== "Low Probability" : item.category === activeCategory;
        
        return matchesSearch && matchesCategory;
    });

    // Sort
    filteredData.sort((a, b) => {
        if (sortBy === "worth-desc") return b.worthUSD - a.worthUSD;
        if (sortBy === "worth-asc") return a.worthUSD - b.worthUSD;
        if (sortBy === "spirit-desc") return b.spiritualScore - a.spiritualScore;
        if (sortBy === "prob-desc") return b.techScore - a.techScore;
        if (sortBy === "name-asc") return a.name.localeCompare(b.name);
        return 0;
    });

    // Populate
    filteredData.forEach(item => {
        const card = document.createElement("div");
        card.className = "profile-card";
        card.setAttribute("id", `card-${item.id}`);

        // Apply selection state if already selected
        const isSelected = selectedTargets.has(item.id);
        if (isSelected) {
            card.style.outline = "2px solid rgba(212,175,55,0.85)";
            card.style.boxShadow = "0 0 20px rgba(212,175,55,0.25), 0 4px 24px rgba(0,0,0,0.5)";
        }

        const checkBg  = isSelected ? "var(--accent-gold)" : "rgba(255,255,255,0.07)";
        const checkClr = isSelected ? "#000" : "var(--text-muted)";
        const checkTxt = isSelected ? "✓" : "○";

        card.innerHTML = `
            <div style="display: flex; flex-direction: column; height: 100%; justify-content: space-between; position: relative;">

                <!-- SELECT CHECKBOX (top-left) -->
                <button class="select-check" onclick="toggleSelection('${item.id}', event)" title="Select this target"
                    style="position: absolute; top: 6px; left: 6px; z-index: 10;
                           width: 28px; height: 28px; border-radius: 50%;
                           background: ${checkBg}; color: ${checkClr};
                           border: 1.5px solid rgba(212,175,55,0.4);
                           font-size: 0.85rem; font-weight: 700; cursor: pointer;
                           display: flex; align-items: center; justify-content: center;
                           transition: all 0.2s ease; backdrop-filter: blur(4px);">
                    ${checkTxt}
                </button>

                <!-- CARD BODY (opens modal) -->
                <div onclick="showDetailModal('${item.id}')" style="cursor: pointer;">
                    <img src="${item.localImg}" onerror="if(this.dataset.fallback === 'true') { this.onerror=null; this.src='${item.fallbackImg}'; } else { this.dataset.fallback='true'; this.src='${item.wikiImg}'; }" referrerpolicy="no-referrer"
                        style="width: 100%; height: 160px; border-radius: 12px; object-fit: cover; border: 1px solid var(--border-color); box-shadow: 0 4px 15px rgba(0,0,0,0.4); margin-bottom: 1rem; transition: var(--transition-smooth);"
                        alt="${item.name}">

                    <div style="display: flex; justify-content: space-between; align-items: flex-start; margin-bottom: 0.5rem; gap: 0.5rem;">
                        <h3 style="font-size: 1.3rem; font-weight: 700; color: #fff; margin: 0; line-height: 1.2;">${item.name}</h3>
                        <span style="font-size: 0.75rem; color: var(--accent-gold); font-weight: 700; white-space: nowrap; border: 1px solid rgba(212,175,55,0.3); padding: 0.2rem 0.5rem; border-radius: 6px; background: rgba(212,175,55,0.05); text-transform: uppercase;">₹${item.displayINR}</span>
                    </div>

                    <div style="font-size: 0.8rem; color: var(--text-secondary); line-height: 1.4; margin-bottom: 1rem; min-height: 38px; font-weight: 500;">
                        ${item.title}
                    </div>
                </div>

                <div class="card-stats-row" style="margin-bottom: 0; padding-top: 0.8rem; border-top: 1px solid rgba(255,255,255,0.05); display: flex;">
                    <div class="card-stat" style="border-right: 1px solid rgba(255,255,255,0.05); flex: 1; text-align: center;">
                        <div class="card-stat-lbl" style="font-size: 0.7rem; color: var(--text-muted); text-transform: uppercase;">Affinity</div>
                        <div class="card-stat-val" style="color: var(--color-spiritual); font-size: 1.1rem; font-weight: 700;">${item.spiritualScore}/10</div>
                    </div>
                    <div class="card-stat" style="flex: 1; text-align: center;">
                        <div class="card-stat-lbl" style="font-size: 0.7rem; color: var(--text-muted); text-transform: uppercase;">Probability</div>
                        <div class="card-stat-val" style="color: var(--color-tech); font-size: 1.1rem; font-weight: 700;">${item.techScore * 10}%</div>
                    </div>
                </div>
            </div>
        `;
        grid.appendChild(card);
    });

    if (filteredData.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 3rem; color: var(--text-muted); border: 1px dashed var(--border-color); border-radius:12px;">
                <i data-lucide="info" style="width:40px; height:40px; margin: 0 auto 1rem; stroke: var(--text-muted);"></i>
                <p>No matching contributors found. Try adjusting your search query or filters.</p>
            </div>
        `;
        lucide.createIcons();
    }
}

function setupDashboardFilters() {
    // Search input typing
    document.getElementById("search-input").addEventListener("input", renderDashboard);

    // Filter tab clicks
    document.querySelectorAll(".filter-tab").forEach(tab => {
        tab.addEventListener("click", (e) => {
            document.querySelectorAll(".filter-tab").forEach(t => t.classList.remove("active"));
            e.currentTarget.classList.add("active");
            renderDashboard();
        });
    });

    // Sort select change
    document.getElementById("sort-select").addEventListener("change", renderDashboard);
}

// ==================== PROFILE MODAL LOGIC ====================
function showDetailModal(id) {
    const item = contributorsData.find(c => c.id === id);
    if (!item) return;

    const overlay = document.getElementById("modal-overlay");
    const container = document.getElementById("modal-container");

    const initials = item.name.split(" ").map(n => n[0]).join("").substring(0, 2);

    container.innerHTML = `
        <div class="modal-profile-header">
            <div class="modal-profile-info">
                <img src="${item.localImg}" onerror="if(this.dataset.fallback === 'true') { this.onerror=null; this.src='${item.fallbackImg}'; } else { this.dataset.fallback='true'; this.src='${item.wikiImg}'; }" referrerpolicy="no-referrer" class="modal-profile-avatar" alt="${item.name}">
                <div>
                    <h2 class="modal-profile-name">${item.name}</h2>
                    <p class="modal-profile-title">${item.title}</p>
                </div>
            </div>
        </div>

        <div class="modal-grid">
            <div>
                <h3 style="color: var(--accent-gold); margin-bottom: 1rem; border-bottom:1px solid rgba(255,255,255,0.05); padding-bottom:0.4rem;">Financial Profile</h3>
                <table style="width:100%; border-collapse: collapse; font-size:0.9rem;">
                    <tr style="border-bottom:1px solid rgba(255,255,255,0.03);">
                        <td style="padding: 0.6rem 0; color:var(--text-secondary);">Net Worth (INR)</td>
                        <td style="padding: 0.6rem 0; font-weight:700; text-align:right; color:var(--accent-gold);">₹${item.worthINR}</td>
                    </tr>
                    <tr style="border-bottom:1px solid rgba(255,255,255,0.03);">
                        <td style="padding: 0.6rem 0; color:var(--text-secondary);">Net Worth (USD equivalent)</td>
                        <td style="padding: 0.6rem 0; font-weight:700; text-align:right; color:var(--text-secondary);">$${item.worthUSD} Billion</td>
                    </tr>
                    <tr style="border-bottom:1px solid rgba(255,255,255,0.03);">
                        <td style="padding: 0.6rem 0; color:var(--text-secondary);">Primary Foundation</td>
                        <td style="padding: 0.6rem 0; font-weight:700; text-align:right; color: var(--color-tech);">${item.foundation}</td>
                    </tr>
                    <tr>
                        <td style="padding: 0.6rem 0; color:var(--text-secondary);">Target Sponsorship Page Share</td>
                        <td style="padding: 0.6rem 0; font-weight:700; text-align:right; color:var(--accent-saffron);">${item.pagesTarget}</td>
                    </tr>
                </table>

                <h3 style="color: var(--accent-gold); margin-top: 1.5rem; margin-bottom: 1rem; border-bottom:1px solid rgba(255,255,255,0.05); padding-bottom:0.4rem;">Core Philanthropy & Focus</h3>
                <p style="font-size:0.9rem; color:var(--text-secondary); line-height:1.6;">
                    ${item.contributions.replace(/\*\*(.*?)\*\*/g, '<strong style="color:var(--accent-gold); font-weight:600;">$1</strong>')}
                </p>
            </div>
            
            <div>
                <h3 style="color: var(--accent-gold); margin-bottom: 1rem; border-bottom:1px solid rgba(255,255,255,0.05); padding-bottom:0.4rem;">Civilizational Vetting</h3>
                
                <div style="background:rgba(255,255,255,0.02); padding: 1.2rem; border-radius:12px; border:1px solid rgba(255,255,255,0.05); margin-bottom: 1rem;">
                    <div style="display:flex; justify-content:space-between; margin-bottom: 0.5rem; font-size:0.85rem; font-weight:600;">
                        <span>Spiritual Affinity & Vibe</span>
                        <span style="color:var(--color-spiritual)">${item.spiritualScore}/10</span>
                    </div>
                    <p style="font-size:0.8rem; color:var(--text-secondary); line-height:1.4; margin-bottom:0.8rem;">
                        ${item.spiritualVibe}
                    </p>
                    <div style="border-top: 1px solid rgba(255,255,255,0.05); padding-top: 0.8rem; margin-top: 0.8rem;">
                        <span style="font-size:0.75rem; color:var(--accent-gold); font-weight:600; display:block; margin-bottom:0.3rem; text-transform:uppercase; letter-spacing:0.5px;">Spiritual Path & Lineage</span>
                        <p style="font-size:0.8rem; color:var(--text-secondary); line-height:1.4; margin:0;">
                            ${item.spiritualPath.replace(/\*\*(.*?)\*\*/g, '<strong style="color:var(--accent-gold); font-weight:600;">$1</strong>')}
                        </p>
                    </div>
                </div>
                
                <div style="background:rgba(255,255,255,0.02); padding: 1.2rem; border-radius:12px; border:1px solid rgba(255,255,255,0.05);">
                    <div style="display:flex; justify-content:space-between; margin-bottom: 0.5rem; font-size:0.85rem; font-weight:600;">
                        <span>Funding Probability</span>
                        <span style="color:var(--color-tech)">${item.techScore * 10}%</span>
                    </div>
                    <p style="font-size:0.8rem; color:var(--text-secondary); line-height:1.4;">
                        <strong>Strategic Alignment:</strong> Evaluated based on historical philanthropy, cultural inclination, and capability to absorb massive funding asks.
                    </p>
                </div>
            </div>
        </div>

        <div>
            <h3 style="color: var(--accent-gold); margin-bottom: 1.2rem; border-bottom:1px solid rgba(255,255,255,0.05); padding-bottom:0.4rem;">Step-by-Step Approach Playbook</h3>
            
            <h4 style="color: var(--accent-gold); margin-bottom: 0.8rem; font-size: 0.95rem; font-family:'Marcellus', serif;">Meeting Steps</h4>
            <ul style="list-style-type: none; padding-left: 0; display: flex; flex-direction: column; gap: 0.9rem; margin-bottom: 2rem;">
                ${item.approachPlaybook.map((step, idx) => `
                    <li style="font-size:0.88rem; color:var(--text-secondary); line-height: 1.5; display: flex; gap: 12px; align-items: flex-start;">
                        <span style="display: inline-flex; align-items: center; justify-content: center; background: var(--accent-gold); color: var(--bg-primary); width: 22px; height: 22px; border-radius: 50%; font-size: 0.75rem; font-weight: bold; flex-shrink: 0; margin-top: 2px;">${idx + 1}</span>
                        <span>${step.replace(/\*\*(.*?)\*\*/g, '<strong style="color:var(--accent-gold); font-weight:600;">$1</strong>')}</span>
                    </li>
                `).join("")}
            </ul>

            <h4 style="color: var(--accent-saffron); margin-bottom: 0.8rem; font-size: 0.95rem; font-family:'Marcellus', serif;">Unique Pitch Highlights</h4>
            <ul style="list-style-type: none; padding-left: 0; display: flex; flex-direction: column; gap: 0.8rem;">
                ${item.strategy.map((strat, idx) => `
                    <li style="font-size:0.85rem; color:var(--text-secondary); line-height: 1.5; display: flex; gap: 12px; align-items: flex-start; background: rgba(255,255,255,0.01); border-left: 3px solid var(--accent-saffron); padding: 0.5rem 0.8rem; border-radius: 0 8px 8px 0;">
                        <span style="color: var(--accent-saffron); font-weight: bold; font-size: 0.8rem; flex-shrink: 0; text-transform: uppercase;">Angle ${idx + 1}:</span>
                        <span>${strat.replace(/\*\*(.*?)\*\*/g, '<strong style="color:var(--accent-gold); font-weight:600;">$1</strong>')}</span>
                    </li>
                `).join("")}
            </ul>
        </div>
    `;

    overlay.classList.add("active");

    // Close click handlers
    document.getElementById("modal-close").addEventListener("click", () => {
        overlay.classList.remove("active");
    });

    overlay.addEventListener("click", (e) => {
        if (e.target === overlay) {
            overlay.classList.remove("active");
        }
    });
}

// ==================== INTERACTIVE SANDBOX LOGIC ====================
let userSelections = {};

function initSandbox() {
    const container = document.getElementById("sandbox-sliders");
    container.innerHTML = "";
    userSelections = {}; // Reset

    // Only show selected contributors
    const selectedItems = contributorsData.filter(item => selectedTargets.has(item.id));

    // Empty state — nobody selected yet
    if (selectedItems.length === 0) {
        container.innerHTML = `
            <div style="grid-column:1/-1; text-align:center; padding: 2.5rem 1rem;
                        border: 1px dashed rgba(212,175,55,0.25); border-radius: 12px;
                        color: var(--text-muted);">
                <div style="font-size: 2rem; margin-bottom: 0.75rem;">☑️</div>
                <div style="font-size: 1rem; font-weight: 600; color: var(--accent-gold); margin-bottom: 0.4rem;">
                    No targets selected
                </div>
                <div style="font-size: 0.85rem; line-height: 1.6;">
                    Go to the <strong style="color:#fff;">Dashboard</strong> tab and click the
                    <strong style="color:var(--accent-gold);">○ circle</strong> on contributor cards
                    to add them to this pitch sandbox.
                </div>
            </div>
        `;
        updateSandboxTotals();
        return;
    }

    // Render sliders only for selected contributors — default worth divided by 1 Lakh
    selectedItems.forEach(item => {
        // worthINRCrore is in Crores. Worth in Rupees = worthINRCrore * 10^7.
        // Divided by 1 Lakh (10^5) = worthINRCrore * 100 Rupees.
        // In Crores, this default value is (worthINRCrore * 100) / 10^7 = worthINRCrore / 100000 Crores.
        let baseTarget = parseFloat((item.worthINRCrore / 100000).toFixed(2));
        if (baseTarget < 0.01) {
            baseTarget = 0.01; // Minimum default of ₹1 Lakh (0.01 Cr)
        }

        userSelections[item.id] = baseTarget;

        const maxVal = Math.max(15, Math.ceil(baseTarget * 1.5));
        const initialLabel = baseTarget === 0 ? "Unfunded"
                           : baseTarget < 1 ? `₹${Math.round(baseTarget * 100)} L`
                           : `₹${baseTarget.toFixed(2)} Cr`;

        const row = document.createElement("div");
        row.className = "sandbox-slider-row";
        row.innerHTML = `
            <div class="slider-row-header" style="display:flex; align-items:center; gap:0.75rem;">
                <img src="${item.localImg}"
                    onerror="if(this.dataset.fallback==='true'){this.onerror=null;this.src='${item.fallbackImg}';}else{this.dataset.fallback='true';this.src='${item.wikiImg}';}"
                    referrerpolicy="no-referrer"
                    style="width:32px;height:32px;border-radius:6px;object-fit:cover;border:1px solid var(--border-color);flex-shrink:0;">
                <span class="slider-lbl" style="flex:1;">${item.name}</span>
                <span class="slider-val" id="val-${item.id}" style="min-width:90px;text-align:right;font-weight:700;color:var(--accent-gold);">${initialLabel}</span>
            </div>
            <input type="range" class="slider-input" id="slider-${item.id}" min="0" max="${maxVal}" step="0.01" value="${baseTarget}">
        `;
        container.appendChild(row);

        row.querySelector("input").addEventListener("input", (e) => {
            const val = parseFloat(e.target.value);
            userSelections[item.id] = val;
            const label = val === 0 ? "Unfunded"
                        : val < 1   ? `₹${Math.round(val * 100)} L`
                        : `₹${val.toFixed(2)} Cr`;
            document.getElementById(`val-${item.id}`).innerText = label;
            updateSandboxTotals();
        });
    });

    updateSandboxTotals();
}

function updateSandboxTotals() {
    let totalCrores = 0;
    Object.keys(userSelections).forEach(key => {
        totalCrores += userSelections[key];
    });

    // Target is ₹400 Crore
    const targetCrores = 400.0;
    
    // Page equivalent at ₹10 per page (₹1 Crore = 10 Lakh Pages)
    const totalPages = totalCrores * 1000000;
    
    let formattedPages = "";
    if (totalPages >= 10000000) {
        formattedPages = `${(totalPages / 10000000).toFixed(2)} Crore Pages`;
    } else {
        formattedPages = `${(totalPages / 100000).toFixed(0)} Lakh Pages`;
    }

    const totalFundingEl = document.getElementById("sandbox-total-funding");
    const totalPagesEl = document.getElementById("sandbox-total-pages");
    
    if (totalFundingEl) totalFundingEl.innerText = `₹${totalCrores.toFixed(1)} Cr`;
    if (totalPagesEl) totalPagesEl.innerText = `${formattedPages} Equivalent`;
    
    // Update chart if exists
    if (chartInstances['sandbox-doughnut']) {
        const remaining = Math.max(0, targetCrores - totalCrores);
        
        chartInstances['sandbox-doughnut'].data.datasets[0].data = [totalCrores, remaining];
        chartInstances['sandbox-doughnut'].update();
        
        // Update center text inside KPI card
        const kpiPages = document.getElementById("kpi-pages-count");
        const kpiBudget = document.getElementById("kpi-budget-count");
        
        if (kpiPages) kpiPages.innerText = `₹${totalCrores.toFixed(1)} Cr`;
        if (kpiBudget) kpiBudget.innerText = `Out of ₹400 Cr Goal (${formattedPages} Eq.)`;
    }
}


// ==================== ANALYTICS CHARTS LOGIC ====================
function initAnalyticsCharts() {
    // 1. Net Worth Chart (Top 10)
    const netWorthCtx = document.getElementById("networth-chart").getContext("2d");
    if (chartInstances['networth-bar']) chartInstances['networth-bar'].destroy();

    const top10Worth = contributorsData.filter(i => i.category !== "Low Probability")
        .sort((a,b) => b.worthINRCrore - a.worthINRCrore)
        .slice(0, 10);

    chartInstances['networth-bar'] = new Chart(netWorthCtx, {
        type: 'bar',
        data: {
            labels: top10Worth.map(i => i.name),
            datasets: [{
                label: 'Net Worth (INR Thousand Crores)',
                data: top10Worth.map(i => Number((i.worthINRCrore / 1000).toFixed(1))),
                backgroundColor: 'rgba(212, 175, 55, 0.6)',
                borderColor: 'rgba(212, 175, 55, 1)',
                borderWidth: 1.5,
                borderRadius: 8
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: { display: false },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const val = context.raw;
                            const usd = top10Worth[context.dataIndex].worthUSD;
                            return ` Worth: ₹${val}k Cr ($${usd}B)`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: '#a0aec0' }
                },
                x: {
                    grid: { display: false },
                    ticks: { color: '#a0aec0', maxRotation: 45, minRotation: 45 }
                }
            }
        }
    });

    // 2. Alignment Matrix (Scatter plot)
    const matrixCtx = document.getElementById("matrix-chart").getContext("2d");
    if (chartInstances['matrix-scatter']) chartInstances['matrix-scatter'].destroy();

    // Map each category to colors
    const colors = {
        "Tech & AI Leaders": "rgba(0, 210, 255, 0.85)",
        "Traditional & Culturally Deep": "rgba(255, 159, 67, 0.85)",
        "Mega Philanthropists & Heritage Patrons": "rgba(46, 204, 113, 0.85)"
    };

    const scatterData = contributorsData.filter(item => item.category !== "Low Probability").map(item => {
        return {
            x: item.spiritualScore,
            y: item.techScore * 10,
            name: item.name,
            worth: item.worthUSD,
            inr: item.worthINR,
            category: item.category
        };
    });

    chartInstances['matrix-scatter'] = new Chart(matrixCtx, {
        type: 'scatter',
        data: {
            datasets: Object.keys(colors).map(catName => {
                return {
                    label: catName,
                    data: scatterData.filter(d => d.category === catName),
                    backgroundColor: colors[catName],
                    pointRadius: 10,
                    pointHoverRadius: 12
                };
            })
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: { color: '#a0aec0', boxWidth: 12 }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const p = context.raw;
                            const cleanINR = p.inr.replace(" (Family)", "").replace(" (Combined)", "");
                            return `${p.name} (Worth: ₹${cleanINR} / $${p.worth}B) [Affinity: ${p.x}/10, Probability: ${p.y}%]`;
                        }
                    }
                }
            },
            scales: {
                x: {
                    title: { display: true, text: 'Spiritual / Dharma Affinity Score', color: '#a0aec0' },
                    min: 4,
                    max: 11,
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: { color: '#a0aec0', stepSize: 1 }
                },
                y: {
                    title: { display: true, text: 'Funding Probability (%)', color: '#a0aec0' },
                    min: 40,
                    max: 110,
                    grid: { color: 'rgba(255, 255, 255, 0.05)' },
                    ticks: {
                        color: '#a0aec0',
                        stepSize: 10,
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                }
            }
        }
    });

    // 3. Goal Doughnut Chart (Sandbox Linked)
    const goalCtx = document.getElementById("goal-chart").getContext("2d");
    if (chartInstances['sandbox-doughnut']) chartInstances['sandbox-doughnut'].destroy();

    // Sum secured funding from selections (which are in Crores)
    let totalCrores = 0;
    Object.keys(userSelections).forEach(key => {
        totalCrores += userSelections[key];
    });
    const targetCrores = 400.0;
    const remainingCrores = Math.max(0, targetCrores - totalCrores);

    chartInstances['sandbox-doughnut'] = new Chart(goalCtx, {
        type: 'doughnut',
        data: {
            labels: ['Secured Funding', 'Remaining Gap'],
            datasets: [{
                data: [totalCrores, remainingCrores],
                backgroundColor: [
                    'rgba(212, 175, 55, 0.8)',
                    'rgba(255, 255, 255, 0.05)'
                ],
                borderColor: [
                    'rgba(212, 175, 55, 1)',
                    'rgba(255, 255, 255, 0.1)'
                ],
                borderWidth: 1
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            cutout: '75%',
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: { color: '#a0aec0', padding: 15 }
                }
            }
        }
    });

    // Initial load KPI numbers
    updateSandboxTotals();
}

// ==================== MEETING PLAYBOOK LOGIC ====================
function initPlaybookView() {
    const select = document.getElementById("playbook-target-select");
    if (!select) return;
    
    // Only populate if not already populated
    if (select.children.length === 0) {
        const sortedContributors = contributorsData.filter(i => i.category !== "Low Probability").sort((a, b) => a.name.localeCompare(b.name));
        
        sortedContributors.forEach(item => {
            const opt = document.createElement("option");
            opt.value = item.id;
            opt.textContent = `${item.name} (${item.category.split(" ")[0]})`;
            select.appendChild(opt);
        });
        
        select.addEventListener("change", (e) => {
            renderPlaybookTargetSteps(e.target.value);
        });
    }
    
    // Render the default selected target
    renderPlaybookTargetSteps(select.value || contributorsData[0].id);
    
    // Refresh icons
    lucide.createIcons();
}

function renderPlaybookTargetSteps(id) {
    const item = contributorsData.find(c => c.id === id);
    if (!item) return;
    
    const container = document.getElementById("playbook-steps-display");
    container.innerHTML = `
        <div class="playbook-target-header">
            <img src="${item.localImg}" onerror="if(this.dataset.fallback === 'true') { this.onerror=null; this.src='${item.fallbackImg}'; } else { this.dataset.fallback='true'; this.src='${item.wikiImg}'; }" referrerpolicy="no-referrer" class="playbook-target-avatar" alt="${item.name}">
            <div>
                <h4 class="playbook-target-name">${item.name}</h4>
                <p class="playbook-target-title">${item.title}</p>
            </div>
        </div>
        
        <h5 style="color: var(--accent-gold); margin-top: 0; margin-bottom: 0.8rem; font-size: 0.9rem; font-family:'Marcellus', serif;">Meeting Steps</h5>
        <ul style="list-style-type: none; padding-left: 0; display: flex; flex-direction: column; gap: 1rem; margin-bottom: 2rem;">
            ${item.approachPlaybook.map((step, idx) => `
                <li style="font-size:0.85rem; color:var(--text-secondary); line-height: 1.5; display: flex; gap: 12px; align-items: flex-start;">
                    <span style="display: inline-flex; align-items: center; justify-content: center; background: var(--accent-gold); color: var(--bg-primary); width: 20px; height: 20px; border-radius: 50%; font-size: 0.7rem; font-weight: bold; flex-shrink: 0; margin-top: 2px;">${idx + 1}</span>
                    <span>${step.replace(/\*\frac/g, '').replace(/\*\*(.*?)\*\*/g, '<strong style="color:var(--accent-gold); font-weight:600;">$1</strong>')}</span>
                </li>
            `).join("")}
        </ul>
        
        <h5 style="color: var(--accent-saffron); margin-top: 0; margin-bottom: 0.8rem; font-size: 0.9rem; font-family:'Marcellus', serif;">Unique Pitch Highlights</h5>
        <ul style="list-style-type: none; padding-left: 0; display: flex; flex-direction: column; gap: 0.8rem;">
            ${item.strategy.map((strat, idx) => `
                <li style="font-size:0.82rem; color:var(--text-secondary); line-height: 1.45; display: flex; gap: 10px; align-items: flex-start; background: rgba(255,255,255,0.01); border-left: 3px solid var(--accent-saffron); padding: 0.4rem 0.6rem; border-radius: 0 6px 6px 0;">
                    <span style="color: var(--accent-saffron); font-weight: bold; font-size: 0.75rem; flex-shrink: 0; text-transform: uppercase;">Angle ${idx + 1}:</span>
                    <span>${strat.replace(/\*\*(.*?)\*\*/g, '<strong style="color:var(--accent-gold); font-weight:600;">$1</strong>')}</span>
                </li>
            `).join("")}
        </ul>
    `;
}
