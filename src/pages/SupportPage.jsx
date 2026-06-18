import { Link, useLocation, useParams } from 'react-router-dom';
import { FiAlertCircle, FiArrowRight, FiCheckCircle, FiCreditCard, FiHelpCircle, FiLock, FiMail, FiPhone, FiShield } from 'react-icons/fi';

const pages = {
  'help-center': {
    label: 'Help Center',
    icon: FiHelpCircle,
    intro: 'Find quick answers for account setup, workout plans, diet tracking, membership, and trainer support.',
    sections: [
      {
        title: 'Getting Started',
        items: [
          'Create an account as a member or trainer.',
          'Complete your profile with height, weight, age, and fitness goal.',
          'Generate your workout plan from the Workouts page.',
          'Open Diet Plan to create nutrition timing and meal targets.',
        ],
      },
      {
        title: 'Common Questions',
        items: [
          'If videos do not load, refresh the page and check your internet connection.',
          'If workouts do not load, logout and login again to refresh your session.',
          'If diet generation fails, make sure your profile details are completed.',
          'For payment or plan issues, contact support with your registered email.',
        ],
      },
    ],
  },
  privacy: {
    label: 'Privacy Policy',
    icon: FiLock,
    intro: 'Your privacy matters. This page explains what information Gymverse uses to run your fitness experience.',
    sections: [
      {
        title: 'Information We Use',
        items: [
          'Account details such as name, email, and selected role.',
          'Fitness profile details such as age, height, weight, goals, and bio.',
          'Workout, diet, points, and progress activity saved in your account.',
          'Payment status and membership plan details when you subscribe.',
        ],
      },
      {
        title: 'How We Protect It',
        items: [
          'Passwords are stored using secure hashing.',
          'Private member pages require authenticated access.',
          'Your data is used to personalize workout, diet, and progress features.',
          'We do not sell personal fitness data.',
        ],
      },
    ],
  },
  terms: {
    label: 'Terms of Service',
    icon: FiShield,
    intro: 'These terms explain how members, trainers, and admins should use Gymverse safely and responsibly.',
    sections: [
      {
        title: 'Using Gymverse',
        items: [
          'Use correct account information and keep your login safe.',
          'Workout and diet plans are guidance tools, not medical advice.',
          'Stop exercising and consult a professional if you feel pain or dizziness.',
          'Do not upload abusive, unsafe, or copyrighted content without permission.',
        ],
      },
      {
        title: 'Membership',
        items: [
          'Paid plans unlock membership features according to the selected plan.',
          'Prices, features, and duration are shown before checkout.',
          'Gymverse may update features to improve the service.',
          'Misuse of trainer/admin tools may lead to account restriction.',
        ],
      },
    ],
  },
  cancellation: {
    label: 'Cancellation',
    icon: FiCreditCard,
    intro: 'Manage cancellation and membership changes clearly from your member account.',
    sections: [
      {
        title: 'How To Cancel',
        items: [
          'Go to Membership Plans after login.',
          'Find your active plan and choose Cancel Current Plan.',
          'Confirm cancellation when prompted.',
          'Your account remains available as a free member after cancellation.',
        ],
      },
      {
        title: 'Important Notes',
        items: [
          'Cancellation stops future plan access according to your membership status.',
          'If payment was processed incorrectly, contact support with payment details.',
          'Trainer-created content may depend on active membership or trainer assignment.',
          'Keep your registered email ready when asking for support.',
        ],
      },
    ],
  },
  'report-issue': {
    label: 'Report an Issue',
    icon: FiAlertCircle,
    intro: 'Tell us what is not working so we can help you fix it quickly.',
    sections: [
      {
        title: 'What To Include',
        items: [
          'Your registered email address.',
          'The page where the issue happened.',
          'A short description of what you clicked and what happened.',
          'A screenshot if available.',
        ],
      },
      {
        title: 'Fast Support',
        items: [
          'For login issues, mention whether you are member, trainer, or admin.',
          'For workout/diet issues, complete your profile before reporting.',
          'For payment issues, include plan name and transaction time.',
          'For video issues, mention the exercise name or video section.',
        ],
      },
    ],
  },
};

const pageAliases = {
  'help-center': 'help-center',
  'privacy': 'privacy',
  'privacy-policy': 'privacy',
  'terms': 'terms',
  'terms-of-service': 'terms',
  'terms-and-conditions': 'terms',
  'terms-and-condition': 'terms',
  'cancellation': 'cancellation',
  'cancellation-policy': 'cancellation',
  'report-issue': 'report-issue',
};

const SupportPage = () => {
  const { slug } = useParams();
  const { pathname } = useLocation();
  const pathSlug = pathname.split('/').filter(Boolean).pop();
  const pageKey = pageAliases[slug || pathSlug] || 'help-center';
  const page = pages[pageKey];
  const Icon = page.icon;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="rounded-[2rem] bg-gradient-to-br from-emerald-600 via-emerald-500 to-lime-500 text-white p-8 sm:p-12 mb-8 overflow-hidden relative shadow-luxury">
        <div className="absolute -right-24 -top-24 h-64 w-64 rounded-full bg-amber-300/30 blur-3xl" />
        <div className="relative">
          <div className="h-14 w-14 rounded-2xl bg-white/20 flex items-center justify-center shadow-glow mb-6">
            <Icon size={26} />
          </div>
          <h1 className="text-4xl sm:text-5xl font-black tracking-tighter mb-4">{page.label}</h1>
          <p className="text-base font-semibold text-white/90 max-w-3xl leading-relaxed">{page.intro}</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 grid grid-cols-1 gap-6">
          {page.sections.map((section) => (
            <section key={section.title} className="rounded-[2rem] border border-slate-200 bg-white p-6 sm:p-8 shadow-premium dark:border-slate-700 dark:bg-slate-900">
              <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-5">{section.title}</h2>
              <ul className="space-y-4">
                {section.items.map((item) => (
                  <li key={item} className="flex gap-3 text-sm font-semibold text-slate-600 dark:text-slate-300">
                    <FiCheckCircle className="mt-0.5 flex-shrink-0 text-primary-500" size={18} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>

        <aside className="rounded-[2rem] border border-slate-200 bg-slate-50 p-6 sm:p-8 dark:border-slate-700 dark:bg-slate-900 h-fit">
          <h3 className="text-xl font-black text-slate-900 dark:text-white mb-4">Contact Support</h3>
          <div className="space-y-3 text-sm font-semibold text-slate-600 dark:text-slate-300 mb-6">
            <a href="mailto:support@gymverse.com" className="flex items-center gap-3 hover:text-primary-600 dark:hover:text-primary-400">
              <FiMail className="text-primary-500" /> support@gymverse.com
            </a>
            <a href="tel:+918148893144" className="flex items-center gap-3 hover:text-primary-600 dark:hover:text-primary-400">
              <FiPhone className="text-primary-500" /> +91 8148893144
            </a>
          </div>
          <Link to="/dashboard" className="inline-flex items-center gap-2 rounded-2xl bg-primary-600 px-5 py-3 text-xs font-black uppercase tracking-widest text-white shadow-glow hover:bg-primary-700">
            Back to Dashboard <FiArrowRight />
          </Link>
        </aside>
      </div>
    </div>
  );
};

export default SupportPage;
