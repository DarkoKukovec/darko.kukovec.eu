// Homepage content. Ported from the old Next.js site (2021) and refreshed for 2026.
// Talks and open-source history are kept as-is (they are a record); intro, links,
// hobbies and "what I use" are updated.

export interface Event {
  name: string;
  url?: string;
  slides?: string;
  repo?: string;
  video?: string;
}

export interface Talk {
  title: string;
  summary?: string;
  events: Event[];
}

export interface BlogLink {
  title: string;
  url: string;
  date: string;
  summary?: string;
}

export interface OpenSourceItem {
  title: string;
  url: string;
  summary: string;
}

export interface LinkItem {
  icon: string;
  label: string;
  href?: string;
  text?: string;
}

export interface Country {
  flag: string;
  name: string;
  business?: string;
  pleasure?: string;
}

export interface Airport {
  flag: string;
  name: string;
}

export interface Ship {
  name: string;
  url: string;
}

export interface Show {
  icon: string;
  name: string;
}

export interface HardwareItem {
  name: string;
  url?: string;
  note?: string;
}

export const profile = {
  name: 'Darko Kukovec',
  emoji: '🍪',
  location: 'Zagreb, Croatia',
  role: 'Principal Engineer @ Infinum',
  roleUrl: 'https://infinum.com',
  intro:
    "I'm a Principal Engineer at Infinum, spending my time mostly making web, hybrid mobile, and sometimes desktop apps. Over the last few years I've gone deep on self-hosted infrastructure and local AI — I run a homelab where coding agents and language models run on hardware I own. In my free time I experiment with Node.js, the browser platform and everything else JavaScript related. I am a firm believer in Atwood's law.",
  atwoodUrl: 'https://blog.codinghorror.com/the-principle-of-least-power/',
};

export const links: LinkItem[] = [
  { icon: '👨‍💻', label: 'GitHub', href: 'https://github.com/DarkoKukovec', text: '@DarkoKukovec' },
  { icon: '👨‍💼', label: 'LinkedIn', href: 'https://www.linkedin.com/in/darkokukovec/', text: 'darkokukovec' },
  { icon: '🔐', label: 'Keybase', href: 'https://keybase.io/darko', text: 'darko' },
  { icon: '✉️', label: 'E-Mail', href: 'mailto:hi@kuk.is', text: 'hi@kuk.is' },
];

export const talks: Talk[] = [
  {
    title: 'Taming JSON API with MobX',
    summary:
      'JSON API is a quite good specification - it gives you a structured way to communicate with the API without any major bikeshedding. However, JSON API is also a complex specification with a lot of small but important details. This is a story about how we went head to head with JSON API and won.',
    events: [{ name: 'Infinum JS Talks #11', url: 'https://infinum.co/our-stuff/js-talks/11' }],
  },
  {
    title: 'Lightning talk: Preact',
    events: [
      {
        name: 'Infinum JS Talks #10',
        url: 'https://infinum.co/our-stuff/js-talks/10',
        slides: 'https://github.com/infinum/js-talks/blob/master/talks-10/preact_darko_kukovec.pdf',
      },
    ],
  },
  {
    title: 'React State Management with Redux and MobX (Workshop)',
    events: [
      {
        name: 'Shift Split 2017',
        url: 'https://shift.codeanywhere.com/index2017.html',
        slides: 'https://www.slideshare.net/darko3/react-state-management-with-redux-and-mobx',
        repo: 'https://github.com/infinum/shift-2017',
      },
    ],
  },
  {
    title: 'Keeping React on a tight leash with MobX',
    summary:
      "React is a great view layer, but if you want to create something more than a simple TODO app, you'll need some other parts. First of all, you'll need a data structure and a way to handle the changes in it. It is here that the state management libraries come into play. There are plenty of state management libraries out there, like Redux, Flux, and Relay. I'll talk about why we at Infinum chose MobX, and what we're doing to make development with it even better.",
    events: [
      {
        name: 'Infinum JS Talks #6',
        url: 'https://infinum.co/our-stuff/js-talks/6',
        slides: 'https://github.com/infinum/js-talks/blob/master/talks-6/keeping_react_on_a_tight_leash_with_mobx_darko_kukovec.pdf',
      },
    ],
  },
  {
    title: 'Lightning talk: Using Webpack with ${backendTechnology}',
    summary:
      "Webpack is great, but what if you're working with backend technologies like Ruby on Rails? Fear not, because we'll show you how to configure Webpack so it can play nice with other backend technologies.",
    events: [
      {
        name: 'Infinum JS Talks #4',
        url: 'https://infinum.co/our-stuff/js-talks/4',
        video: 'https://youtu.be/FNBFUDKD0TE',
        slides: 'https://github.com/infinum/js-talks/blob/master/talks-4/using_webpack_with_backend_darko_kukovec.pdf',
      },
    ],
  },
  {
    title: 'Making React part of something greater',
    summary:
      "React is a great view layer, but if you want to create something more than a simple TODO app, you'll need some other parts. First of, you'll need a data structure and a way to handle the changes in it. Although the most simple way to do it could be to take parts of a framework you're used to (e.g. Backbone Collections/Models), there is something better out there. First, there was the Flux architecture, made by Facebook itself - it forced us to change and consume our data in a certain way in order to prevent developers from shooting themselves in the foot. Then there was Redux - a state container that preaches immutability and time travel. While Redux is great, and enables us great things like hot module reloading, it is also very strict and introduces a lot of boilerplate code. MobX, on the other side, has almost no boilerplate code, can be strict when/if you want it to be, and gives you a nice performance boost for free.",
    events: [
      {
        name: 'Webcamp Zagreb 2016',
        url: 'https://2016.webcampzg.org/talks/view/making-react-part-of-something-greater/',
        video: 'https://www.youtube.com/watch?v=GX6rt2CH9-Q',
        slides: 'https://www.slideshare.net/darko3/making-react-part-of-something-greater',
      },
    ],
  },
  {
    title: 'Always look on the evergreen side of life',
    summary:
      'In the recent months and years, we got to play with a lot of new shiny features - provided either by a standards body like ES2015, or by preprocessors like SASS. During that time, we got used to the transpilation step where we would make our "code of the future" work in all the browsers we need to support. But now, new times are upon us: the web platform is becoming evergreen...',
    events: [
      {
        name: 'Infinum JS Talks #1',
        url: 'https://infinum.co/our-stuff/js-talks/1',
        video: 'https://youtu.be/ddNhKXL6t-c',
        slides: 'https://github.com/infinum/js-talks/blob/master/talks-1/always_look_on_the_evergreen_side_of_life_darko_kukovec.pdf',
      },
    ],
  },
  {
    title: 'CSS Modules',
    summary:
      'Did you ever give the same name to two CSS classes by accident and the whole web page broke? CSS Modules are a new approach that tries to solve this issue. The idea of CSS Modules is that every class is local unless we define it otherwise.',
    events: [{ name: 'Frontman Zagreb Meetup #8', url: 'https://www.meetup.com/FrontendZG/events/230711525/' }],
  },
  {
    title: 'Multiplatform app development',
    summary:
      "The concept of developing mobile applications in web technologies is great because it will work on multiple operating systems. But there is also the desktop platform, which still plays a significant part, in which you can also develop with web technologies. In this talk, I'll present you what lessons we learned by developing hybrid apps that work on multiple desktop and mobile operating systems. The talk will cover our choice of wrappers and why we're using them instead of the alternatives, what tools and practices were used to build maintainable apps, and automation tools that make our jobs much easier.",
    events: [
      {
        name: 'Do nosu v blatu',
        url: 'https://www.meetup.com/vblatu/events/218774715/',
        video: 'https://www.youtube.com/watch?v=EW8scbCljxc',
        slides: 'https://www.slideshare.net/darko3/multiplatform-hybrid-development',
      },
    ],
  },
  {
    title: 'Web technologies in desktop development',
    summary:
      'With web apps gaining popularity an idea was born to make an web app in an native web view and so the hybrid app was born. While talking about hybrid applications today, people tend to think only of the mobile apps. This talk will instead concentrate on hybrid desktop apps: what wrappers are available, which features they offer and my experience with node-webkit.',
    events: [
      {
        name: 'Webcamp Zagreb 2013',
        url: 'https://2013.webcampzg.org/speakers/darko-kukovec/',
        video: 'https://www.youtube.com/watch?v=1hoAurHP5As',
        slides: 'https://www.slideshare.net/darko3/web-tehnologije-u-desktop-developmentu',
      },
      {
        name: 'BerlinJS Apps, February 2014',
        slides: 'https://www.slideshare.net/darko3/web-technologies-for-desktop-development-berlinjs-apps',
      },
    ],
  },
];

export const openSource: OpenSourceItem[] = [
  {
    title: 'DatX',
    url: 'https://github.com/infinum/datx',
    summary:
      'DatX is an opinionated data store for use with the MobX state management library. It features support for simple observable property definition, references to other models and first-class TypeScript support.',
  },
  {
    title: 'webpack-canary',
    url: 'https://github.com/webpack-contrib/webpack-canary',
    summary: 'Canary tooling for checking webpack dependencies against specific webpack versions',
  },
  {
    title: 'I18n-harmony',
    url: 'https://github.com/DarkoKukovec/I18n-harmony',
    summary: 'I18n library with ES2015 syntax',
  },
  {
    title: 'Media blender',
    url: 'https://github.com/infinum/media-blender',
    summary: 'Easy and predictable media queries',
  },
  {
    title: 'Loglevel filesave',
    url: 'https://github.com/infinum/loglevel-filesave',
    summary: 'Loglevel plugin for saving logs to the file',
  },
  {
    title: 'Action chainer',
    url: 'https://github.com/infinum/action-chainer',
    summary: 'Chain async actions one after another',
  },
];

export const countries: Country[] = [
  { flag: '🇦🇹', name: 'Austria', pleasure: '2011 - Vienna, 2012 - Salzburg' },
  { flag: '🇧🇪', name: 'Belgium', pleasure: '2013 - Brussels' },
  { flag: '🇧🇦', name: 'Bosnia and Herzegovina', pleasure: '2012 - Sarajevo' },
  { flag: '🇨🇦', name: 'Canada', pleasure: '2024 - Toronto, Niagara Falls' },
  { flag: '🇰🇾', name: 'Cayman Islands', business: '2015 - Grand Cayman' },
  { flag: '🇨🇿', name: 'Czech Republic', pleasure: '2011 - Prague, Brno' },
  { flag: '🇩🇰', name: 'Denmark', pleasure: '2014 - Copenhagen' },
  { flag: '🇪🇪', name: 'Estonia', pleasure: '2016 - Tallinn' },
  { flag: '🇫🇮', name: 'Finland', pleasure: '2016 - Helsinki' },
  { flag: '🇫🇷', name: 'France', pleasure: '2013 - Paris, Reims, Strasbourg' },
  { flag: '🇩🇪', name: 'Germany', business: '2015 - Bremerhaven', pleasure: '2013 - Nuremberg, 2014/2015 - Berlin' },
  { flag: '🇭🇺', name: 'Hungary', pleasure: '2012 - Budapest' },
  { flag: '🇮🇸', name: 'Iceland', pleasure: '2018 - Reykjavik, Akureyri, ...' },
  { flag: '🇮🇹', name: 'Italy', pleasure: '2010 - Rome, Florence, Siena, ...' },
  { flag: '🇯🇲', name: 'Jamaica', business: '2015 - Falmouth' },
  { flag: '🇲🇹', name: 'Malta', pleasure: '2017 - Valetta, Gozo' },
  { flag: '🇲🇽', name: 'Mexico', business: '2015 - Cosumel' },
  { flag: '🇲🇪', name: 'Montenegro', business: '2023 - Podgorica' },
  { flag: '🇳🇱', name: 'Netherlands', business: '2018/2019/2020 - Eindhoven', pleasure: '2013/2015 - Amsterdam' },
  { flag: '🇲🇰', name: 'North Macedonia', business: '2023 - Skopje' },
  { flag: '🇸🇮', name: 'Slovenia', business: '2014/2015/2016/2017/2018/2019 - Ljubljana', pleasure: '2012 - Bled, Bohinj, Ljubljana, 2016 - Maribor' },
  { flag: '🇪🇸', name: 'Spain', business: '2013 - Madrid, Cadiz', pleasure: '2025 - Barcelona' },
  { flag: '🇸🇪', name: 'Sweden', pleasure: '2014 - Stockholm' },
  { flag: '🇨🇭', name: 'Switzerland', business: '2024 - Zurich' },
  { flag: '🇬🇧', name: 'United Kingdom', business: '2016 - Southampton', pleasure: '2013 - London' },
  { flag: '🇺🇸', name: 'United States', business: '2015 - Houston, TX', pleasure: '2024 - NYC, Lancaster PA, Boston, Washington DC' },
  { flag: '🇻🇦', name: 'Vatican City', pleasure: '2010' },
];

export const airports: Airport[] = [
  { flag: '🇧🇪', name: 'Brussels, Belgium' },
  { flag: '🇧🇪', name: 'Charleroi, Belgium' },
  { flag: '🇨🇦', name: 'Lester B. Pearson International Airport, Toronto, Canada' },
  { flag: '🇭🇷', name: 'Zagreb, Croatia' },
  { flag: '🇩🇰', name: 'Copenhagen, Denmark' },
  { flag: '🇫🇮', name: 'Helsinki, Finland' },
  { flag: '🇩🇪', name: 'Berlin Tegel, Germany' },
  { flag: '🇩🇪', name: 'Frankfurt, Germany' },
  { flag: '🇩🇪', name: 'Munich, Germany' },
  { flag: '🇩🇪', name: 'Bremen, Germany' },
  { flag: '🇩🇪', name: 'Hamburg, Germany' },
  { flag: '🇮🇸', name: 'Keflavik, Iceland' },
  { flag: '🇲🇹', name: 'Malta International Airport, Luqa, Malta' },
  { flag: '🇲🇪', name: 'Podgorica, Montenegro' },
  { flag: '🇳🇱', name: 'Schiphol, Amsterdam, Netherlands' },
  { flag: '🇲🇰', name: 'Skopje, North Macedonia' },
  { flag: '🇳🇴', name: 'Oslo, Norway' },
  { flag: '🇵🇱', name: 'Warsaw, Poland' },
  { flag: '🇪🇸', name: 'Barcelona, Spain' },
  { flag: '🇪🇸', name: 'Madrid Barajas, Spain' },
  { flag: '🇪🇸', name: 'Jerez, Spain' },
  { flag: '🇸🇪', name: 'Stockholm Arlanda, Sweden' },
  { flag: '🇨🇭', name: 'Zurich, Switzerland' },
  { flag: '🇬🇧', name: 'Southampton, United Kingdom' },
  { flag: '🇺🇸', name: 'George Bush International Airport, Houston, TX' },
  { flag: '🇺🇸', name: 'John F. Kennedy International Airport, New York, NY' },
  { flag: '🇺🇸', name: 'Newark Liberty International Airport, Newark, NJ' },
  { flag: '🇺🇸', name: 'Ronald Reagan Washington National Airport, Washington, DC' },
];

export const ships: Ship[] = [
  { name: 'Disney Magic', url: 'https://disneycruise.disney.go.com/ships/magic/' },
  { name: 'Harmony of the Seas', url: 'https://www.royalcaribbean.com/cruise-ships/harmony-of-the-seas' },
  { name: 'Navigator of the Seas', url: 'https://www.royalcaribbean.com/cruise-ships/navigator-of-the-seas' },
  { name: 'Quantum of the Seas', url: 'https://www.royalcaribbean.com/cruise-ships/quantum-of-the-seas' },
];

export const activeShows: Show[] = [
  { icon: '💯', name: '8 out of 10 Cats Does Countdown' },
  { icon: '🧳', name: "Conan O'Brien Must Go" },
  { icon: '🎮', name: 'Jet Lag: The Game' },
  { icon: '🤓', name: 'Last week tonight with John Oliver' },
  { icon: '🔎', name: 'Only Murders in the Building' },
  { icon: '👽', name: 'Pluribus' },
  { icon: '🧊', name: 'Severance' },
  { icon: '⚽️', name: 'Ted Lasso' },
  { icon: '🏙', name: 'The Daily Show' },
  { icon: '🩺', name: 'The Pitt' },
];

export const endedShows: Show[] = [
  { icon: '👷', name: 'Arrested Development' },
  { icon: '👮', name: 'Brooklyn Nine-Nine' },
  { icon: '🕵️', name: 'Chuck' },
  { icon: '🎓', name: 'Community' },
  { icon: '👥', name: 'Dollhouse' },
  { icon: '🤠', name: 'Firefly' },
  { icon: '🛋', name: 'Friends' },
  { icon: '🚀', name: 'Futurama' },
  { icon: '🕵️‍♀️', name: "Marvel's Jessica Jones" },
  { icon: '👨‍🔬', name: 'MythBusters' },
  { icon: '👩‍👩‍👧', name: 'Orphan Black' },
  { icon: '🏞', name: 'Parks and Recreation' },
  { icon: '🏨', name: "Schitt's Creek" },
  { icon: '👨‍⚕️', name: 'Scrubs' },
  { icon: '🚲', name: 'Stranger Things' },
  { icon: '🐻', name: 'The Bear' },
  { icon: '👼', name: 'The Good Place' },
  { icon: '👨‍💻', name: 'The IT Crowd' },
  { icon: '📺', name: 'The Newsroom' },
  { icon: '👨‍💼', name: 'The Office' },
  { icon: '☄️', name: 'Travelers' },
];

export const hardware: HardwareItem[] = [
  { name: 'Mac Studio (2026, M5 Max, 128 GB unified RAM)', note: 'local LLM inference' },
  { name: 'MacBook Pro 14″ (M5 Pro, 48 GB unified RAM, 1 TB SSD)', note: 'primary dev machine' },
  { name: 'Desktop NUC (Intel, Windows, 32 GB RAM)', note: 'the one box that just plays games' },
  { name: 'Google Pixel 10 Pro' },
  { name: 'Garmin fenix 8' },
  { name: 'Garmin vivomove luxe' },
  { name: 'Aoostar WTR PRO (Ryzen 7 5825U, 64 GB DDR4, 4× 12 TB RAID-Z1)', note: 'Proxmox host for TrueNAS and Komodo' },
  { name: 'Trpimir (Intel NUC8i7HVK, i7-8809G, 32 GB RAM, 2 TB NVMe)', note: 'transcoding' },
  { name: 'Home Assistant Yellow (Raspberry Pi CM4, 8 GB RAM, 256 GB storage, Zigbee coordinator)', url: 'https://www.nabucasa.com/hardware/', note: 'smart home hub' },
  { name: 'UniFi stack (Gateway Max, USW Lite 16 PoE switch, U6+ AP, Cloud Key Gen2 Plus)', note: 'network' },
  { name: 'Bambu Lab P1S (CoreXY enclosed FDM, 256 mm cube)', note: 'with 1× AMS, 4-spool multicolour' },
  { name: 'Sam Altman says it’s “quite terrible” that people keep RAM at home', note: 'he wants it in data centers; I run local LLMs on it out of spite' },
  { name: 'Total RAM: 312 GB', note: '128 + 64 + 48 + 32 + 32 + 8' },
];

export const devSoftware: { name: string; url: string }[] = [
  { name: 'omp', url: 'https://omp.sh/' },
  { name: 'mise', url: 'https://mise.jdx.dev/' },
  { name: 'starship', url: 'https://starship.rs/' },
  { name: 'iTerm', url: 'https://iterm2.com/' },
  { name: 'Vivaldi', url: 'https://vivaldi.com/' },
  { name: 'Wavebox', url: 'https://wavebox.io/' },
  { name: 'Oh My ZSH', url: 'https://github.com/robbyrussell/oh-my-zsh' },
  { name: 'Fira Code', url: 'https://github.com/tonsky/FiraCode' },
  { name: 'Proton Pass', url: 'https://proton.me/pass' },
  { name: 'Proton Mail', url: 'https://proton.me/mail' },
  { name: 'Proton VPN', url: 'https://proton.me/vpn' },
  { name: 'Signal', url: 'https://signal.org/' },
];

export const homelabSoftware: { name: string; url: string }[] = [
  { name: 'Komodo', url: 'https://komo.do/' },
  { name: 'oMLX', url: 'https://omlx.ai/' },
  { name: 'Plex', url: 'https://www.plex.tv/' },
  { name: 'Immich', url: 'https://immich.app/' },
  { name: 'Home Assistant', url: 'https://www.home-assistant.io/' },
  { name: 'Authentik', url: 'https://goauthentik.io/' },
  { name: 'TrueNAS', url: 'https://www.truenas.com/' },
  { name: 'Proxmox', url: 'https://www.proxmox.com/' },
  { name: 'Databasus', url: 'https://databasus.com/' },
  { name: 'Backrest', url: 'https://garethgeorge.github.io/backrest/' },
  { name: 'Forgejo', url: 'https://forgejo.org/' },
  { name: 'LiteLLM', url: 'https://www.litellm.ai/' },
];
