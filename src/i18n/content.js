// Traductions du contenu de portfolio.js (le français reste la langue de base).
// Même structure que portfolio.js : on ne met ici que les champs à traduire.
// Les tableaux doivent garder le même ordre que dans portfolio.js.

export const content = {
  en: {
    seo: {
      title: 'Randriamahafaly Safidy Thierry — Full Stack & Mobile Developer',
      description:
        'Portfolio of Randriamahafaly Safidy Thierry, software engineering student and Full Stack & Mobile developer. Discover my projects, skills and background.',
    },
    personal: {
      title: 'Full Stack & Mobile Developer',
      tagline: 'I build modern, fast and intuitive web and mobile applications.',
      description:
        'A student in Software Engineering and Mobile Application Development, I build robust web and mobile solutions, from the back end to the user interface. Curious and rigorous, I enjoy turning ideas into real products, and I am also involved in cybersecurity, youth work and technical project management.',
      location: 'Fandriana, Madagascar',
      quote: 'There is no problem without a solution.',
    },
    stats: [{ label: 'Deployed projects' }, { label: 'Technologies mastered' }, { label: 'Projects in progress' }],
    about: {
      specialty: 'Full Stack (web) development and mobile application development with Flutter.',
      approach:
        'Methodical and curious: I start every project with a clear analysis of the need before coding, making sure the code is clean, tested and maintainable.',
      goals:
        'Strengthen my expertise in software engineering and cybersecurity, and contribute to ambitious projects, from web to mobile.',
      passion:
        'Solving real problems with code — true to my motto: “There is no problem without a solution.”',
    },
    skills: [
      {
        category: 'Frontend',
        items: [
          { description: 'Semantic structure of web pages' },
          { description: 'Styling and responsive design' },
          { description: 'Client-side logic and interactivity' },
          { description: 'Modern, reactive user interfaces' },
          { description: 'Structured front-end framework in TypeScript' },
          { description: 'Utility-first CSS framework' },
        ],
      },
      {
        category: 'Backend',
        items: [
          { description: 'Server-side backend development' },
          { description: 'Robust and elegant PHP framework' },
          { description: 'Object-oriented programming and robust applications' },
          { description: 'High-performance programming and algorithms' },
        ],
      },
      {
        category: 'Mobile',
        items: [
          { description: 'Cross-platform mobile applications' },
          { description: 'Official IDE for building Android applications' },
        ],
      },
      {
        category: 'Databases',
        items: [
          { description: 'Relational database management system' },
          { description: 'Advanced relational database' },
          { description: 'Lightweight embedded database' },
        ],
      },
      {
        category: 'Tools',
        items: [
          { description: 'Code version control' },
          { description: 'Code hosting and collaboration' },
          { description: 'Main code editor' },
        ],
      },
    ],
    projects: [
      {
        description:
          'Tourism website for the Menabe region (Madagascar): destinations, tours, activities, interactive map and booking request.',
        details:
          'Menabe Travel is a tourism website dedicated to western Madagascar — baobabs, dry forest, mangroves and coastal villages. It offers destinations, tours, activities and events, with search and filters, a gallery, an interactive map, quote requests and customer accounts. An administration area lets the catalogue be managed. Designed Android-first, installable like an app (PWA) and available in French, English and Malagasy. Deployed on Vercel.',
        features: [
          'Destinations, tours, activities and events with search and filters',
          'Interactive map and photo gallery',
          'Quote and booking requests, with request tracking',
          'Customer accounts and an administration area (catalogue, messages)',
          'Installable app (PWA), designed Android-first',
          'French, English and Malagasy, light / dark mode',
        ],
      },
      {
        title: 'ISSTM — Institutional website',
        description:
          'Official website of the Higher Institute of Science and Technology of Mahajanga: presentation, news, gallery and registration.',
        details:
          'Online institutional website of ISSTM (Mahajanga), presenting the institute, student life, news, the photo gallery and the registration procedure, with a contact form. It offers search, a light/dark mode and a language choice.',
        features: [
          'Institute, Student life, News and Gallery pages',
          'Online registration and contact page',
          'Site search',
          'Light / dark mode and language choice',
          'Responsive interface',
        ],
      },
      {
        description:
          'Private and secure file storage web application: upload, organise and share documents.',
        details:
          'SafeBox is a personal file storage web application built with Next.js and Supabase (authentication, PostgreSQL database and storage). Each user uploads documents, images, videos and music, organises them and finds them again from all their devices. Files are private by default and only shared through a link created by the user. Deployed on Vercel.',
        features: [
          'Sign-up, login and password reset',
          'Drag-and-drop upload (50 MB maximum), sorted into documents, images, videos and music',
          'Favourites, trash and secure sharing links',
          'Friends, groups and messaging between users',
          'Administrator area: users, files and shares',
          'Light / dark theme and an interface adapted to every screen',
        ],
      },
      {
        description:
          'Social web application: connect, communicate and share, in French, English and Malagasy.',
        details:
          'LiveConnex is a web application built with Next.js, designed to connect people, communicate and share ("Connect. Communicate. Share."). It offers sign-up, login and password recovery, an FR / EN / MG language choice, and can be installed on a phone like an app. Deployed on Vercel.',
        features: [
          'Sign-up, login and forgotten password',
          'Interface available in French, English and Malagasy',
          'Installable on a phone (progressive web app)',
          'Responsive, mobile-friendly interface',
        ],
      },
    ],
    experiences: [
      {
        role: 'Software Developer',
        description:
          'Design and development of web and mobile applications: websites, Flutter applications, management software.',
      },
      {
        role: 'Project Setup Officer',
        description:
          'Taking part in the setup and structuring of technical projects, from the idea to implementation.',
        missions: [
          'Analyse needs and define project objectives',
          'Write the specifications and structure the different stages',
          'Plan tasks, resources and the delivery schedule',
          'Coordinate stakeholders and monitor project progress',
          'Prepare and present project documents',
        ],
      },
      {
        role: 'Youth Leader',
        description: 'Running activities and supervising groups.',
        missions: [
          'Design and lead activities for groups of participants',
          'Supervise groups and ensure their safety and good understanding',
          'Communicate clearly, motivate and bring participants together',
          'Work as a team with the other leaders and managers',
          'Handle the unexpected calmly and responsibly',
        ],
      },
      {
        period: '2024 - Present',
        role: 'Independent Developer',
        organization: 'Personal projects',
        description:
          'Developing personal projects — mobile apps, websites and software — through continuous self-learning.',
      },
    ],
    education: [
      { field: 'Graduated — Distinction: Very Good' },
      { field: 'Series D' },
      {
        institution: 'Higher Institute of Science and Technology of Mahajanga',
        field: 'Software Engineering & Mobile Application Development',
      },
      { degree: 'Cybersecurity Training', field: 'Cybersecurity' },
    ],
    services: [
      { title: 'Web Development', description: 'Creation of modern, fast and responsive websites.' },
      {
        title: 'Web & Mobile Applications',
        description: 'Design of complete, tailor-made web and mobile applications (Flutter).',
      },
      { title: 'UI/UX', description: 'Design of intuitive, user-centred interfaces.' },
      {
        title: 'Backend & API',
        description: 'Development of robust APIs and server-side business logic.',
      },
      { title: 'Databases', description: 'Design and optimisation of relational databases.' },
      {
        title: 'Maintenance',
        description: 'Monitoring, fixing and continuously improving existing applications.',
      },
    ],
    process: [
      { title: 'Analysis', description: 'Understanding the needs, goals and constraints of the project.' },
      {
        title: 'Design',
        description: 'Defining the architecture, the mock-ups and the user experience.',
      },
      {
        title: 'Development',
        description: 'Technical implementation with clean, maintainable code.',
      },
      { title: 'Testing', description: 'Checking quality, stability and responsiveness.' },
      { title: 'Deployment', description: 'Going live and post-deployment follow-up.' },
    ],
  },

  mg: {
    seo: {
      title: 'Randriamahafaly Safidy Thierry — Mpandrafitra Full Stack & Mobile',
      description:
        'Portfolio an’i Randriamahafaly Safidy Thierry, mpianatra amin’ny Injeniera Rindrambaiko sady mpandrafitra Full Stack & Mobile. Jereo ny tetikasa, ny fahaizana ary ny dian-draharahako.',
    },
    personal: {
      title: 'Mpandrafitra Full Stack & Mobile',
      tagline:
        'Manamboatra rindrambaiko web sy finday maoderina, mahomby ary mora ampiasaina aho.',
      description:
        'Mpianatra amin’ny Injeniera Rindrambaiko sy ny Fampandrosoana Rindrambaiko Finday aho, ary mamolavola vahaolana web sy finday matanjaka, manomboka amin’ny “back end” ka hatramin’ny interface. Mazoto mianatra sady tsara fandinihana, tiako ny manova hevitra ho vokatra tena izy, ary miasa koa amin’ny fiarovana ara-pamantarana (cybersécurité), ny fanentanana ary ny fananganana tetikasa ara-teknika.',
      location: 'Fandriana, Madagasikara',
      quote: 'Tsy misy olana tsy misy vahaolana.',
    },
    stats: [
      { label: 'Tetikasa efa napetraka' },
      { label: 'Teknolojia ampiasaiko' },
      { label: 'Tetikasa mbola eo am-pamolavolana' },
    ],
    about: {
      specialty:
        'Fampandrosoana Full Stack (web) sy rindrambaiko finday miaraka amin’ny Flutter.',
      approach:
        'Mahay mandrindra sady mazoto mianatra : mandinika tsara ny filàna aho alohan’ny hanoratana kaody, mba hahazoana kaody madio, voazaha toetra ary mora hikarakarana.',
      goals:
        'Hanamafy ny fahaizako amin’ny injeniera rindrambaiko sy ny fiarovana ara-pamantarana, ary handray anjara amin’ny tetikasa lehibe, avy amin’ny web ka hatramin’ny finday.',
      passion:
        'Mamaha olana tena misy amin’ny alalan’ny kaody — mifanaraka amin’ny teniko fiainana : “Tsy misy olana tsy misy vahaolana.”',
    },
    skills: [
      {
        category: 'Frontend',
        items: [
          { description: 'Rafitra mazava ho an’ny pejy web' },
          { description: 'Endrika sy famolavolana mifanaraka amin’ny efijery rehetra' },
          { description: 'Lojika sy fifandraisana amin’ny mpampiasa' },
          { description: 'Interface maoderina sy mahay mifanaraka' },
          { description: 'Framework front-end voarafitra amin’ny TypeScript' },
          { description: 'Framework CSS mifototra amin’ny kilasy' },
        ],
      },
      {
        category: 'Backend',
        items: [
          { description: 'Fampandrosoana “backend” eo amin’ny mpizara' },
          { description: 'Framework PHP matanjaka sady kanto' },
          { description: 'Fandaharana mifototra amin’ny zavatra sy rindrambaiko matanjaka' },
          { description: 'Fandaharana haingana sy algorithme' },
        ],
      },
      {
        category: 'Mobile',
        items: [
          { description: 'Rindrambaiko finday mandeha amin’ny rafitra maro' },
          { description: 'IDE ofisialy hamoronana rindrambaiko Android' },
        ],
      },
      {
        category: 'Angon-drakitra',
        items: [
          { description: 'Rafitra fitantanana angon-drakitra relationnelle' },
          { description: 'Angon-drakitra relationnelle mandroso' },
          { description: 'Angon-drakitra maivana ao anaty rindrambaiko' },
        ],
      },
      {
        category: 'Fitaovana',
        items: [
          { description: 'Fitantanana dikan’ny kaody' },
          { description: 'Fitehirizana sy fiaraha-miasa amin’ny kaody' },
          { description: 'Fitaovana fanoratana kaody lehibe' },
        ],
      },
    ],
    projects: [
      {
        description:
          'Tranonkala fizahan-tany ho an’ny faritra Menabe (Madagasikara) : toerana, fizaran-dia, hetsika, sarintany mivantana ary fangatahana famandrihana.',
        details:
          'Ny Menabe Travel dia tranonkala fizahan-tany natokana ho an’ny andrefan’i Madagasikara — baobab, ala maina, honko ary vohitra amoron-dranomasina. Manolotra toerana, fizaran-dia, hetsika ary fanaovana, miaraka amin’ny fikarohana sy sivana, galerie, sarintany mivantana, fangatahana vidiny ary kaonty ho an’ny mpanjifa. Misy faritra fitantanana hitantanana ny katalaogy. Natao ho an’ny Android aloha, azo apetraka toy ny rindrambaiko (PWA) ary azo vakiana amin’ny teny frantsay, anglisy ary malagasy. Napetraka tao amin’ny Vercel.',
        features: [
          'Toerana, fizaran-dia, hetsika ary fanaovana miaraka amin’ny fikarohana sy sivana',
          'Sarintany mivantana sy galerie sary',
          'Fangatahana vidiny sy famandrihana, miaraka amin’ny fanarahana',
          'Kaonty ho an’ny mpanjifa sy faritra fitantanana (katalaogy, hafatra)',
          'Rindrambaiko azo apetraka (PWA), natao ho an’ny Android aloha',
          'Frantsay, anglisy ary malagasy, maody mazava / maizina',
        ],
      },
      {
        title: 'ISSTM — Tranonkala ofisialy',
        description:
          'Tranonkala ofisialin’ny Institut Supérieur des Sciences et Technologies de Mahajanga : fampahafantarana, vaovao, galerie ary fisoratana anarana.',
        details:
          'Tranonkala ofisialin’ny ISSTM (Mahajanga), mampiseho ny sekoly, ny fiainan’ny mpianatra, ny vaovao, ny galerie sary ary ny fomba fisoratana anarana, miaraka amin’ny fisoratana fifandraisana. Misy fikarohana, maody mazava/maizina ary fisafidianana fiteny.',
        features: [
          'Pejy Sekoly, Fiainan’ny mpianatra, Vaovao ary Galerie',
          'Fisoratana anarana an-tserasera sy pejy fifandraisana',
          'Fikarohana ao amin’ny tranonkala',
          'Maody mazava / maizina sy fisafidianana fiteny',
          'Interface mifanaraka amin’ny efijery rehetra',
        ],
      },
      {
        description:
          'Rindrambaiko web fitehirizana rakitra manokana sy azo antoka : fametrahana, fandaminana ary fizarana antontan-taratasy.',
        details:
          'Ny SafeBox dia rindrambaiko web fitehirizana rakitra manokana, natao tamin’ny Next.js sy Supabase (fanamarinana, angon-drakitra PostgreSQL ary fitehirizana). Ny mpampiasa tsirairay dia mametraka ny antontan-taratasy, sary, horonan-tsary ary mozika, mandamina azy ireo ary mahita azy ireo indray avy amin’ny fitaovana rehetra. Manokana ny rakitra raha tsy misy fanovana, ary tsy zaraina afa-tsy amin’ny rohy noforonin’ny mpampiasa. Napetraka tao amin’ny Vercel.',
        features: [
          'Fisoratana anarana, fidirana ary fanovana teny miafina',
          'Fametrahana rakitra amin’ny fisintonana (50 Mo hatrany), voasokajy ho antontan-taratasy, sary, horonan-tsary ary mozika',
          'Tiana, vata fanariana ary rohy fizarana azo antoka',
          'Namana, vondrona ary mailaka eo amin’ny mpampiasa',
          'Faritra mpitantana : mpampiasa, rakitra ary fizarana',
          'Lohahevitra mazava / maizina ary interface mifanaraka amin’ny efijery rehetra',
        ],
      },
      {
        description:
          'Rindrambaiko web tambajotra sosialy : mifandray, mifampiresaka ary mizara, amin’ny teny frantsay, anglisy ary malagasy.',
        details:
          'Ny LiveConnex dia rindrambaiko web natao tamin’ny Next.js, mba hampifandray ny olona, hifampiresaka ary hizara (« Mifandray. Mifampiresaka. Mizara. »). Misy ny famoronana kaonty, ny fidirana ary ny famerenana ny teny miafina, safidin’ny fiteny FR / EN / MG, ary azo apetraka amin’ny finday toy ny rindrambaiko. Napetraka tao amin’ny Vercel.',
        features: [
          'Famoronana kaonty, fidirana ary teny miafina hadino',
          'Interface azo atao amin’ny teny frantsay, anglisy ary malagasy',
          'Azo apetraka amin’ny finday (rindrambaiko web mandroso)',
          'Interface mifanaraka amin’ny finday',
        ],
      },
    ],
    experiences: [
      {
        role: 'Mpandrafitra rindrambaiko',
        description:
          'Famolavolana sy fampandrosoana rindrambaiko web sy finday : tranonkala, rindrambaiko Flutter, rindrambaiko fitantanana.',
      },
      {
        role: 'Tompon’andraikitra amin’ny fananganana tetikasa',
        description:
          'Fandraisana anjara amin’ny fananganana sy ny fandrindrana tetikasa ara-teknika, manomboka amin’ny hevitra ka hatramin’ny fanatanterahana.',
        missions: [
          'Mandinika ny filàna sy mamaritra ny tanjon’ny tetikasa',
          'Manoratra ny taratasy mombamomba ny filàna sy mandrindra ny dingana samihafa',
          'Mamolavola ny asa, ny loharanon-karena ary ny fandaharam-potoana',
          'Mandrindra ny mpandray anjara sy manaraka ny fandrosoan’ny tetikasa',
          'Manomana sy manolotra ny taratasy momba ny tetikasa',
        ],
      },
      {
        role: 'Mpanentana',
        description: 'Fanentanana hetsika sy fitantanana vondrona.',
        missions: [
          'Mamolavola sy mitarika hetsika ho an’ny vondrona mpandray anjara',
          'Mitantana ny vondrona ary miantoka ny filaminan’izy ireo sy ny fifankahazoany',
          'Mifandray mazava, mamporisika ary mampiray ny mpandray anjara',
          'Miara-miasa amin’ny mpanentana hafa sy ny tompon’andraikitra',
          'Mitantana ny zava-tsy nampoizina amim-pahatoniana sy andraikitra',
        ],
      },
      {
        period: '2024 - Ankehitriny',
        role: 'Mpandrafitra tsy miankina',
        organization: 'Tetikasa manokana',
        description:
          'Fampandrosoana tetikasa manokana — rindrambaiko finday, tranonkala ary rindrambaiko — amin’ny fianarana mitoetra irery.',
      },
    ],
    education: [
      { field: 'Nahazo — Mention : Tsara Be' },
      { field: 'Andiany D' },
      {
        institution: 'Institut Supérieur des Sciences et Technologies de Mahajanga',
        field: 'Injeniera Rindrambaiko sy Fampandrosoana Rindrambaiko Finday',
      },
      { degree: 'Fiofanana momba ny Fiarovana ara-pamantarana', field: 'Fiarovana ara-pamantarana (Cybersécurité)' },
    ],
    services: [
      { title: 'Fampandrosoana Web', description: 'Famoronana tranonkala maoderina, haingana ary mifanaraka amin’ny efijery rehetra.' },
      {
        title: 'Rindrambaiko Web & Finday',
        description: 'Famolavolana rindrambaiko web sy finday feno sady mifanaraka amin’ny filàna (Flutter).',
      },
      { title: 'UI/UX', description: 'Famolavolana interface mazava ary mifantina ny mpampiasa.' },
      {
        title: 'Backend & API',
        description: 'Fampandrosoana API matanjaka sy lojika ara-barotra eo amin’ny mpizara.',
      },
      { title: 'Angon-drakitra', description: 'Famolavolana sy fanatsarana angon-drakitra relationnelle.' },
      {
        title: 'Fikarakarana',
        description: 'Fanarahana, fanitsiana ary fanatsarana tsy tapaka ireo rindrambaiko efa misy.',
      },
    ],
    process: [
      { title: 'Fanadihadiana', description: 'Fahatakarana ny filàna, ny tanjona ary ny sakantsakana amin’ny tetikasa.' },
      {
        title: 'Famolavolana',
        description: 'Famaritana ny rafitra, ny maquette ary ny traikefan’ny mpampiasa.',
      },
      {
        title: 'Fampandrosoana',
        description: 'Fanatanterahana ara-teknika miaraka amin’ny kaody madio sy mora karakaraina.',
      },
      { title: 'Fitsapana', description: 'Fanamarinana ny kalitao, ny fahamarinan-toerana ary ny fifanarahana amin’ny efijery.' },
      { title: 'Fampiakarana', description: 'Fametrahana amin’ny aterineto sy fanarahana aorian’izay.' },
    ],
  },
};
