import React from 'react';
import Icon from '../Icon';
import Reminder from '../Reminder';

const HomeTab: React.FC = () => {
    return (
        <div className="space-y-6">
            <Reminder>
                نصيحة هامة: الاستفادة الحقيقية من هذا الكورس تكمن في التطبيق العملي. كل محاضرة هي دعوة لك لتجربة الأدوات بنفسك ورؤية النتائج. استمتع بالرحلة!
            </Reminder>
            <div className="content-card p-6 rounded-lg shadow-md">
                <h3 className="page-title text-2xl sm:text-3xl font-bold mb-4 text-center">أهلاً بك في كورس Smarter With AI!</h3>
                <p className="text-center text-gray-700 dark:text-gray-700 mb-8">يسعدنا انضمامك إلينا في هذه الرحلة الشيقة لاستكشاف عالم الذكاء الاصطناعي وكيفية الاستفادة منه في حياتك اليومية والمهنية.</p>
                
                <div className="video-container shadow-lg mb-8">
                    <iframe src="https://www.youtube.com/embed/npTasyNEoS4" frameBorder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen title="Introductory Video"></iframe>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                   <div className="bg-white dark:bg-white p-5 rounded-xl shadow-lg transition-all hover:shadow-xl border-2 border-[--accent-green]">
                       <h4 className="section-header text-xl font-bold mb-4 flex items-center gap-2"><Icon name="info" /><span>نظام الكورس</span></h4>
                        <ul className="space-y-3 text-gray-700">
                            <li className="flex items-start gap-3"><Icon name="check-circle-2" className="w-5 h-5 text-[--accent-green] mt-1 flex-shrink-0" /><span>8 أسابيع من التعلم المركز والمكثف.</span></li>
                            <li className="flex items-start gap-3"><Icon name="check-circle-2" className="w-5 h-5 text-[--accent-green] mt-1 flex-shrink-0" /><span>محتوى أسبوعي: فيديوهات، أدلة، وتاسكات.</span></li>
                            <li className="flex items-start gap-3"><Icon name="check-circle-2" className="w-5 h-5 text-[--accent-green] mt-1 flex-shrink-0" /><span>تعلم فعال بأحدث أدوات الذكاء الاصطناعي.</span></li>
                            <li className="flex items-start gap-3"><Icon name="check-circle-2" className="w-5 h-5 text-[--accent-green] mt-1 flex-shrink-0" /><span>جروب دعم وسيشن لايف أسبوعي للمناقشة.</span></li>
                            <li className="flex items-start gap-3"><Icon name="check-circle-2" className="w-5 h-5 text-[--accent-green] mt-1 flex-shrink-0" /><span>مشروع تخرج نهائي لتطبيق ما تعلمته.</span></li>
                        </ul>
                   </div>
                   <div className="bg-white dark:bg-white p-5 rounded-xl shadow-lg transition-all hover:shadow-xl border-2 border-[--accent-green]">
                        <h4 className="section-header text-xl font-bold mb-4 flex items-center gap-2"><Icon name="layout-grid" /><span>أقسام التطبيق</span></h4>
                        <ul className="space-y-3 text-gray-700">
                             <li className="flex items-start gap-3"><Icon name="arrow-left-circle" className="w-5 h-5 text-[--accent-green] mt-1 flex-shrink-0" /><span><span className="font-bold">الرئيسية:</span> نظرة عامة على الكورس.</span></li>
                             <li className="flex items-start gap-3"><Icon name="arrow-left-circle" className="w-5 h-5 text-[--accent-green] mt-1 flex-shrink-0" /><span><span className="font-bold">المحاضرات:</span> جميع محاضرات وأدلة الكورس.</span></li>
                             <li className="flex items-start gap-3"><Icon name="arrow-left-circle" className="w-5 h-5 text-[--accent-green] mt-1 flex-shrink-0" /><span><span className="font-bold">التاسكات:</span> المهام العملية الأسبوعية.</span></li>
                             <li className="flex items-start gap-3"><Icon name="arrow-left-circle" className="w-5 h-5 text-[--accent-green] mt-1 flex-shrink-0" /><span><span className="font-bold">البونص:</span> بنك أدوات ومصادر إضافية.</span></li>
                             <li className="flex items-start gap-3"><Icon name="arrow-left-circle" className="w-5 h-5 text-[--accent-green] mt-1 flex-shrink-0" /><span><span className="font-bold">شاركنا:</span> لدعمنا ومشاركة رأيك.</span></li>
                        </ul>
                   </div>
                </div>
            </div>
        </div>
    );
};

export default HomeTab;