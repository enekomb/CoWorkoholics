// Every text of the application, in Spanish, Basque and English.
export const TEXTS = {
  app: {
    title: {
      es: "worköholics_rooms · Reserva de salas",
      eu: "worköholics_rooms · Gelen erreserba",
      en: "worköholics_rooms · Room booking",
    },
    loading: { es: "Cargando…", eu: "Kargatzen…", en: "Loading…" },
    tryAgain: { es: "Reintentar", eu: "Berriro saiatu", en: "Try again" },
    close: { es: "Cerrar", eu: "Itxi", en: "Close" },
  },
  layout: {
    skipToContent: { es: "Saltar al contenido", eu: "Edukira joan", en: "Skip to content" },
    mainNavigation: { es: "Principal", eu: "Nagusia", en: "Main" },
    map: { es: "Mapa", eu: "Mapa", en: "Map" },
    calendar: { es: "Calendario", eu: "Egutegia", en: "Calendar" },
    signOut: { es: "Salir", eu: "Irten", en: "Log out" },
    slogan: {
      es: "Creamos experiencias digitales que emocionan y conectan con las personas. Nos apasiona lo que hacemos. Somos worköholics.",
      eu: "Jendea hunkitu eta harekin konektatzen duten esperientzia digitalak sortzen ditugu. Egiten duguna maite dugu. Worköholics gara.",
      en: "We create digital experiences that thrill and connect with people. We are passionate about what we do. We are worköholics.",
    },
    madeBy: {
      es: "Hecho en Bilbao por Uri, Eneko y Herrera",
      eu: "Bilbon egina: Uri, Eneko eta Herrera",
      en: "Made in Bilbao by Uri, Eneko and Herrera",
    },
  },
  home: {
    title: {
      es: "Elige la sala perfecta para tu reunión",
      eu: "Aukeratu zure bilerarako gela egokia",
      en: "Choose the perfect room for your meeting",
    },
    introduction: {
      es: "Todas las salas de la oficina de Bilbao en un mapa. Encuentra una libre y resérvala en segundos.",
      eu: "Bilboko bulegoko gela guztiak mapa batean. Aurkitu bat libre eta erreserbatu segundo gutxitan.",
      en: "Every room in the Bilbao office on one map. Find a free one and book it in seconds.",
    },
    greeting: { es: "Hola, {name}", eu: "Kaixo, {name}", en: "Hello, {name}" },
    seeCalendar: { es: "Ver el calendario", eu: "Egutegia ikusi", en: "See the calendar" },
    howItWorks: { es: "Cómo funciona", eu: "Nola dabilen", en: "How it works" },
    pickTitle: { es: "Elige una sala", eu: "Aukeratu gela bat", en: "Pick a room" },
    pickText: {
      es: "Mira en el mapa qué salas están libres ahora mismo o a cualquier otra hora.",
      eu: "Ikusi mapan zein gela dauden libre orain bertan edo beste edozein ordutan.",
      en: "See on the map which rooms are free right now, or at any other time.",
    },
    bookTitle: { es: "Resérvala", eu: "Erreserbatu", en: "Book it" },
    bookText: {
      es: "Elige el día y la hora. Solo se ofrecen huecos libres, así las reuniones nunca chocan.",
      eu: "Aukeratu eguna eta ordua. Tarte libreak bakarrik eskaintzen dira, bilerek inoiz talka egin ez dezaten.",
      en: "Choose the day and the time. Only free slots are offered, so meetings never clash.",
    },
    meetTitle: { es: "Reuníos", eu: "Bildu", en: "Meet" },
    meetText: {
      es: "Únete a la llamada, añádela a tu calendario o cancélala si cambian los planes.",
      eu: "Sartu deian, gehitu zure egutegira edo ezeztatu planak aldatzen badira.",
      en: "Join the call, add it to your calendar or cancel if plans change.",
    },
    officePhoto: {
      es: "Una butaca y una planta en un espacio de trabajo compartido",
      eu: "Besaulki bat eta landare bat elkarlanerako gune batean",
      en: "An armchair and a plant in a coworking space",
    },
    office: {
      es: "Un buen sitio para trabajar en equipo",
      eu: "Taldean lan egiteko leku ona",
      en: "A good place to work as a team",
    },
  },
  signIn: {
    title: { es: "Entrar", eu: "Sartu", en: "Sign in" },
    name: { es: "Nombre", eu: "Izena", en: "Name" },
    email: { es: "Correo", eu: "Posta elektronikoa", en: "Email" },
    emailHint: {
      es: "Solo sirve para reconocerte. Los demás ven tu nombre, no tu correo",
      eu: "Zu ezagutzeko bakarrik da. Besteek zure izena ikusten dute, ez posta",
      en: "Only used to recognise you. Other people see your name, not your email",
    },
    submit: { es: "Entrar", eu: "Sartu", en: "Enter" },
    submitting: { es: "Entrando…", eu: "Sartzen…", en: "Signing in…" },
    demoNotice: {
      es: "Es una demo: no hay contraseña. Usa un correo inventado. Lo que escribas en tus reservas solo lo ves tú.",
      eu: "Demo bat da: ez dago pasahitzik. Erabili asmatutako posta bat. Zure erreserbetan idazten duzuna zuk bakarrik ikusten duzu.",
      en: "This is a demo: there is no password. Use a made-up email. Only you see what you write in your bookings.",
    },
  },
  map: {
    title: { es: "Encuentra una sala", eu: "Aurkitu gela bat", en: "Find a room" },
    moment: { es: "{day}, a las {time}", eu: "{day}, {time}", en: "{day} at {time}" },
    day: { es: "Día", eu: "Eguna", en: "Day" },
    time: { es: "Hora", eu: "Ordua", en: "Time" },
    now: { es: "Ahora", eu: "Orain", en: "Now" },
    loadingRooms: { es: "Cargando las salas…", eu: "Gelak kargatzen…", en: "Loading the rooms…" },
    officeMap: { es: "Plano de la oficina", eu: "Bulegoaren planoa", en: "Office map" },
    bookFreeRoom: {
      es: "{room}, libre. Reservar",
      eu: "{room}, libre. Erreserbatu",
      en: "{room}, free. Book",
    },
    bookBusyRoom: {
      es: "{room}, ocupada. Reservar",
      eu: "{room}, okupatuta. Erreserbatu",
      en: "{room}, busy. Book",
    },
    busy: { es: "Ocupada", eu: "Okupatuta", en: "Busy" },
    busyUntil: { es: "Ocupada hasta las {time}", eu: "Okupatuta {time} arte", en: "Busy until {time}" },
    freeUntil: { es: "Libre hasta las {time}", eu: "Libre {time} arte", en: "Free until {time}" },
    freeAllDay: { es: "Libre el resto del día", eu: "Libre egun osoan", en: "Free for the rest of the day" },
  },
  roomTypes: {
    meeting: { es: "Salas de reuniones", eu: "Bilera-gelak", en: "Meeting rooms" },
    canteen: { es: "Comedor", eu: "Jantokia", en: "Canteen" },
    lactation: { es: "Sala de lactancia", eu: "Edoskitze-gela", en: "Lactation room" },
  },
  rooms: {
    numbered: { es: "Sala {number}", eu: "{number} gela", en: "Room {number}" },
    Room01: {
      es: "Sala pequeña para reuniones rápidas",
      eu: "Gela txikia bilera azkarretarako",
      en: "Small room for quick huddles",
    },
    Room02: {
      es: "Sala tranquila en esquina, con pantalla grande",
      eu: "Izkinako gela lasaia, pantaila handiarekin",
      en: "Quiet corner room with a big screen",
    },
    Room03: {
      es: "Sala curva, buena para entrevistas",
      eu: "Gela kurbatua, elkarrizketetarako egokia",
      en: "Curved room, good for interviews",
    },
    Room04: {
      es: "La grande: talleres y presentaciones",
      eu: "Handia: tailerrak eta aurkezpenak",
      en: "The large one: workshops and presentations",
    },
    Room05: {
      es: "Comedor abierto para reuniones informales",
      eu: "Bilera informaletarako jantoki irekia",
      en: "Canteen, open for informal meetings",
    },
    Room06: {
      es: "Sala de lactancia privada y cómoda",
      eu: "Edoskitze-gela pribatua eta erosoa",
      en: "Private and comfortable lactation room",
    },
  },
  booking: {
    title: { es: "Reservar: {room}", eu: "Erreserbatu: {room}", en: "Book {room}" },
    capacity: { es: "Hasta {count} personas", eu: "Gehienez {count} pertsona", en: "Up to {count} people" },
    chooseDay: { es: "Elige un día", eu: "Aukeratu egun bat", en: "Choose a day" },
    nothingBooked: {
      es: "Aún no hay reservas",
      eu: "Oraindik ez dago erreserbarik",
      en: "Nothing booked yet",
    },
    subject: { es: "Asunto", eu: "Gaia", en: "Subject" },
    subjectPlaceholder: {
      es: "¿De qué va la reunión?",
      eu: "Zeri buruzkoa da bilera?",
      en: "What is the meeting about?",
    },
    from: { es: "Desde", eu: "Noiztik", en: "From" },
    to: { es: "Hasta", eu: "Noiz arte", en: "To" },
    noTimeLeft: {
      es: "No queda ninguna hora libre ese día",
      eu: "Egun horretan ez da ordu librerik geratzen",
      en: "No free time left on this day",
    },
    meetingLink: {
      es: "Enlace de la reunión (opcional)",
      eu: "Bileraren esteka (aukerakoa)",
      en: "Meeting link (optional)",
    },
    cancel: { es: "Cancelar", eu: "Utzi", en: "Cancel" },
    submit: { es: "Reservar sala", eu: "Gela erreserbatu", en: "Book room" },
    submitting: { es: "Reservando…", eu: "Erreserbatzen…", en: "Booking…" },
    done: {
      es: "{room} reservada: {day}, {start}–{end}",
      eu: "{room} erreserbatuta: {day}, {start}–{end}",
      en: "{room} is yours: {day}, {start}–{end}",
    },
  },
  event: {
    organisedByYou: { es: "La organizas tú", eu: "Zuk antolatua", en: "Organised by you" },
    organisedBy: { es: "Organiza {name}", eu: "Antolatzailea: {name}", en: "Organised by {name}" },
    organisedByVisitor: {
      es: "Otra visita de la demo",
      eu: "Demoko beste bisitari bat",
      en: "Another visitor of the demo",
    },
    join: { es: "Unirse", eu: "Sartu", en: "Join" },
    addToGoogle: {
      es: "Añadir a Google Calendar",
      eu: "Google Calendar-era gehitu",
      en: "Add to Google Calendar",
    },
    cancel: { es: "Cancelar la reserva", eu: "Erreserba ezeztatu", en: "Cancel booking" },
    confirmCancel: {
      es: "¿Cancelar esta reserva? La sala quedará libre para todos.",
      eu: "Erreserba hau ezeztatu? Gela libre geratuko da guztiontzat.",
      en: "Cancel this booking? The room becomes free for everyone.",
    },
    keep: { es: "Mantenerla", eu: "Mantendu", en: "Keep it" },
    confirm: { es: "Sí, cancelar", eu: "Bai, ezeztatu", en: "Yes, cancel" },
    cancelling: { es: "Cancelando…", eu: "Ezeztatzen…", en: "Cancelling…" },
    cancelled: { es: "Reserva cancelada", eu: "Erreserba ezeztatuta", en: "Booking cancelled" },
  },
  calendar: {
    onlyMine: { es: "Solo las mías", eu: "Nireak bakarrik", en: "Only mine" },
    previousMonth: { es: "Mes anterior", eu: "Aurreko hilabetea", en: "Previous month" },
    nextMonth: { es: "Mes siguiente", eu: "Hurrengo hilabetea", en: "Next month" },
    today: { es: "Hoy", eu: "Gaur", en: "Today" },
    bookRoom: { es: "Reservar una sala", eu: "Gela bat erreserbatu", en: "Book a room" },
    noMeetingsLeft: {
      es: "No quedan reuniones este mes",
      eu: "Ez da bilerarik geratzen hilabete honetan",
      en: "No meetings left this month",
    },
    yours: { es: "tuya", eu: "zurea", en: "yours" },
    moreMeetings: { es: "+{count} más", eu: "+{count} gehiago", en: "+{count} more" },
  },
  notFound: {
    title: {
      es: "Esta página no está en el mapa",
      eu: "Orri hau ez dago mapan",
      en: "This page is not on the map",
    },
    explanation: {
      es: "El enlace puede ser antiguo o tener una errata.",
      eu: "Esteka zaharra izan daiteke, edo akatsen bat izan.",
      en: "The link may be old or have a typo.",
    },
    goHome: { es: "Ir al inicio", eu: "Hasierara joan", en: "Go to the start" },
  },
  // Codes that the server sends when it rejects something.
  errors: {
    offline: {
      es: "Sin conexión. Comprueba tu red e inténtalo de nuevo",
      eu: "Konexiorik ez. Egiaztatu sarea eta saiatu berriro",
      en: "No connection. Check your network and try again",
    },
    unexpected: {
      es: "Algo ha fallado, inténtalo de nuevo",
      eu: "Zerbaitek huts egin du, saiatu berriro",
      en: "Something went wrong, try again",
    },
    tooManyRequests: {
      es: "Demasiados intentos seguidos, espera un minuto",
      eu: "Saiakera gehiegi jarraian, itxaron minutu bat",
      en: "Too many attempts in a row, wait a minute",
    },
    signInNeeded: { es: "Entra para continuar", eu: "Sartu jarraitzeko", en: "Sign in to continue" },
    nameLength: {
      es: "Escribe tu nombre (de 2 a 60 letras)",
      eu: "Idatzi zure izena (2-60 karaktere)",
      en: "Write your name (2 to 60 characters)",
    },
    invalidEmail: {
      es: "Escribe un correo válido",
      eu: "Idatzi baliozko posta bat",
      en: "Write a valid email",
    },
    emailTaken: {
      es: "Otra persona ya usa ese correo en esta demo. Prueba con otro",
      eu: "Beste norbaitek posta hori darabil demo honetan. Probatu beste batekin",
      en: "Someone else is using that email in this demo. Try another one",
    },
    sampleEmail: {
      es: "Ese correo es de los datos de ejemplo",
      eu: "Posta hori adibideko datuetakoa da",
      en: "That address belongs to the sample data",
    },
    titleLength: {
      es: "El asunto necesita entre 3 y 80 letras",
      eu: "Gaiak 3-80 karaktere behar ditu",
      en: "The subject needs 3 to 80 characters",
    },
    roomMissing: { es: "Elige una sala", eu: "Aukeratu gela bat", en: "Choose a room" },
    unknownRoom: {
      es: "Esa sala no existe",
      eu: "Gela hori ez da existitzen",
      en: "That room does not exist",
    },
    insecureLink: {
      es: "El enlace tiene que empezar por https://",
      eu: "Estekak https:// hasiera izan behar du",
      en: "The meeting link must start with https://",
    },
    invalidTime: {
      es: "Elige un día y una hora válidos",
      eu: "Aukeratu baliozko egun eta ordu bat",
      en: "Choose a valid date and time",
    },
    endBeforeStart: {
      es: "La reunión tiene que acabar después de empezar",
      eu: "Bilerak hasi ondoren amaitu behar du",
      en: "The meeting must end after it starts",
    },
    wrongSlot: {
      es: "Las horas van de 15 en 15 minutos",
      eu: "Orduak 15 minutuka doaz",
      en: "Times go in 15-minute steps",
    },
    tooLong: {
      es: "Una reserva dura 8 horas como mucho",
      eu: "Erreserba batek gehienez 8 ordu irauten du",
      en: "A booking can last 8 hours at most",
    },
    alreadyPassed: {
      es: "Esa hora ya ha pasado",
      eu: "Ordu hori pasatu da",
      en: "That time has already passed",
    },
    tooFarAhead: {
      es: "Se puede reservar con 180 días de antelación",
      eu: "180 egun lehenagotik erreserba daiteke",
      en: "Bookings open 180 days ahead",
    },
    officeClosed: {
      es: "La oficina abre de 08:00 a 20:00",
      eu: "Bulegoa 08:00etatik 20:00etara dago irekita",
      en: "The office opens from 08:00 to 20:00",
    },
    alreadyBooked: {
      es: "Ya está reservada para «{title}». Elige otra hora",
      eu: "Dagoeneko erreserbatuta dago: «{title}». Aukeratu beste ordu bat",
      en: "Already booked for “{title}”. Pick another time",
    },
    tooManyBookings: {
      es: "Ya tienes 10 reservas pendientes. Cancela alguna para hacer otra",
      eu: "Badituzu 10 erreserba egiteke. Ezeztatu bat beste bat egiteko",
      en: "You already have 10 bookings ahead. Cancel one to make another",
    },
    bookingGone: {
      es: "Esta reserva ya no existe",
      eu: "Erreserba hau ez da jada existitzen",
      en: "This booking no longer exists",
    },
    notTheOrganiser: {
      es: "Solo quien organiza puede cancelar la reserva",
      eu: "Antolatzaileak bakarrik ezezta dezake erreserba",
      en: "Only the organiser can cancel a booking",
    },
  },
  // The sample meetings are saved in English; the ones written by people are shown as they are.
  sampleMeetings: {
    "Private booking": {
      es: "Reserva de otra persona",
      eu: "Beste pertsona baten erreserba",
      en: "Someone else's booking",
    },
    "Daily stand-up": { es: "Reunión diaria", eu: "Eguneroko bilera", en: "Daily stand-up" },
    "Sprint planning": { es: "Planificación del sprint", eu: "Sprintaren plangintza", en: "Sprint planning" },
    "Client presentation": {
      es: "Presentación al cliente",
      eu: "Bezeroarentzako aurkezpena",
      en: "Client presentation",
    },
    "Interview: frontend developer": {
      es: "Entrevista: desarrollo frontend",
      eu: "Elkarrizketa: frontend garapena",
      en: "Interview: frontend developer",
    },
    "Design workshop": { es: "Taller de diseño", eu: "Diseinu-tailerra", en: "Design workshop" },
    "Accessibility review": {
      es: "Revisión de accesibilidad",
      eu: "Irisgarritasunaren berrikuspena",
      en: "Accessibility review",
    },
    "Friday lunch and learn": {
      es: "Comida y charla del viernes",
      eu: "Ostiraleko bazkaria eta hitzaldia",
      en: "Friday lunch and learn",
    },
  },
};

export function getMeetingTitle(title, translate) {
  const sampleTitle = TEXTS.sampleMeetings[title];
  return sampleTitle ? translate(sampleTitle) : title;
}
