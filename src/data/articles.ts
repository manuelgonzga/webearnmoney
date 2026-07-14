export type ArticleSection = {
  id: string;
  heading: string;
  content: string;
  subsections?: {
    heading: string;
    content: string;
  }[];
};

export type ArticleContent = {
  title: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  excerpt: string;
  sections: ArticleSection[];
  relatedArticleSlugs: string[];
  relatedAppSlugs: string[];
};

export type Article = {
  slug: string;
  category: string;
  publishedAt: string;
  updatedAt: string;
  readingTimeMinutes: number;
  youtubeId?: string;
  es: ArticleContent;
  en: ArticleContent;
};

export const articles: Article[] = [
  {
    slug: 'honeygain-tutorial-cuanto-se-gana',
    category: 'guias',
    publishedAt: '2026-07-14',
    updatedAt: '2026-07-14',
    readingTimeMinutes: 6,
    youtubeId: '5vHuYz6wZ3g',
    es: {
      title: 'Honeygain: La VERDAD de cuánto se gana (Tutorial completo 2026)',
      metaTitle: 'Honeygain: cuánto se gana de verdad · Tutorial completo 2026',
      metaDescription: 'Descubre cuánto se gana realmente con Honeygain, cómo funciona su panel de control, trucos para cobrar más rápido y si merece la pena en 2026.',
      keywords: 'honeygain, ganar dinero con internet, ancho de banda pasivo, honeygain opiniones, honeygain cuánto se gana, tutorial honeygain, ingresos pasivos',
      excerpt: 'Te explico cuánto se gana realmente con Honeygain, cómo funciona su panel paso a paso y los trucos para llegar al mínimo de retiro mucho antes.',
      relatedArticleSlugs: [],
      relatedAppSlugs: ['honeygain', 'pawnsapp'],
      sections: [
        {
          id: 'que-es-honeygain',
          heading: 'Qué es Honeygain y por qué todo el mundo habla de ella',
          content: 'Honeygain es una aplicación que seguro has visto un montón de veces por internet, a menudo con promesas un poco exageradas. En esencia, te permite ganar dinero en automático vendiendo el internet que te sobra.\n\nLa app sí funciona y sí cumple lo que promete. Pero las capturas de pantalla con cientos de dólares semanales que ves por internet no son la realidad de un usuario normal. En este artículo te cuento exactamente qué esperar y cómo sacarle el máximo partido de forma realista para que no tardes una eternidad en cobrar.',
        },
        {
          id: 'panel-de-control',
          heading: 'El panel de control por dentro',
          content: 'Una vez que creas tu cuenta, el panel principal te muestra el famoso panal de abejas con tu balance actual en créditos. La conversión es muy sencilla: cada 1.000 créditos equivalen exactamente a un dólar.\n\nEn el modo tradicional de la aplicación, el mínimo que necesitas acumular para poder retirar tu dinero es de $20. Junto al balance verás una barra de progreso que te indica el porcentaje que ya llevas completado. Si solo usas un dispositivo, vas a tener que armarte de paciencia porque la barra avanza despacio.\n\nMás abajo encontrarás la gráfica de rendimiento de los últimos 30 días, que divide tus puntos en <em>gathering</em> (lo que produce tu internet por sí solo) y <em>winnings</em> (premios adicionales que vas acumulando).',
        },
        {
          id: 'lucky-pot',
          heading: 'El truco del Lucky Pot: créditos gratis cada día',
          content: 'Este es el primer truco obligatorio si quieres llegar al mínimo de retiro en un tiempo razonable.\n\nEn la parte derecha del panel verás el icono de un tarro de miel amarillo: el Lucky Pot. Solo por tener la aplicación activa, una vez al día se desbloquea este botón. Al pulsarlo se abre un juego rápido que te regala créditos aleatorios. A veces te dan solo 10 o 20 créditos, pero de vez en cuando te toca una cantidad mayor.\n\nNo cuesta nada, lleva dos segundos y ayuda a empujar esa barra de retiro. Hazlo todos los días sin excepción.',
        },
        {
          id: 'modo-jumptask',
          heading: 'Modo Honeygain vs modo JumpTask: cuál te conviene',
          content: 'En la parte de arriba del panel verás un pequeño interruptor para cambiar entre dos modos: Honeygain y JumpTask.\n\nEl modo Honeygain es el clásico: acumulas créditos y cuando llegas a los $20 los cobras por PayPal.\n\nEl modo JumpTask funciona como un monedero digital y tiene una ventaja directa muy clara: elimina el mínimo de retiro. No hace falta esperar a acumular los $20. Si llevas unos días y tienes un par de dólares acumulados, puedes retirarlos a tu billetera virtual cuando quieras y sin restricciones.\n\nSi no quieres esperar semanas para ver tu primer cobro, JumpTask es la opción más práctica.',
        },
        {
          id: 'mas-dispositivos',
          heading: 'El único secreto real: conectar más dispositivos',
          content: 'En la sección de logros y retos del panel encontrarás tu enlace de invitados. Honeygain te da una comisión del 25% de lo que generen las personas que invites. Y aquí hay que ser claros: la gente que sube capturas cobrando cientos de dólares a la semana es porque tienen una red enorme de referidos.\n\nSi ese no es tu caso, el único secreto real para avanzar rápido es conectar más dispositivos. Instala la aplicación con tu misma cuenta en tu teléfono, en la laptop y en la computadora de escritorio. Al tener varios dispositivos compartiendo datos a la vez hacia el mismo panel central, la velocidad de tus ingresos se multiplica de forma totalmente automática.',
        },
        {
          id: 'bono-bienvenida',
          heading: 'Cómo empezar con $5 de regalo',
          content: 'Si te registras a través de un enlace de invitación, la plataforma te regala un bono de bienvenida de $5 directo a tu balance. Te soy sincero: empezar desde cero en esta app se hace un poco cuesta arriba, así que esos $5 iniciales marcan una diferencia enorme.\n\nPuedes llevarte esos 5$ de regalo registrándote desde <a href="https://join.honeygain.com/MANUEAD602" target="_blank" rel="noopener noreferrer" class="text-emerald-600 dark:text-emerald-400 font-semibold hover:underline">este enlace</a> o cualquier otro que encuentres, pero asegúrate de usar uno para no empezar con el balance a cero.',
        },
        {
          id: 'conclusion',
          heading: 'Conclusión: ¿merece la pena?',
          content: 'No dejes tu trabajo por esto, no te vas a hacer millonario. Míralo como una herramienta muy modesta de ingresos pasivos.\n\nAl final de unos meses te servirá para pagarte alguna suscripción, un juego o darte algún capricho, con la ventaja de que se genera literalmente sin hacer nada, usando datos que de todas formas ya estás pagando y que ibas a desperdiciar.\n\nSi quieres probarla con los pies en la tierra y llevarte esos $5 de regalo para empezar, <a href="https://join.honeygain.com/MANUEAD602" target="_blank" rel="noopener noreferrer" class="text-emerald-600 dark:text-emerald-400 font-semibold hover:underline">haz clic aquí para crear tu cuenta</a>.',
        },
      ],
    },
    en: {
      title: 'Honeygain: The TRUTH about how much you earn (Complete 2026 Tutorial)',
      metaTitle: 'Honeygain: how much you really earn · Complete 2026 tutorial',
      metaDescription: 'Find out how much you actually earn with Honeygain, how the dashboard works, tricks to cash out faster, and whether it is worth it in 2026.',
      keywords: 'honeygain, earn money with internet, passive bandwidth, honeygain review, honeygain how much earn, honeygain tutorial, passive income',
      excerpt: 'A clear breakdown of how much Honeygain actually pays, how the dashboard works step by step, and the tricks to reach the withdrawal minimum much faster.',
      relatedArticleSlugs: [],
      relatedAppSlugs: ['honeygain', 'pawnsapp'],
      sections: [
        {
          id: 'what-is-honeygain',
          heading: 'What is Honeygain and why everyone talks about it',
          content: 'Honeygain is an app you have probably seen many times online, often with somewhat exaggerated promises. Essentially, it allows you to earn money automatically by selling your unused internet bandwidth.\n\nThe app works and it does deliver on its promise. But the screenshots showing hundreds of dollars per week that you see online are not the reality for a regular user. In this article, I will tell you exactly what to expect and how to make the most of it realistically so you do not have to wait forever to get paid.',
        },
        {
          id: 'dashboard',
          heading: 'The dashboard from the inside',
          content: 'Once you create your account, the main dashboard shows you the famous honeycomb graphic with your current balance in credits. The conversion is very simple: every 1,000 credits equal exactly one dollar.\n\nIn the traditional mode of the application, the minimum you need to accumulate to withdraw your money is $20. Next to your balance, you will see a progress bar indicating the percentage you have already completed. If you only use one device, you will need to be patient because this bar moves slowly.\n\nFurther down, you will find the performance chart for the last 30 days, which splits your points into <em>gathering</em> (what your internet produces on its own) and <em>winnings</em> (additional rewards you accumulate).',
        },
        {
          id: 'lucky-pot',
          heading: 'The Lucky Pot trick: free credits every day',
          content: 'This is the first mandatory trick if you want to reach the withdrawal minimum in a reasonable time.\n\nOn the right side of the dashboard, you will see a yellow honey jar icon: the Lucky Pot. Just by keeping the app active, this button unlocks once a day. Tapping it opens a quick game that gives you random credits. Sometimes you get just 10 or 20 credits, but every now and then you hit a larger amount.\n\nIt costs nothing, takes two seconds, and helps push that withdrawal bar forward. Do it every single day without exception.',
        },
        {
          id: 'jumptask-mode',
          heading: 'Honeygain mode vs JumpTask mode: which one suits you',
          content: 'At the top of the dashboard, you will see a small toggle to switch between two modes: Honeygain and JumpTask.\n\nHoneygain mode is the classic: you accumulate credits and when you reach $20 you cash out via PayPal.\n\nJumpTask mode works as a digital wallet and has one very clear direct advantage: it eliminates the withdrawal minimum. You do not need to wait to accumulate $20. If you have been running it for a few days and have a couple of dollars accumulated, you can withdraw them to your virtual wallet whenever you want with no restrictions.\n\nIf you do not want to wait weeks to see your first payout, JumpTask is the most practical option.',
        },
        {
          id: 'more-devices',
          heading: 'The only real secret: connect more devices',
          content: 'In the achievements and challenges section of the dashboard, you will find your referral link. Honeygain gives you a 25% commission on whatever the people you invite generate. Let us be clear: the people posting screenshots cashing out hundreds of dollars a week have a massive referral network.\n\nIf that is not your case, the only real secret to advancing quickly is connecting more devices. Install the application using your same account on your phone, laptop, and desktop computer. By having multiple devices sharing data simultaneously to the same central dashboard, your income speed multiplies completely automatically.',
        },
        {
          id: 'welcome-bonus',
          heading: 'How to start with a free $5 bonus',
          content: 'If you sign up using an invitation link, the platform gives you a $5 welcome bonus directly to your balance. To be honest, starting from scratch in this app can be an uphill battle, so those initial $5 make a huge difference.\n\nYou can claim those free $5 by signing up through <a href="https://join.honeygain.com/MANUEAD602" target="_blank" rel="noopener noreferrer" class="text-emerald-600 dark:text-emerald-400 font-semibold hover:underline">this link</a> or any other referral link you find, but make sure to use one so you do not start with a zero balance.',
        },
        {
          id: 'conclusion',
          heading: 'Conclusion: is it worth it?',
          content: 'Do not quit your job for this; you are not going to become a millionaire. Think of it as a very modest passive income tool.\n\nAfter a few months, it will serve to pay for a subscription, a game, or a small treat, with the advantage that it is generated literally without doing anything, using data you are already paying for and would otherwise waste.\n\nIf you want to try it out with realistic expectations and claim that $5 welcome bonus to get started, <a href="https://join.honeygain.com/MANUEAD602" target="_blank" rel="noopener noreferrer" class="text-emerald-600 dark:text-emerald-400 font-semibold hover:underline">click here to create your account</a>.',
        },
      ],
    },
  },
];

export function getArticleBySlug(slug: string): Article | undefined {
  return articles.find((a) => a.slug === slug);
}

export function getArticlesByCategory(category: string): Article[] {
  return articles.filter((a) => a.category === category);
}

export function getAllArticleCategories(): string[] {
  return Array.from(new Set(articles.map((a) => a.category)));
}
