import { Link, useLocation, useParams } from 'react-router-dom';
import { FiArrowRight, FiAward, FiCheckCircle, FiMail, FiMapPin, FiPhone, FiStar, FiTarget, FiTrendingUp, FiUsers } from 'react-icons/fi';
import trainerImage from '../assets/showcase-trainer-coach.png';
import trainerTabletImage from '../assets/trainer-login-hero.png';
import trainerDumbbellImage from '../assets/trainer-register-hero.png';
import strengthTrainerImage from '../assets/gym-hero.png';
import gymImage from '../assets/showcase-gym-floor.png';

const pages = {
  about: {
    label: 'About Gymverse',
    icon: FiTarget,
    intro: 'Gymverse helps members and trainers manage workouts, diet plans, videos, progress, and memberships in one modern fitness platform.',
    sections: [
      {
        title: 'What We Do',
        items: [
          'Create personalized workout and diet plans.',
          'Help members follow exercise videos and track progress.',
          'Give trainers tools to manage members and plans.',
          'Make gym training easier to understand and follow.',
        ],
      },
      {
        title: 'Our Mission',
        items: [
          'Support consistent training habits.',
          'Make fitness planning simple for beginners and advanced members.',
          'Connect members with structured guidance.',
          'Build a cleaner digital experience for gyms.',
        ],
      },
    ],
  },
  trainers: {
    label: 'Trainers',
    icon: FiUsers,
    intro: 'Trainer tools help fitness coaches create plans, manage members, and support progress with structured programs.',
    sections: [
      {
        title: 'Trainer Features',
        items: [
          'Create and manage membership plans.',
          'Upload training media and exercise guides.',
          'Support members with workout and diet direction.',
          'Track member progress from dashboard tools.',
        ],
      },
      {
        title: 'For Coaches',
        items: [
          'Organize programs by goal and difficulty.',
          'Keep training content accessible to members.',
          'Use dashboards to manage gym operations.',
          'Build a professional digital member experience.',
        ],
      },
    ],
  },
  stories: {
    label: 'Success Stories',
    icon: FiStar,
    intro: 'Real progress comes from consistency, good coaching, and simple tools that members can use every day.',
    sections: [
      {
        title: 'Member Wins',
        items: [
          'Members can follow weekly workout splits with clear exercise steps.',
          'Diet timing helps keep meals organized through the day.',
          'Progress points and streaks encourage consistency.',
          'Video guides help members improve form and confidence.',
        ],
      },
      {
        title: 'Gym Growth',
        items: [
          'Trainers can present plans professionally.',
          'Members get a more polished fitness experience.',
          'Support pages reduce confusion for common questions.',
          'The platform can be shared with clients as a complete gym website.',
        ],
      },
    ],
  },
  contact: {
    label: 'Contact',
    icon: FiMail,
    intro: 'Reach the Gymverse team for support, membership help, trainer setup, or technical questions.',
    sections: [
      {
        title: 'Contact Details',
        items: [
          'Email: support@gymverse.com',
          'Phone: +91 8148893144',
          'Location: Chennai, Tamil Nadu',
          'Support hours: Monday to Saturday, 9 AM to 6 PM',
        ],
      },
      {
        title: 'Before You Contact Us',
        items: [
          'Mention your registered email address.',
          'Share the page where the issue happened.',
          'Attach a screenshot if possible.',
          'For payment questions, include the plan name and transaction time.',
        ],
      },
    ],
  },
  careers: {
    label: 'Careers',
    icon: FiTrendingUp,
    intro: 'Join Gymverse to build tools for gyms, members, trainers, and modern fitness communities.',
    sections: [
      {
        title: 'Who We Look For',
        items: [
          'People interested in fitness and member experience.',
          'Designers and developers who enjoy clean product interfaces.',
          'Trainers who understand real gym workflows.',
          'Support team members who communicate clearly.',
        ],
      },
      {
        title: 'How To Apply',
        items: [
          'Send your profile to support@gymverse.com.',
          'Mention the role you are interested in.',
          'Include portfolio, resume, or training certification if available.',
          'We will contact shortlisted applicants.',
        ],
      },
    ],
  },
};

const aliases = {
  about: 'about',
  'about-gymverse': 'about',
  trainers: 'trainers',
  trainer: 'trainers',
  careers: 'careers',
  'success-stories': 'stories',
  stories: 'stories',
  contact: 'contact',
  'contact-us': 'contact',
};

const CompanyPage = () => {
  const { slug } = useParams();
  const { pathname } = useLocation();
  const pathSlug = pathname.split('/').filter(Boolean).pop();
  const pageKey = aliases[slug || pathSlug] || 'about';
  const page = pages[pageKey];
  const Icon = page.icon;
  const trainerCards = [
    {
      name: 'Arjun Rao',
      spec: 'Strength & Hypertrophy',
      experience: '8 years',
      rating: '4.9',
      schedule: 'Mon-Fri',
      members: '42 assigned',
      image: strengthTrainerImage,
      imagePosition: 'object-[72%_center]',
    },
    {
      name: 'Maya Iyer',
      spec: 'Fat Loss & Conditioning',
      experience: '6 years',
      rating: '4.8',
      schedule: 'Tue-Sat',
      members: '36 assigned',
      image: trainerDumbbellImage,
      imagePosition: 'object-[30%_center]',
    },
    {
      name: 'Karan Mehta',
      spec: 'Mobility & Athletic Performance',
      experience: '10 years',
      rating: '5.0',
      schedule: 'Weekends',
      members: '28 assigned',
      image: trainerTabletImage,
      imagePosition: 'object-[32%_center]',
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="relative mb-8 min-h-[420px] overflow-hidden rounded-[1.5rem] border border-primary-500/25 bg-[#080808] p-8 text-white shadow-luxury sm:p-12">
        <img src={pageKey === 'trainers' ? trainerImage : gymImage} alt="" aria-hidden="true" className="absolute inset-0 h-full w-full scale-105 object-cover object-center opacity-35 blur-sm" />
        <img src={pageKey === 'trainers' ? trainerImage : gymImage} alt={page.label} className="absolute inset-y-0 right-0 h-full w-full object-contain object-right opacity-90" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808] via-[#080808]/88 to-[#080808]/28" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808]/55 via-transparent to-[#080808]/15" />
        <div className="relative flex min-h-[324px] max-w-2xl flex-col justify-center">
          <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl border border-primary-300/30 bg-primary-600 shadow-glow">
            <Icon size={26} />
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tighter mb-4">{page.label}</h1>
          <p className="max-w-3xl text-base font-semibold leading-relaxed text-slate-300">{page.intro}</p>
        </div>
      </div>

      {pageKey === 'trainers' && (
        <div className="mb-8 grid gap-6 md:grid-cols-3">
          {trainerCards.map((trainer) => (
            <div key={trainer.name} className="flex h-full flex-col overflow-hidden rounded-[1.5rem] border border-white/10 bg-white/5 shadow-glass backdrop-blur-xl transition-all hover:-translate-y-1 hover:border-primary-500/50">
              <div className="h-56 overflow-hidden">
                <img src={trainer.image} alt={`${trainer.name} personal trainer`} className={`h-full w-full object-cover ${trainer.imagePosition}`} />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <div className="mb-4 flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-xl font-black text-white">{trainer.name}</h2>
                    <p className="mt-1 text-sm font-semibold text-primary-300">{trainer.spec}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 rounded-full bg-primary-600/20 px-3 py-1 text-xs font-black text-primary-200"><FiStar /> {trainer.rating}</span>
                </div>
                <div className="grid flex-1 gap-3 text-sm font-semibold text-slate-300">
                  <p>Experience: {trainer.experience}</p>
                  <p>Schedule: {trainer.schedule}</p>
                  <p>Members: {trainer.members}</p>
                </div>
                <Link to="/register" className="btn-primary mt-6 rounded-full py-3">Book Coach</Link>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 grid grid-cols-1 gap-6">
          {page.sections.map((section) => (
            <section key={section.title} className="rounded-[2rem] border border-white/10 bg-white/5 p-6 shadow-glass backdrop-blur-xl sm:p-8">
              <h2 className="text-2xl font-black text-white mb-5">{section.title}</h2>
              <ul className="space-y-4">
                {section.items.map((item) => (
                  <li key={item} className="flex gap-3 text-sm font-semibold text-slate-300">
                    <FiCheckCircle className="mt-0.5 flex-shrink-0 text-primary-500" size={18} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <aside className="h-fit rounded-[2rem] border border-white/10 bg-[#181818] p-6 shadow-glass sm:p-8">
          <h3 className="text-xl font-black text-white mb-4">Gymverse Contact</h3>
          <div className="space-y-3 text-sm font-semibold text-slate-300 mb-6">
            <a href="mailto:support@gymverse.com" className="flex items-center gap-3 hover:text-primary-600 dark:hover:text-primary-400">
              <FiMail className="text-primary-500" /> support@gymverse.com
            </a>
            <a href="tel:+918148893144" className="flex items-center gap-3 hover:text-primary-600 dark:hover:text-primary-400">
              <FiPhone className="text-primary-500" /> +91 8148893144
            </a>
            <p className="flex items-center gap-3">
              <FiMapPin className="text-primary-500" /> Chennai, Tamil Nadu
            </p>
          </div>
          <Link to="/register" className="inline-flex items-center gap-2 rounded-2xl bg-primary-600 px-5 py-3 text-xs font-black uppercase tracking-widest text-white shadow-glow hover:bg-primary-700">
            Join Gymverse <FiArrowRight />
          </Link>
        </aside>
      </div>
    </div>
  );
};

export default CompanyPage;
