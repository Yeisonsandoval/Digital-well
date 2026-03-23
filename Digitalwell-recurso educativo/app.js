/* ══════════════════════════════════════════════════
   DigiWell — app.js
  PARTICULAS QUIZ, MODULOS ANIMADOS 
   ══════════════════════════════════════════════════ */

"use strict";

/* ═══════════════════════════════════════
   Gradiente SVG 
═══════════════════════════════════════ */
(function injectSVGDefs() {
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
  svg.setAttribute("width", "0"); svg.setAttribute("height", "0");
  svg.style.position = "absolute";
  svg.innerHTML = `<defs>
    <linearGradient id="lg1" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#00f5c4"/>
      <stop offset="100%" stop-color="#4d9fff"/>
    </linearGradient>
  </defs>`;
  document.body.prepend(svg);
})();

/* ═══════════════════════════════════════
   1. Traducción preguntas
═══════════════════════════════════════ */
const T = {
  es: {
    nav_home:"Inicio", nav_modules:"Módulos", nav_quiz:"Quiz", nav_refs:"Fuentes",
    hero_badge:"Recurso Educativo Universitario",
    h1_l1:"Vive digital,", h1_l2:"vive bien.",
    hero_p:"5 módulos interactivos sobre bienestar mental, ciberseguridad, gestión del tiempo, huella digital y comunicación sana. Respaldados por fuentes académicas internacionales.",
    cta_main:"Explorar módulos", cta_quiz:"Hacer quiz →",
    cnt_mod:"Módulos", cnt_ref:"Referencias", cnt_q:"Preguntas",
    scroll_hint:"Desplázate",
    pill_focus:"Modo Enfoque ON",
    sec_modules:"◈ Módulos Temáticos", sec_modules_h:"Explora el contenido",
    sec_quiz:"◈ Elemento Interactivo", sec_quiz_h:"Quiz de Bienestar Digital",
    sec_quiz_p:"Pon a prueba tu conocimiento sobre hábitos digitales saludables.",
    sec_refs:"◈ Fuentes Académicas", sec_refs_h:"Referencias",
    sec_refs_p:"Información validada por organismos e instituciones de reconocimiento internacional.",
    m1:"Bienestar Mental", m2:"Ciberseguridad", m3:"Gestión del Tiempo", m4:"Huella Digital", m5:"Comunicación Sana",
    read_more:"Ver más ▾", read_less:"Ocultar ▴",
    q_label:"Pregunta", of_label:"de",
    next_btn:"Siguiente →", finish_btn:"Ver resultados",
    fb_correct:"✓ ¡Correcto!", fb_wrong:"✗ Incorrecto",
    res_perfect:"¡Excelente!", res_good:"¡Muy bien!", res_ok:"¡Buen intento!", res_low:"Sigue aprendiendo",
    res_msg_perfect:"Conocimiento sobresaliente en bienestar digital. ¡Sigue así!",
    res_msg_good:"Buen desempeño. Repasa los módulos para perfeccionar tu conocimiento.",
    res_msg_ok:"Vas por buen camino. Explora los módulos para reforzar lo aprendido.",
    res_msg_low:"¡No te rindas! Revisa los módulos y vuelve a intentarlo.",
    retry:"Intentar de nuevo",
    footer_desc:"Recurso educativo multimedia para el bienestar digital universitario.",
    footer_edu:"Uso educativo libre",
  },
  en: {
    nav_home:"Home", nav_modules:"Modules", nav_quiz:"Quiz", nav_refs:"Sources",
    hero_badge:"University Educational Resource",
    h1_l1:"Live digital,", h1_l2:"live well.",
    hero_p:"5 interactive modules on mental wellness, cybersecurity, time management, digital footprint, and healthy communication. Backed by international academic sources.",
    cta_main:"Explore modules", cta_quiz:"Take quiz →",
    cnt_mod:"Modules", cnt_ref:"References", cnt_q:"Questions",
    scroll_hint:"Scroll down",
    pill_focus:"Focus Mode ON",
    sec_modules:"◈ Thematic Modules", sec_modules_h:"Explore the content",
    sec_quiz:"◈ Interactive Element", sec_quiz_h:"Digital Wellness Quiz",
    sec_quiz_p:"Test your knowledge about healthy digital habits.",
    sec_refs:"◈ Academic Sources", sec_refs_h:"References",
    sec_refs_p:"Information validated by internationally recognized institutions and organizations.",
    m1:"Mental Wellness", m2:"Cybersecurity", m3:"Time Management", m4:"Digital Footprint", m5:"Healthy Communication",
    read_more:"Read more ▾", read_less:"Hide ▴",
    q_label:"Question", of_label:"of",
    next_btn:"Next →", finish_btn:"See results",
    fb_correct:"✓ Correct!", fb_wrong:"✗ Incorrect",
    res_perfect:"Excellent!", res_good:"Great job!", res_ok:"Good try!", res_low:"Keep learning",
    res_msg_perfect:"Outstanding digital wellness knowledge. Keep it up!",
    res_msg_good:"Good performance. Review modules to perfect your knowledge.",
    res_msg_ok:"You're on the right track. Explore modules to reinforce what you've learned.",
    res_msg_low:"Don't give up! Review modules and try again.",
    retry:"Try again",
    footer_desc:"Multimedia educational resource for university digital wellness.",
    footer_edu:"Free educational use",
  }
};

/* ═══════════════════════════════════════
   2. modulo de contenido ES/EN
═══════════════════════════════════════ */
const MODULES = {
  es: [
    {
      icon:"🧠", accent:0, phClass:"ph-accent-0",
      title:"Bienestar Mental en el Entorno Digital",
      desc:"El uso de tecnología tiene efectos profundos en nuestra salud psicológica. Conoce las evidencias científicas y las estrategias para mantener el equilibrio.",
      subs:[
        {
          emoji:"😔", bgClass:"bgg-0", sbClass:"sb-0", num:"01.1",
          title:"Salud mental y redes sociales",
          teaser:"El uso excesivo de redes sociales se asocia con mayores niveles de ansiedad, depresión y comparación social negativa.",
          content:`<p>Según la <strong>Organización Mundial de la Salud (OMS)</strong>, los problemas de salud mental afectan a 1 de cada 6 personas entre 10 y 19 años. El uso excesivo de plataformas digitales se ha vinculado con el aumento de la ansiedad, depresión y baja autoestima.</p><p>Un estudio publicado en <strong>JAMA Pediatrics (2022)</strong> encontró que los adolescentes que usan redes sociales más de 3 horas diarias tienen el doble de riesgo de desarrollar síntomas depresivos. La <strong>comparación social ascendente</strong> se intensifica porque las personas publican versiones idealizadas de su vida.</p>`,
          tips:["Establece periodos de desconexión digital de al menos 30 minutos al día.","Activa el seguimiento de tiempo en pantalla de tu dispositivo.","Sigue cuentas que te inspiren genuinamente, no que te generen envidia.","Busca apoyo profesional si el uso digital afecta tu estado emocional de forma persistente."],
          source:"OMS · JAMA Pediatrics 2022 · Twenge & Campbell (2019)"
        },
        {
          emoji:"😴", bgClass:"bgg-1", sbClass:"sb-1", num:"01.2",
          title:"Higiene del sueño en la era digital",
          teaser:"La luz azul de las pantallas inhibe la melatonina hasta en un 50%, afectando gravemente la calidad del sueño.",
          content:`<p>La <strong>Academia Americana de Medicina del Sueño (AASM)</strong> recomienda entre 7 y 9 horas de sueño para adultos jóvenes. La luz azul de pantallas LED inhibe la <strong>melatonina</strong> —hormona reguladora del sueño— hasta en un <strong>50%</strong>, según investigaciones del <strong>Brigham and Women's Hospital (Harvard, 2014)</strong>.</p><p>El <strong>FOMO</strong> (Fear Of Missing Out) agrava el problema: muchos estudiantes revisan el teléfono en madrugada por temor a perder interacciones sociales, fragmentando el descanso nocturno y reduciendo el sueño REM reparador.</p>`,
          tips:["Deja de usar pantallas al menos 60 minutos antes de dormir.","Activa el modo noche o filtro de luz azul desde las 9 pm.","Carga el teléfono fuera de tu habitación para evitar tentaciones nocturnas.","Activa el modo 'No molestar' en horario de sueño."],
          source:"AASM · Harvard Medical School · Chang et al. (2014) PNAS"
        }
      ]
    },
    {
      icon:"🔒", accent:1, phClass:"ph-accent-1",
      title:"Ciberseguridad y Protección de Datos",
      desc:"Protégete en línea: conoce las principales amenazas digitales, cómo funcionan y qué hacer para resguardar tu información personal.",
      subs:[
        {
          emoji:"🎣", bgClass:"bgg-1", sbClass:"sb-1", num:"02.1",
          title:"Phishing y fraudes en línea",
          teaser:"El phishing es la ciberamenaza más común. El 74% de las brechas de seguridad involucran el factor humano.",
          content:`<p>El <strong>phishing</strong> es una técnica de ingeniería social donde los atacantes se hacen pasar por entidades de confianza para robar credenciales. Según <strong>Verizon DBIR 2023</strong>, el 74% de las brechas de seguridad involucran el factor humano y el phishing es el vector de ataque más utilizado a nivel global.</p><p>Los estudiantes universitarios son objetivos frecuentes a través de correos falsos que simulan plataformas educativas (Canvas, Moodle, Gmail Educativo). Las señales de alerta incluyen: <strong>urgencia extrema</strong>, dominios similares pero no idénticos, y solicitudes de contraseñas por correo electrónico.</p>`,
          tips:["Verifica siempre la URL antes de ingresar credenciales (HTTPS + dominio correcto).","No hagas clic en enlaces de correos no solicitados — ve directamente al sitio.","Habilita la autenticación de dos factores (2FA) en todas tus cuentas importantes.","Reporta mensajes sospechosos a tu institución educativa."],
          source:"Verizon DBIR 2023 · INCIBE · CISA · Anti-Phishing Working Group"
        },
        {
          emoji:"🔑", bgClass:"bgg-0", sbClass:"sb-0", num:"02.2",
          title:"Contraseñas seguras y privacidad",
          teaser:"Las 5 contraseñas más usadas globalmente pueden ser descifradas en menos de 1 segundo.",
          content:`<p>El <strong>NIST (EE.UU.)</strong> recomienda contraseñas de al menos <strong>12 caracteres</strong>, preferiblemente frases de contraseña. Según <strong>NordPass (2023)</strong>, las contraseñas más usadas son "123456", "password" y "admin" —cada una descifrable en menos de 1 segundo.</p><p>El <strong>GDPR europeo</strong> garantiza tus derechos sobre datos personales: acceso, rectificación, olvido y portabilidad. En Colombia, la <strong>Ley 1581 de 2012</strong> regula la protección de datos personales con principios similares.</p>`,
          tips:["Usa un gestor de contraseñas como Bitwarden, 1Password o KeePass.","Nunca reutilices contraseñas entre diferentes servicios.","Revisa si tus datos han sido filtrados en haveibeenpwned.com.","Activa 2FA con Google Authenticator o Authy."],
          source:"NIST SP 800-63B · GDPR · Ley 1581/2012 Colombia · NordPass 2023"
        }
      ]
    },
    {
      icon:"⏱️", accent:2, phClass:"ph-accent-2",
      title:"Gestión del Tiempo y Productividad Digital",
      desc:"La tecnología puede ser tu aliada o tu mayor distractor. Aprende técnicas validadas para gestionar el tiempo y maximizar tu rendimiento académico.",
      subs:[
        {
          emoji:"📱", bgClass:"bgg-2", sbClass:"sb-2", num:"03.1",
          title:"Adicción al teléfono y distracción digital",
          teaser:"La simple presencia visible del teléfono reduce la capacidad cognitiva disponible, incluso si está apagado.",
          content:`<p>Un estudio de la <strong>Universidad de Texas (Ward et al., 2017)</strong> demostró que la mera presencia visible del teléfono —aunque esté apagado— reduce la capacidad cognitiva disponible para tareas de concentración. La investigación de <strong>Gloria Mark (UC Irvine)</strong> reveló que se necesitan <strong>23 minutos y 15 segundos</strong> para recuperar el nivel de concentración tras una interrupción.</p><p>La <strong>nomofobia</strong> (miedo irracional a estar sin el teléfono) afecta al <strong>66% de los adultos jóvenes</strong>, generando ansiedad constante y reduciendo la capacidad de concentrarse en actividades offline de alto valor.</p>`,
          tips:["Aplica la técnica Pomodoro: 25 min de trabajo enfocado + 5 min de pausa.","Usa el modo avión durante bloques de estudio intenso.","Aleja físicamente el teléfono mientras estudias (al menos 1 metro).","Usa apps como Forest, Freedom o Cold Turkey para bloquear distracciones."],
          source:"Ward et al. (2017) JACR · Gloria Mark, UC Irvine · King's College London (2023)"
        },
        {
          emoji:"🗓️", bgClass:"bgg-3", sbClass:"sb-3", num:"03.2",
          title:"Técnicas de productividad digital",
          teaser:"GTD, la Matriz de Eisenhower y el time-blocking: estrategias respaldadas por la investigación para gestionar tu vida académica.",
          content:`<p>El método <strong>Getting Things Done (GTD)</strong> de David Allen propone capturar todas las tareas en un sistema externo confiable para liberar la mente, reduciendo la ansiedad por acumulación de responsabilidades. La <strong>Matriz de Eisenhower</strong> clasifica tareas por urgencia e importancia, documentada en la investigación de Claessens et al. (2010) en el <em>Journal of Vocational Behavior</em>.</p><p>El <strong>time-blocking</strong> —asignar bloques fijos a tipos de tareas— es documentado por Cal Newport en <em>Deep Work (2016)</em> y confirmado por estudios de la <strong>Universidad de Drexel</strong> en entornos universitarios.</p>`,
          tips:["Usa Google Calendar o Notion para planificar tu semana con bloques de tiempo.","Dedica los primeros 10 min del día a revisar y priorizar tareas.","Reserva tu horario de mayor energía para las tareas cognitivas más exigentes.","Haz una revisión semanal cada domingo para ajustar tu planificación."],
          source:"Allen, D. (2001) GTD · Newport, C. (2016) Deep Work · Claessens et al. (2010) JVB"
        }
      ]
    },
    {
      icon:"🌐", accent:3, phClass:"ph-accent-3",
      title:"Huella Digital e Identidad en Línea",
      desc:"Todo lo que publicas en internet deja una marca permanente. Aprende a construir una identidad digital positiva y proteger tu reputación en línea.",
      subs:[
        {
          emoji:"👣", bgClass:"bgg-3", sbClass:"sb-3", num:"04.1",
          title:"¿Qué es la huella digital?",
          teaser:"El usuario promedio pasa 6 horas y 37 minutos en línea al día, generando enormes volúmenes de datos sobre su comportamiento.",
          content:`<p>La <strong>huella digital</strong> comprende dos tipos: la <em>activa</em> (publicaciones conscientes: posts, fotos, formularios) y la <em>pasiva</em> (datos recopilados sin tu acción directa: cookies, historial, metadatos de imágenes, patrones de uso de apps).</p><p>Según <strong>Digital 2024 (We Are Social & Hootsuite)</strong>, el usuario promedio pasa <strong>6 horas y 37 minutos</strong> en línea diariamente. El <strong>WEF</strong> estima que para 2025 se generarán <strong>463 exabytes</strong> de datos diarios a nivel global. Empleadores y algoritmos usan tu huella para tomar decisiones sobre ti.</p>`,
          tips:["Googlea tu nombre periódicamente para revisar qué información es pública.","Revisa y ajusta la privacidad de todas tus redes sociales.","Usa navegadores como Brave o Firefox con extensiones de privacidad.","Piensa antes de publicar: ¿te incomodaría si lo viera un empleador en 5 años?"],
          source:"We Are Social Digital 2024 · WEF Data Economy Report · ENISA"
        },
        {
          emoji:"🏆", bgClass:"bgg-4", sbClass:"sb-4", num:"04.2",
          title:"Construcción de marca personal digital",
          teaser:"El 85% de los empleos se cubren a través de redes de contactos. Tu perfil digital es la primera impresión que das.",
          content:`<p>El concepto de <strong>marca personal digital</strong> es fundamental en el mercado laboral actual. Según <strong>LinkedIn (2023)</strong>, el <strong>85%</strong> de los empleos se cubren a través de redes de contactos y tu perfil digital es la primera impresión que das a reclutadores.</p><p>La investigación de <strong>Dorie Clark (HBR, 2021)</strong> muestra que los profesionales con presencia digital activa y coherente tienen hasta 3 veces más probabilidades de ser contactados para oportunidades. Los reclutadores verifican en promedio <strong>3 redes sociales</strong> por candidato durante los procesos de selección (CareerBuilder, 2023).</p>`,
          tips:["Optimiza tu perfil de LinkedIn con foto profesional y resumen claro.","Publica contenido de valor relacionado con tu área de estudio.","Participa en comunidades académicas digitales de tu disciplina.","Construye un portafolio digital (GitHub, Behance, web personal)."],
          source:"LinkedIn Talent Trends 2023 · Clark, D. HBR 2021 · CareerBuilder 2023"
        }
      ]
    },
    {
      icon:"💬", accent:4, phClass:"ph-accent-4",
      title:"Comunicación Sana y Comunidades Digitales",
      desc:"Las interacciones digitales tienen reglas y consecuencias reales. Aprende comunicación asertiva, reconoce el ciberacoso y construye comunidades positivas.",
      subs:[
        {
          emoji:"😡", bgClass:"bgg-4", sbClass:"sb-4", num:"05.1",
          title:"Ciberacoso y cómo prevenirlo",
          teaser:"El ciberacoso afecta al 37% de los jóvenes adultos y sus víctimas tienen 2.5 veces más riesgo de intentar suicidarse.",
          content:`<p>El <strong>ciberacoso</strong> es el uso de tecnologías digitales para hostigar, humillar o amenazar de forma repetida. La <strong>UNESCO (2019)</strong> reporta que 1 de cada 3 estudiantes ha sido víctima de acoso escolar, y la dimensión digital amplifica sus efectos al ocurrir las 24 horas del día.</p><p>Un meta-análisis del <strong>Journal of Youth and Adolescence (Kowalski et al., 2014)</strong> identificó consecuencias graves: depresión, ansiedad y bajo rendimiento académico. Las víctimas tienen <strong>2.5 veces más probabilidades</strong> de intentar suicidarse. El "efecto de desinhibición online" (Suler, 2004) explica por qué las personas son más agresivas en entornos digitales.</p>`,
          tips:["Documenta (capturas de pantalla) cualquier incidente antes de bloquear al agresor.","Reporta el contenido abusivo directamente en la plataforma digital.","Busca apoyo en la oficina de bienestar estudiantil de tu universidad.","En Colombia, el ciberacoso puede denunciarse ante la Policía Nacional (CAI Virtual)."],
          source:"UNESCO (2019) · Kowalski et al. (2014) JYA · Suler (2004) · ICBF Colombia"
        },
        {
          emoji:"🤝", bgClass:"bgg-0", sbClass:"sb-0", num:"05.2",
          title:"Netiqueta y comunicación asertiva digital",
          teaser:"La netiqueta son las normas de cortesía en entornos digitales. Comunicarse bien en línea mejora tus relaciones y reputación profesional.",
          content:`<p>El término <strong>netiqueta</strong> (net + etiquette) fue documentado por Virginia Shea (1994) y formalizado en el <strong>RFC 1855 del IETF</strong>. Sus principios son fundamentales para el correo electrónico, redes sociales y videollamadas en contextos académicos y profesionales.</p><p>La <strong>comunicación asertiva</strong> —expresar ideas honesta y respetuosamente— es vital en entornos digitales donde la ausencia de lenguaje no verbal genera malentendidos frecuentes. Encuestas de la <strong>Universidad de Kent (UK, 2022)</strong> señalan que los correos mal redactados son una de las principales fuentes de conflicto académico.</p>`,
          tips:["Usa siempre saludo y despedida en correos académicos o profesionales.","Espera 24 horas antes de responder si estás enojado ('enfriamiento digital').","Evita usar solo mayúsculas (se percibe como gritar en digital).","En videollamadas: cuida el fondo, iluminación y silencia el micrófono cuando no hablas."],
          source:"Shea, V. (1994) · IETF RFC 1855 · Gottman Institute · University of Kent (2022)"
        }
      ]
    }
  ],
  en: [
    {
      icon:"🧠", accent:0, phClass:"ph-accent-0",
      title:"Mental Wellness in the Digital Environment",
      desc:"Technology use has profound effects on our psychological health. Explore the scientific evidence and strategies to maintain balance.",
      subs:[
        {
          emoji:"😔", bgClass:"bgg-0", sbClass:"sb-0", num:"01.1",
          title:"Mental health and social media",
          teaser:"Excessive social media use is associated with higher levels of anxiety, depression, and negative social comparison.",
          content:`<p>According to the <strong>World Health Organization (WHO)</strong>, mental health problems affect 1 in 6 people aged 10 to 19. Excessive use of digital platforms has been linked to increased anxiety, depression, and low self-esteem among university students worldwide.</p><p>A study in <strong>JAMA Pediatrics (2022)</strong> found that teens using social media more than 3 hours daily have twice the risk of developing depressive symptoms. <strong>Upward social comparison</strong> intensifies on social media as people post idealized versions of their lives, generating widespread feelings of inadequacy.</p>`,
          tips:["Set daily digital disconnection periods of at least 30 minutes.","Enable screen time tracking tools on your device.","Follow accounts that genuinely inspire you, not those that generate envy.","Seek professional support if digital use persistently affects your emotional state."],
          source:"WHO · JAMA Pediatrics 2022 · Twenge & Campbell (2019)"
        },
        {
          emoji:"😴", bgClass:"bgg-1", sbClass:"sb-1", num:"01.2",
          title:"Sleep hygiene in the digital age",
          teaser:"Blue light from screens inhibits melatonin production by up to 50%, severely affecting sleep quality.",
          content:`<p>The <strong>American Academy of Sleep Medicine (AASM)</strong> recommends 7–9 hours of sleep for young adults. Blue light emitted by LED screens inhibits <strong>melatonin</strong> —the sleep-regulating hormone— by up to <strong>50%</strong>, according to <strong>Brigham and Women's Hospital (Harvard, 2014)</strong> research.</p><p><strong>FOMO</strong> (Fear Of Missing Out) worsens the problem: many students check their phones in the early morning hours fearing they'll miss social interactions, disrupting the sleep cycle and reducing restorative REM sleep phases.</p>`,
          tips:["Stop using screens at least 60 minutes before bed.","Enable night mode or blue light filter from 9 pm onward.","Charge your phone outside your bedroom to avoid nighttime temptations.","Set Do Not Disturb mode during sleep hours."],
          source:"AASM · Harvard Medical School · Chang et al. (2014) PNAS"
        }
      ]
    },
    {
      icon:"🔒", accent:1, phClass:"ph-accent-1",
      title:"Cybersecurity and Data Protection",
      desc:"Protect yourself online: learn about the main digital threats, how they work, and what to do to safeguard your personal information.",
      subs:[
        {
          emoji:"🎣", bgClass:"bgg-1", sbClass:"sb-1", num:"02.1",
          title:"Phishing and online fraud",
          teaser:"Phishing is the most common cyber threat. 74% of security breaches involve the human element.",
          content:`<p><strong>Phishing</strong> is a social engineering technique where attackers impersonate trusted entities to steal credentials. According to <strong>Verizon DBIR 2023</strong>, 74% of security breaches involve the human element, and phishing is the most widely used attack vector globally.</p><p>University students are frequent targets through fake emails simulating educational platforms (Canvas, Moodle, Google Workspace). Warning signs include: <strong>extreme urgency</strong>, domains similar but not identical to legitimate ones, and requests for passwords via email.</p>`,
          tips:["Always verify the URL before entering credentials (HTTPS + correct domain).","Don't click on links in unsolicited emails — go directly to the website.","Enable two-factor authentication (2FA) on all important accounts.","Report suspicious messages to your educational institution."],
          source:"Verizon DBIR 2023 · CISA · Anti-Phishing Working Group · SANS Institute"
        },
        {
          emoji:"🔑", bgClass:"bgg-0", sbClass:"sb-0", num:"02.2",
          title:"Strong passwords and privacy",
          teaser:"The top 5 globally used passwords can be cracked in under 1 second with brute force attacks.",
          content:`<p>The <strong>NIST (USA)</strong> recommends passwords of at least <strong>12 characters</strong>, preferably passphrases. According to <strong>NordPass (2023)</strong>, the most used passwords are "123456", "password", and "admin" — each crackable in under 1 second with brute force attacks.</p><p>The <strong>EU GDPR</strong> guarantees your rights over personal data: access, rectification, erasure, and portability. These privacy principles are increasingly adopted globally through equivalent national legislation.</p>`,
          tips:["Use a password manager like Bitwarden, 1Password, or KeePass.","Never reuse passwords across different services.","Check if your data has been leaked at haveibeenpwned.com.","Enable 2FA with Google Authenticator or Authy."],
          source:"NIST SP 800-63B · GDPR (EU) · NordPass 2023 · EFF Security Guide"
        }
      ]
    },
    {
      icon:"⏱️", accent:2, phClass:"ph-accent-2",
      title:"Time Management and Digital Productivity",
      desc:"Technology can be your ally or your biggest distractor. Learn validated techniques to manage time and maximize your academic performance.",
      subs:[
        {
          emoji:"📱", bgClass:"bgg-2", sbClass:"sb-2", num:"03.1",
          title:"Phone addiction and digital distraction",
          teaser:"The mere visible presence of a phone reduces cognitive capacity, even when turned off.",
          content:`<p>A study by the <strong>University of Texas (Ward et al., 2017)</strong> demonstrated that the mere visible presence of a phone — even when off — reduces available cognitive capacity for concentration tasks. <strong>Gloria Mark (UC Irvine)</strong> found it takes <strong>23 minutes and 15 seconds</strong> to fully recover focus after an interruption.</p><p><strong>Nomophobia</strong> (irrational fear of being without a phone) affects <strong>66% of young adults</strong>, generating constant anxiety and reducing the ability to concentrate on high-value offline activities.</p>`,
          tips:["Apply the Pomodoro technique: 25 min focused work + 5 min break.","Use airplane mode during intense study blocks.","Physically distance your phone while studying (at least 1 meter).","Use apps like Forest, Freedom, or Cold Turkey to block distractions."],
          source:"Ward et al. (2017) JACR · Gloria Mark, UC Irvine · King's College London (2023)"
        },
        {
          emoji:"🗓️", bgClass:"bgg-3", sbClass:"sb-3", num:"03.2",
          title:"Digital productivity techniques",
          teaser:"GTD, the Eisenhower Matrix, and time-blocking: research-backed strategies for managing your academic life.",
          content:`<p><strong>Getting Things Done (GTD)</strong> by David Allen proposes capturing all tasks in a trusted external system to free mental bandwidth and reduce anxiety. The <strong>Eisenhower Matrix</strong> classifies tasks by urgency and importance, validated in research by Claessens et al. (2010) in the <em>Journal of Vocational Behavior</em>.</p><p><strong>Time-blocking</strong> — assigning fixed time slots to types of tasks — is documented by Cal Newport in <em>Deep Work (2016)</em> and confirmed by <strong>Drexel University</strong> studies in university academic environments.</p>`,
          tips:["Use Google Calendar or Notion to plan your week with time blocks.","Spend the first 10 minutes of the day reviewing and prioritizing tasks.","Reserve peak mental energy times for your most demanding cognitive tasks.","Do a weekly review every Sunday to adjust your planning."],
          source:"Allen, D. (2001) GTD · Newport, C. (2016) Deep Work · Claessens et al. (2010) JVB"
        }
      ]
    },
    {
      icon:"🌐", accent:3, phClass:"ph-accent-3",
      title:"Digital Footprint and Online Identity",
      desc:"Everything you post on the internet leaves a permanent mark. Learn to build a positive digital identity and protect your online reputation.",
      subs:[
        {
          emoji:"👣", bgClass:"bgg-3", sbClass:"sb-3", num:"04.1",
          title:"What is a digital footprint?",
          teaser:"The average user spends 6 hours and 37 minutes online daily, generating enormous volumes of behavioral data.",
          content:`<p>A <strong>digital footprint</strong> includes: <em>active</em> data (what you consciously publish: posts, photos, forms) and <em>passive</em> data (collected without your direct action: cookies, browsing history, image metadata, app usage patterns).</p><p>According to <strong>Digital 2024 (We Are Social & Hootsuite)</strong>, the average user spends <strong>6 hours and 37 minutes</strong> online daily. The <strong>WEF</strong> estimates that by 2025, <strong>463 exabytes</strong> of data will be generated daily globally. Employers and algorithms use your digital footprint to make decisions about you.</p>`,
          tips:["Google your name periodically to review what public information exists about you.","Review and adjust privacy settings on all your social networks.","Use privacy-focused browsers like Brave or Firefox with extensions.","Think before posting: would you be uncomfortable if an employer saw this in 5 years?"],
          source:"We Are Social Digital 2024 · WEF Data Economy Report · ENISA"
        },
        {
          emoji:"🏆", bgClass:"bgg-4", sbClass:"sb-4", num:"04.2",
          title:"Building your digital personal brand",
          teaser:"85% of jobs are filled through networking. Your digital profile is the first impression you make on recruiters.",
          content:`<p>The concept of <strong>personal branding</strong> is fundamental in today's job market. According to <strong>LinkedIn (2023)</strong>, <strong>85%</strong> of jobs are filled through networking, and your digital profile is the first impression you make on recruiters and hiring managers.</p><p>Research by <strong>Dorie Clark (HBR, 2021)</strong> shows professionals with an active, coherent digital presence are up to 3 times more likely to be contacted for opportunities. Recruiters check an average of <strong>3 social networks</strong> per candidate during selection processes (CareerBuilder, 2023).</p>`,
          tips:["Optimize your LinkedIn profile with a professional photo and clear summary.","Publish valuable content related to your area of study or passions.","Participate in digital academic communities in your discipline.","Build a digital portfolio (GitHub, Behance, personal website)."],
          source:"LinkedIn Talent Trends 2023 · Clark, D. HBR 2021 · CareerBuilder 2023"
        }
      ]
    },
    {
      icon:"💬", accent:4, phClass:"ph-accent-4",
      title:"Healthy Communication and Digital Communities",
      desc:"Digital interactions have real rules and consequences. Learn assertive communication, recognize cyberbullying, and build positive communities.",
      subs:[
        {
          emoji:"😡", bgClass:"bgg-4", sbClass:"sb-4", num:"05.1",
          title:"Cyberbullying and how to prevent it",
          teaser:"Cyberbullying affects 37% of young adults. Victims are 2.5 times more likely to attempt suicide.",
          content:`<p><strong>Cyberbullying</strong> is the repeated use of digital technologies to harass, humiliate, or threaten others. <strong>UNESCO (2019)</strong> reports that 1 in 3 students has been a victim of bullying, and the digital dimension amplifies its effects by occurring 24 hours a day with no safe refuge.</p><p>A meta-analysis in the <strong>Journal of Youth and Adolescence (Kowalski et al., 2014)</strong> identified severe consequences: depression, anxiety, poor academic performance. Victims are <strong>2.5 times more likely</strong> to attempt suicide. Suler's "online disinhibition effect" (2004) explains why people are more aggressive in digital environments.</p>`,
          tips:["Document (screenshots) any bullying incident before blocking the aggressor.","Report abusive content directly on the digital platform.","Seek support from your university's student wellness office.","In the US, report cyberbullying to StopBullying.gov or local law enforcement."],
          source:"UNESCO (2019) · Kowalski et al. (2014) JYA · Suler (2004) · StopBullying.gov"
        },
        {
          emoji:"🤝", bgClass:"bgg-0", sbClass:"sb-0", num:"05.2",
          title:"Netiquette and assertive digital communication",
          teaser:"Netiquette is the code of digital courtesy. Communicating well online improves your relationships and professional reputation.",
          content:`<p>The term <strong>netiquette</strong> (net + etiquette) was first documented by Virginia Shea (1994) and formalized in <strong>IETF RFC 1855</strong>. Its principles remain essential for email, social media, and video calls in academic and professional contexts.</p><p><strong>Assertive communication</strong> — expressing ideas honestly and respectfully — is vital in digital environments where the absence of non-verbal language frequently generates misunderstandings. Surveys from the <strong>University of Kent (UK, 2022)</strong> show poorly written emails are a major source of academic conflict.</p>`,
          tips:["Always use a greeting and farewell in academic or professional emails.","Wait 24 hours before responding if you're angry ('digital cool-down').","Avoid ALL CAPS in messages (it's perceived as shouting in digital contexts).","In video calls: manage your background, lighting, and mute when not speaking."],
          source:"Shea, V. (1994) · IETF RFC 1855 · Gottman Institute · University of Kent (2022)"
        }
      ]
    }
  ]
};

/* ═══════════════════════════════════════
   3. DATA DE PREGUNTAS ES/EN
═══════════════════════════════════════ */
const QUIZ = {
  es: [
    { q:"¿Cuántos minutos tarda en promedio recuperar la concentración plena después de una interrupción digital?", opts:["5 minutos","10 minutos","23 minutos","45 minutos"], a:2, fb:"La investigación de Gloria Mark (UC Irvine) demostró que se necesitan ~23 minutos y 15 segundos para recuperar el nivel de concentración previo a una interrupción digital." },
    { q:"Según el DBIR 2023 de Verizon, ¿qué porcentaje de brechas de seguridad involucran el factor humano?", opts:["34%","51%","74%","92%"], a:2, fb:"El 74% de las brechas de seguridad involucran el factor humano. Por eso el phishing —que manipula a las personas— sigue siendo el vector de ataque más efectivo." },
    { q:"¿Cuál es la señal MÁS importante para identificar un correo de phishing?", opts:["Tiene imágenes adjuntas","Llega fuera del horario laboral","Genera urgencia extrema y pide credenciales","Tiene más de 500 palabras de texto"], a:2, fb:"La urgencia extrema combinada con solicitudes de credenciales es la señal clásica del phishing. Los atacantes crean presión para que actúes sin pensar." },
    { q:"¿Cuántas horas diarias en promedio pasa en línea un usuario según Digital 2024?", opts:["2h 30min","4h 15min","6h 37min","9h 10min"], a:2, fb:"Según Digital 2024 (We Are Social & Hootsuite), el usuario promedio pasa 6 horas y 37 minutos en línea al día, generando una enorme huella digital pasiva y activa." },
    { q:"¿Qué es la 'netiqueta'?", opts:["Un tipo de red social privada","Normas de cortesía en entornos digitales","Un sistema de seguridad para redes","Un método de productividad digital"], a:1, fb:"La netiqueta (net + etiquette) son las normas de cortesía y comportamiento esperado en entornos digitales: correo, redes sociales, videollamadas y más." },
    { q:"Según la OMS, ¿cuántas personas entre 10-19 años tienen problemas de salud mental?", opts:["1 de cada 20","1 de cada 10","1 de cada 6","1 de cada 3"], a:2, fb:"La OMS reporta que los problemas de salud mental afectan a 1 de cada 6 jóvenes entre 10 y 19 años, y el uso digital excesivo puede ser un factor agravante importante." },
    { q:"¿Cuál es la PEOR práctica para la higiene del sueño digital?", opts:["Alejar el teléfono del dormitorio","Activar el modo noche del dispositivo","Revisar redes sociales en la cama como 'relajación'","Silenciar notificaciones nocturnas"], a:2, fb:"Revisar redes sociales antes de dormir activa el cerebro en lugar de relajarlo y la luz azul inhibe la melatonina hasta un 50%. Es la peor práctica para el sueño." },
    { q:"¿Qué hace la técnica Pomodoro?", opts:["Organiza tareas por importancia y urgencia","Alterna bloques de trabajo enfocado con pausas cortas","Registra el tiempo total trabajado al día","Clasifica emails por prioridad automáticamente"], a:1, fb:"La técnica Pomodoro consiste en trabajar 25 minutos de forma concentrada, seguidos de 5 minutos de pausa. Ayuda a mantener el foco y evitar la fatiga mental." }
  ],
  en: [
    { q:"How many minutes does it take on average to fully regain concentration after a digital interruption?", opts:["5 minutes","10 minutes","23 minutes","45 minutes"], a:2, fb:"Gloria Mark's research (UC Irvine) showed it takes approximately 23 minutes and 15 seconds to recover the level of focus prior to a digital interruption." },
    { q:"According to Verizon's DBIR 2023, what percentage of security breaches involve the human element?", opts:["34%","51%","74%","92%"], a:2, fb:"74% of security breaches involve the human element. This is why phishing — which manipulates people directly — remains the most effective attack vector worldwide." },
    { q:"Which is the MOST important warning sign to identify a phishing email?", opts:["It contains image attachments","It arrives outside business hours","It creates extreme urgency and asks for credentials","It has more than 500 words of text"], a:2, fb:"Extreme urgency combined with credential requests is the classic phishing signal. Attackers create pressure so you act without thinking critically." },
    { q:"How many hours daily does the average user spend online according to Digital 2024?", opts:["2h 30min","4h 15min","6h 37min","9h 10min"], a:2, fb:"According to Digital 2024 (We Are Social & Hootsuite), the average user spends 6 hours and 37 minutes online daily, generating an enormous digital footprint." },
    { q:"What is 'netiquette'?", opts:["A type of private social network","Norms of courtesy in digital environments","A security system for networks","A digital productivity method"], a:1, fb:"Netiquette (net + etiquette) is the code of courtesy and expected behavior in digital environments: email, social media, video calls, and more." },
    { q:"According to the WHO, how many people aged 10-19 have mental health issues?", opts:["1 in 20","1 in 10","1 in 6","1 in 3"], a:2, fb:"The WHO reports that mental health problems affect 1 in 6 young people aged 10 to 19, and excessive digital use can be an important aggravating factor." },
    { q:"Which is the WORST digital sleep hygiene practice?", opts:["Keeping the phone away from the bedroom","Enabling night mode","Checking social media in bed as 'relaxation'","Silencing nighttime notifications"], a:2, fb:"Checking social media before bed activates the brain instead of relaxing it, and blue light inhibits melatonin by up to 50%. It's the worst sleep practice." },
    { q:"What does the Pomodoro technique do?", opts:["Organizes tasks by importance and urgency","Alternates focused work blocks with short breaks","Tracks total time worked per day","Classifies emails by priority automatically"], a:1, fb:"The Pomodoro technique involves 25 minutes of concentrated work followed by 5-minute breaks. It helps maintain focus and prevent mental fatigue effectively." }
  ]
};

/* ═══════════════════════════════════════
   4. Referencia
═══════════════════════════════════════ */
const REFS = [
  { mod:"Módulo 1 / Module 1", title:"WHO — Mental health of adolescents", authors:"World Health Organization", src:"who.int", yr:"2023" },
  { mod:"Módulo 1 / Module 1", title:"Association between social media use and depression", authors:"Twenge, J.M., & Campbell, W.K.", src:"Social Psychiatry and Psychiatric Epidemiology", yr:"2019" },
  { mod:"Módulo 1 / Module 1", title:"Evening use of light-emitting eReaders negatively affects sleep", authors:"Chang, A. et al.", src:"PNAS (Harvard)", yr:"2014" },
  { mod:"Módulo 1 / Module 1", title:"Healthy Sleep Duration Recommendations", authors:"American Academy of Sleep Medicine", src:"Journal of Clinical Sleep Medicine", yr:"2021" },
  { mod:"Módulo 2 / Module 2", title:"Data Breach Investigations Report (DBIR 2023)", authors:"Verizon Business", src:"Verizon Enterprise", yr:"2023" },
  { mod:"Módulo 2 / Module 2", title:"NIST Special Publication 800-63B — Digital Identity Guidelines", authors:"National Institute of Standards and Technology", src:"nvlpubs.nist.gov", yr:"2020" },
  { mod:"Módulo 2 / Module 2", title:"Top 200 Most Common Passwords 2023", authors:"NordPass Research Team", src:"nordpass.com", yr:"2023" },
  { mod:"Módulo 2 / Module 2", title:"General Data Protection Regulation (GDPR)", authors:"European Parliament and Council", src:"EUR-Lex", yr:"2018" },
  { mod:"Módulo 3 / Module 3", title:"Brain Drain: The Mere Presence of Smartphone Reduces Cognitive Capacity", authors:"Ward, A., Duke, K., Gneezy, A., & Bos, M.", src:"Journal of the Association for Consumer Research", yr:"2017" },
  { mod:"Módulo 3 / Module 3", title:"Deep Work: Rules for Focused Success in a Distracted World", authors:"Newport, Cal", src:"Grand Central Publishing", yr:"2016" },
  { mod:"Módulo 3 / Module 3", title:"Getting Things Done: The Art of Stress-Free Productivity", authors:"Allen, David", src:"Penguin Books", yr:"2001" },
  { mod:"Módulo 3 / Module 3", title:"A review of the time management literature", authors:"Claessens, B. et al.", src:"Journal of Vocational Behavior", yr:"2010" },
  { mod:"Módulo 4 / Module 4", title:"Digital 2024 Global Overview Report", authors:"We Are Social & Hootsuite", src:"wearesocial.com", yr:"2024" },
  { mod:"Módulo 4 / Module 4", title:"The Future of Jobs Report — Data Economy", authors:"World Economic Forum (WEF)", src:"weforum.org", yr:"2023" },
  { mod:"Módulo 4 / Module 4", title:"Reinventing Your Personal Brand", authors:"Clark, Dorie", src:"Harvard Business Review", yr:"2021" },
  { mod:"Módulo 5 / Module 5", title:"Cyberbullying Among Adolescents: A Comprehensive Review", authors:"Kowalski, R.M. et al.", src:"Journal of Youth and Adolescence", yr:"2014" },
  { mod:"Módulo 5 / Module 5", title:"School Violence and Bullying: Global Status Report", authors:"UNESCO", src:"UNESCO Publishing", yr:"2019" },
  { mod:"Módulo 5 / Module 5", title:"Netiquette", authors:"Shea, Virginia", src:"Albion Books / RFC 1855 (IETF)", yr:"1994" }
];

/* ═══════════════════════════════════════
   5. Estado
═══════════════════════════════════════ */
let lang = "es";
let activeModule = 0;
let quiz = { idx: 0, score: 0, answered: false };

/* ═══════════════════════════════════════
   6. SISTEMA DE PARTÍCULAS
═══════════════════════════════════════ */
function initParticles() {
  const canvas = document.getElementById("particleCanvas");
  const ctx = canvas.getContext("2d");
  let W, H, particles = [], mouse = { x: -1000, y: -1000 };

  function resize() { W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; }
  resize();
  window.addEventListener("resize", resize);
  window.addEventListener("mousemove", e => { mouse.x = e.clientX; mouse.y = e.clientY; });

  const colors = ["rgba(0,245,196,", "rgba(77,159,255,", "rgba(155,109,255,", "rgba(255,95,160,"];

  class Particle {
    constructor() { this.reset(true); }
    reset(init) {
      this.x = Math.random() * W;
      this.y = init ? Math.random() * H : H + 20;
      this.vx = (Math.random() - 0.5) * 0.3;
      this.vy = -Math.random() * 0.5 - 0.15;
      this.r = Math.random() * 1.5 + 0.4;
      this.alpha = Math.random() * 0.5 + 0.15;
      this.color = colors[Math.floor(Math.random() * colors.length)];
      this.life = 0;
      this.maxLife = Math.random() * 300 + 150;
    }
    update() {
      this.life++;
      const dx = mouse.x - this.x, dy = mouse.y - this.y;
      const dist = Math.sqrt(dx*dx + dy*dy);
      if (dist < 120) {
        const force = (120 - dist) / 120 * 0.012;
        this.vx -= dx / dist * force;
        this.vy -= dy / dist * force;
      }
      this.vx *= 0.99; this.vy *= 0.99;
      this.x += this.vx; this.y += this.vy;
      if (this.life > this.maxLife || this.y < -20 || this.x < -20 || this.x > W + 20) this.reset(false);
    }
    draw() {
      const a = this.life < 30 ? (this.life/30) * this.alpha : this.life > this.maxLife - 30 ? ((this.maxLife - this.life)/30) * this.alpha : this.alpha;
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.r, 0, Math.PI * 2);
      ctx.fillStyle = this.color + a + ")";
      ctx.fill();
    }
  }

  for (let i = 0; i < 90; i++) particles.push(new Particle());

  function loop() {
    ctx.clearRect(0, 0, W, H);
    // Connection lines
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const dx = particles[i].x - particles[j].x;
        const dy = particles[i].y - particles[j].y;
        const d = Math.sqrt(dx*dx + dy*dy);
        if (d < 100) {
          ctx.strokeStyle = `rgba(0,245,196,${0.04 * (1 - d/100)})`;
          ctx.lineWidth = 0.5;
          ctx.beginPath();
          ctx.moveTo(particles[i].x, particles[i].y);
          ctx.lineTo(particles[j].x, particles[j].y);
          ctx.stroke();
        }
      }
    }
    particles.forEach(p => { p.update(); p.draw(); });
    requestAnimationFrame(loop);
  }
  loop();
}

/* ═══════════════════════════════════════
   7. Cursor Personal
═══════════════════════════════════════ */
function initCursor() {
  const cursor = document.getElementById("cursor");
  const trail = document.getElementById("cursorTrail");
  if (!cursor) return;

  let cx = 0, cy = 0, tx = 0, ty = 0;

  document.addEventListener("mousemove", e => {
    tx = e.clientX; ty = e.clientY;
    trail.style.left = tx + "px";
    trail.style.top = ty + "px";
  });

  function animateCursor() {
    cx += (tx - cx) * 0.18;
    cy += (ty - cy) * 0.18;
    cursor.style.left = cx + "px";
    cursor.style.top = cy + "px";
    requestAnimationFrame(animateCursor);
  }
  animateCursor();

  document.addEventListener("mousedown", () => { cursor.style.transform = "translate(-50%,-50%) scale(0.85)"; });
  document.addEventListener("mouseup", () => { cursor.style.transform = "translate(-50%,-50%) scale(1)"; });
}

/* ═══════════════════════════════════════
   8. CARGADOR
═══════════════════════════════════════ */
function initLoader() {
  setTimeout(() => {
    document.getElementById("loader").classList.add("out");
    animateCounters();
  }, 1600);
}

/* ═══════════════════════════════════════
   9. CONTADORES
═══════════════════════════════════════ */
function animateCounters() {
  document.querySelectorAll(".counter-num").forEach(el => {
    const target = parseInt(el.dataset.target);
    let current = 0;
    const step = target / 40;
    const interval = setInterval(() => {
      current = Math.min(current + step, target);
      el.textContent = Math.floor(current);
      if (current >= target) clearInterval(interval);
    }, 30);
  });
}

/* ═══════════════════════════════════════
   10. BOTON MARQUEE
═══════════════════════════════════════ */
function initMarquee() {
  const items = ["🧠 Bienestar Mental","🔒 Ciberseguridad","⏱️ Gestión del Tiempo","🌐 Huella Digital","💬 Comunicación Sana","📚 Fuentes Académicas","🎓 Para Universitarios","🌍 Bilingüe ES/EN"];
  const inner = document.getElementById("marqueeInner");
  const doubled = [...items, ...items];
  inner.innerHTML = doubled.map(item => `
    <div class="marquee-item"><div class="marquee-dot"></div><span>${item}</span></div>
  `).join("");
}

/* ═══════════════════════════════════════
   11. i18n Actualización
═══════════════════════════════════════ */
function applyTranslations() {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (T[lang][key] !== undefined) el.textContent = T[lang][key];
  });
}

/* ═══════════════════════════════════════
   12. Render modulo
═══════════════════════════════════════ */
function renderModules() {
  const area = document.getElementById("modPanelArea");
  const mods = MODULES[lang];

  area.innerHTML = "";
  mods.forEach((mod, mi) => {
    const panel = document.createElement("div");
    panel.className = `mod-panel${mi === activeModule ? " active" : ""}`;
    panel.innerHTML = `
      <div class="panel-hero ${mod.phClass}">
        <div class="ph-row">
          <div class="ph-icon-big">${mod.icon}</div>
          <div class="ph-text">
            <h2>${mod.title}</h2>
            <p>${mod.desc}</p>
          </div>
        </div>
      </div>
      <div class="subs-grid">
        ${mod.subs.map((sub, si) => `
          <div class="sub-card" data-key="${mi}-${si}">
            <div class="sub-banner ${sub.bgClass} ${sub.sbClass}">
              <span class="sub-emoji">${sub.emoji}</span>
            </div>
            <div class="sub-body">
              <div class="sub-num">${sub.num}</div>
              <h3 class="sub-title">${sub.title}</h3>
              <p class="sub-teaser">${sub.teaser}</p>
              <div class="sub-toggle">
                <span class="sub-toggle-text">${T[lang].read_more}</span>
                <span class="sub-chevron">▾</span>
              </div>
            </div>
            <div class="sub-content">
              ${sub.content}
              <div class="tips-box">
                ${sub.tips.map(t => `<div class="tip-row"><div class="tip-gem"></div><span>${t}</span></div>`).join("")}
              </div>
              <div class="source-chip">📎 ${sub.source}</div>
            </div>
          </div>
        `).join("")}
      </div>
    `;
    area.appendChild(panel);

    // Subsection toggle
    panel.querySelectorAll(".sub-card").forEach(card => {
      card.addEventListener("click", () => {
        const content = card.querySelector(".sub-content");
        const toggleText = card.querySelector(".sub-toggle-text");
        const isOpen = card.classList.contains("open");

        panel.querySelectorAll(".sub-card.open").forEach(c => {
          if (c !== card) {
            c.classList.remove("open");
            c.querySelector(".sub-content").classList.remove("show");
            c.querySelector(".sub-toggle-text").textContent = T[lang].read_more;
          }
        });

        card.classList.toggle("open", !isOpen);
        content.classList.toggle("show", !isOpen);
        toggleText.textContent = !isOpen ? T[lang].read_less : T[lang].read_more;
      });
    });
  });

  // Sidebar tabs
  document.querySelectorAll(".mod-tab").forEach((tab, i) => {
    tab.classList.toggle("active", i === activeModule);
    const nameEl = tab.querySelector(".mt-name");
    if (nameEl) nameEl.textContent = T[lang][`m${i+1}`];
  });
}

/* ═══════════════════════════════════════
   13. Render QUIZ
═══════════════════════════════════════ */
function renderQuiz() {
  const wrapper = document.getElementById("quizWrapper");
  const questions = QUIZ[lang];
  const total = questions.length;

  if (quiz.idx >= total) { renderQuizResult(quiz.score, total); return; }

  const q = questions[quiz.idx];
  const letters = ["A","B","C","D"];

  wrapper.innerHTML = `
    <div class="qz-prog">
      <div class="qz-steps">
        ${questions.map((_,i) => `<div class="qz-step ${i < quiz.idx ? "done" : i === quiz.idx ? "current" : ""}"></div>`).join("")}
      </div>
      <div class="qz-label">${T[lang].q_label} ${quiz.idx+1} ${T[lang].of_label} ${total}</div>
    </div>
    <div class="qz-card">
      <div class="qz-qnum">${T[lang].q_label} ${String(quiz.idx+1).padStart(2,"0")}</div>
      <p class="qz-question">${q.q}</p>
      <div class="qz-opts">
        ${q.opts.map((opt,i) => `
          <button class="qz-opt" data-i="${i}">
            <span class="qz-letter">${letters[i]}</span>
            <span>${opt}</span>
          </button>
        `).join("")}
      </div>
      <div class="qz-feedback" id="qzFeedback"></div>
      <div class="qz-nav">
        <button class="qz-next" id="qzNext">
          ${quiz.idx+1 < total ? T[lang].next_btn : T[lang].finish_btn}
        </button>
      </div>
    </div>
  `;

  wrapper.querySelectorAll(".qz-opt").forEach(btn => {
    btn.addEventListener("click", () => {
      if (quiz.answered) return;
      quiz.answered = true;
      const chosen = parseInt(btn.dataset.i);
      const isOk = chosen === q.a;
      if (isOk) quiz.score++;

      wrapper.querySelectorAll(".qz-opt").forEach((b, i) => {
        b.disabled = true;
        if (i === q.a) b.classList.add("correct");
        if (i === chosen && !isOk) b.classList.add("wrong");
      });

      const fb = document.getElementById("qzFeedback");
      fb.className = `qz-feedback show ${isOk ? "ok" : "bad"}`;
      fb.innerHTML = `<strong>${isOk ? T[lang].fb_correct : T[lang].fb_wrong}</strong> ${q.fb}`;

      const next = document.getElementById("qzNext");
      next.classList.add("show");
      next.addEventListener("click", () => {
        quiz.idx++;
        quiz.answered = false;
        renderQuiz();
      });
    });
  });
}

function renderQuizResult(score, total) {
  const wrapper = document.getElementById("quizWrapper");
  const pct = Math.round((score/total)*100);
  let emoji, titleKey, msgKey;
  if (pct===100){ emoji="🏆"; titleKey="res_perfect"; msgKey="res_msg_perfect"; }
  else if (pct>=75){ emoji="🌟"; titleKey="res_good"; msgKey="res_msg_good"; }
  else if (pct>=50){ emoji="💪"; titleKey="res_ok"; msgKey="res_msg_ok"; }
  else { emoji="📚"; titleKey="res_low"; msgKey="res_msg_low"; }

  wrapper.innerHTML = `
    <div class="qz-result">
      <span class="qz-result-emoji">${emoji}</span>
      <div class="qz-result-score">${score}/${total}</div>
      <div class="qz-result-title">${T[lang][titleKey]}</div>
      <p class="qz-result-msg">${T[lang][msgKey]}</p>
      <button class="qz-retry" id="qzRetry">${T[lang].retry}</button>
    </div>
  `;
  document.getElementById("qzRetry").addEventListener("click", () => {
    quiz = { idx:0, score:0, answered:false };
    renderQuiz();
  });
}

/* ═══════════════════════════════════════
   14. RENDER REFERENCIAS
═══════════════════════════════════════ */
function renderRefs() {
  const grid = document.getElementById("refsGrid");
  grid.innerHTML = REFS.map(r => `
    <div class="ref-card reveal-up">
      <div class="rc-mod">${r.mod}</div>
      <div class="rc-title">${r.title}</div>
      <div class="rc-authors">${r.authors}</div>
      <div class="rc-source">📎 ${r.src}</div>
      <div class="rc-year">${r.yr}</div>
    </div>
  `).join("");
}

/* ═══════════════════════════════════════
   15. REVERSA DE SCROLL
═══════════════════════════════════════ */
function initReveal() {
  const obs = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("in"); obs.unobserve(e.target); }
    });
  }, { threshold: 0.1 });
  document.querySelectorAll(".reveal-up").forEach((el,i) => {
    el.style.transitionDelay = `${(i % 6) * 0.07}s`;
    obs.observe(el);
  });
}

/* ═══════════════════════════════════════
   16. NAV + SCROLL
═══════════════════════════════════════ */
function initNav() {
  const nav = document.getElementById("nav");
  const backTop = document.getElementById("backTop");
  const hamburger = document.getElementById("hamburger");
  const navLinks = document.getElementById("navLinks");

  window.addEventListener("scroll", () => {
    nav.classList.toggle("scrolled", window.scrollY > 60);
    backTop.classList.toggle("show", window.scrollY > 400);
  });

  backTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  hamburger.addEventListener("click", () => {
    hamburger.classList.toggle("open");
    navLinks.classList.toggle("open");
  });
  navLinks.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    hamburger.classList.remove("open"); navLinks.classList.remove("open");
  }));
}

/* ═══════════════════════════════════════
   17. LANG SWITCH
═══════════════════════════════════════ */
function initLang() {
  const pill = document.querySelector(".lang-pill");
  document.querySelectorAll(".lbtn").forEach(btn => {
    btn.addEventListener("click", () => {
      const newLang = btn.dataset.lang;
      if (newLang === lang) return;
      lang = newLang;
      document.querySelectorAll(".lbtn").forEach(b => b.classList.toggle("active", b.dataset.lang === lang));
      pill.classList.toggle("en-active", lang === "en");
      document.documentElement.lang = lang;
      applyTranslations();
      renderModules();
      quiz = { idx:0, score:0, answered:false };
      renderQuiz();
      setTimeout(initReveal, 100);
    });
  });
}

/* ═══════════════════════════════════════
   18. TABLA MODULO
═══════════════════════════════════════ */
function initModuleTabs() {
  document.querySelector(".mod-sidebar").addEventListener("click", e => {
    const tab = e.target.closest(".mod-tab");
    if (!tab) return;
    const idx = parseInt(tab.dataset.m);
    if (idx === activeModule) return;
    activeModule = idx;
    renderModules();
    setTimeout(initReveal, 100);
  });
}

/* ═══════════════════════════════════════
   19. BOTONES MAGNETICOS
═══════════════════════════════════════ */
function initMagnetic() {
  document.querySelectorAll(".magnetic").forEach(el => {
    el.addEventListener("mousemove", e => {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;
      el.style.transform = `translate(${x * 0.2}px, ${y * 0.2}px)`;
    });
    el.addEventListener("mouseleave", () => {
      el.style.transform = "";
    });
  });
}

/* ═══════════════════════════════════════
   20. INICIAR
═══════════════════════════════════════ */
document.addEventListener("DOMContentLoaded", () => {
  initLoader();
  initParticles();
  initCursor();
  initNav();
  initLang();
  initModuleTabs();
  initMarquee();
  renderModules();
  renderQuiz();
  renderRefs();
  initMagnetic();
  setTimeout(initReveal, 1700);
});
