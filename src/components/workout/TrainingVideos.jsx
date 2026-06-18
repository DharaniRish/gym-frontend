import { FiClock, FiPlayCircle } from 'react-icons/fi';

const trainingVideos = [
  { title: 'Full Body Beginner Workout', focus: 'Strength Foundation', time: '22 min', videoId: 'ml6cT4AZdqI' },
  { title: 'Chest, Shoulder and Triceps', focus: 'Upper Body Push', time: '18 min', videoId: 'IODxDxX7oi4' },
  { title: 'Leg Day Technique Guide', focus: 'Squat and Lower Body', time: '16 min', videoId: 'aclHkVaku9U' },
  { title: 'Core Stability Session', focus: 'Abs and Posture', time: '10 min', videoId: 'pSHjTRCQxIw' },
];

const TrainingVideos = () => (
  <section className="mb-16">
    <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between mb-8">
      <div>
        <h2 className="text-3xl font-black text-slate-900 dark:text-white uppercase tracking-tighter">
          Training <span className="text-primary-500">Videos.</span>
        </h2>
        <p className="text-sm font-bold text-slate-500 uppercase tracking-widest">
          Guided gym sessions clients can follow from any device.
        </p>
      </div>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">
      {trainingVideos.map((video) => (
        <article key={video.videoId} className="bg-white dark:bg-[#111214] border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden shadow-sm">
          <div className="aspect-video bg-slate-950">
            <iframe
              className="h-full w-full"
              src={`https://www.youtube-nocookie.com/embed/${video.videoId}?modestbranding=1&rel=0`}
              title={video.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
          <div className="p-5">
            <div className="flex items-center justify-between gap-4 mb-3 text-[10px] font-black uppercase tracking-widest text-slate-400">
              <span className="inline-flex items-center gap-2"><FiPlayCircle /> {video.focus}</span>
              <span className="inline-flex items-center gap-2"><FiClock /> {video.time}</span>
            </div>
            <h3 className="text-base font-black uppercase tracking-tight text-slate-900 dark:text-white">
              {video.title}
            </h3>
          </div>
        </article>
      ))}
    </div>
  </section>
);

export default TrainingVideos;
