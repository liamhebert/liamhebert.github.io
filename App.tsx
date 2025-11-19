import React from 'react';
import { Sidebar } from './components/Sidebar';
import { Section } from './components/Section';
import { HistoryItem } from './components/HistoryItem';
import { EducationItem } from './components/EducationItem';
import { PublicationList } from './components/PublicationList';
import { RESUME_DATA } from './constants';

const App: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-warm font-sans text-slate-800">
      <Sidebar />
      
      <main className="flex-1 md:h-screen md:overflow-y-auto">
        <div className="max-w-4xl mx-auto px-6 py-12 md:px-12 lg:px-16 md:py-16">
            
            {/* Introduction for mobile/desktop context */}
            <div className="mb-16 relative overflow-hidden bg-primary text-white p-8 md:p-10 rounded-3xl shadow-xl">
                {/* Abstract decorative circles */}
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-accent opacity-20 rounded-full blur-3xl"></div>
                <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-purple-500 opacity-20 rounded-full blur-3xl"></div>
                
                <div className="relative z-10">
                    <h2 className="text-2xl font-bold mb-4 text-white">About Me</h2>
                    <p className="text-lg md:text-xl font-light leading-relaxed text-slate-200">
                        Hi, I'm <span className="font-semibold text-white">Liam</span>. 
                        I specialize in building robust <span className="font-medium text-accent">Conversational AI</span> and <span className="font-medium text-accent">Recommender Systems</span>. 
                        Currently, I'm focused on applying Reinforcement Learning to create more agentic, helpful, and context-aware AI systems.
                    </p>
                </div>
            </div>

            <div className="space-y-20">
                <Section id="history" title="Employment History" icon="briefcase">
                    <div className="space-y-0">
                        {RESUME_DATA.history.map((job, index) => (
                            <HistoryItem key={index} item={job} />
                        ))}
                    </div>
                </Section>

                <Section id="education" title="Education" icon="graduation-cap">
                    <div className="space-y-6">
                        {RESUME_DATA.education.map((edu, index) => (
                            <EducationItem key={index} item={edu} />
                        ))}
                    </div>
                </Section>

                <Section id="skills" title="Technical Skills" icon="cpu">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {RESUME_DATA.skills.map((skillGroup, index) => (
                            <div key={index} className="bg-white p-5 rounded-xl border border-gray-100 shadow-sm hover:shadow-md transition-all duration-300">
                                <h3 className="font-bold text-gray-800 mb-4 pb-2 border-b border-gray-100 flex items-center gap-2">
                                    {skillGroup.category}
                                </h3>
                                <div className="flex flex-wrap gap-2">
                                    {skillGroup.items.map((skill) => (
                                        <span key={skill} className="px-2.5 py-1 text-xs font-medium bg-slate-50 text-slate-600 rounded-md border border-slate-100 hover:border-accent hover:text-accent transition-colors cursor-default">
                                            {skill}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        ))}
                    </div>
                </Section>

                <Section id="publications" title="Selected Publications" icon="book-open">
                    <PublicationList 
                        items={RESUME_DATA.publications.filter(p => p.type === 'Conference')} 
                        type="Conference Proceedings" 
                    />
                    <PublicationList 
                        items={RESUME_DATA.publications.filter(p => p.type === 'Journal')} 
                        type="Journal Articles" 
                    />
                </Section>

                <Section id="achievements" title="Selected Achievements" icon="award">
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {RESUME_DATA.achievements.map((ach, index) => (
                            <div key={index} className={`p-5 rounded-xl border transition-all duration-300 hover:-translate-y-1 ${ach.value ? 'bg-white border-blue-100 shadow-md' : 'bg-slate-50 border-transparent hover:bg-white hover:shadow-sm'}`}>
                                <div className="flex justify-between items-start mb-2">
                                    <span className="text-xs font-bold text-gray-400 bg-white px-2 py-1 rounded border border-gray-100">{ach.year}</span>
                                    {ach.value && <span className="text-xs font-bold text-green-600 bg-green-50 px-2 py-1 rounded">{ach.value}</span>}
                                </div>
                                <h4 className="font-bold text-gray-800 mb-1 leading-tight">{ach.title}</h4>
                                <p className="text-sm text-accent font-medium mb-2">{ach.organization}</p>
                                {ach.description && (
                                    <p className="text-xs text-gray-500 leading-relaxed">{ach.description}</p>
                                )}
                            </div>
                        ))}
                     </div>
                </Section>
            </div>

             {/* Footer for mobile */}
             <div className="md:hidden mt-20 pt-8 border-t border-gray-200 text-center text-gray-400 text-sm pb-8">
                <p>Liam Hebert &copy; {new Date().getFullYear()}</p>
                <p className="text-xs mt-1">Built with React & Tailwind</p>
            </div>
        </div>
      </main>
    </div>
  );
};

export default App;