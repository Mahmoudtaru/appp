import React from 'react';
import Icon from '../Icon';
import Reminder from '../Reminder';

const ShareTab: React.FC = () => {
    return (
        <div className="space-y-6">
            <Reminder>
                رسالة شكر: رحلتنا معكم ممتعة، وبكم نكبر ونتطور. رأيك يساهم في تحسين الكورس، ودعوتك لأصدقائك توسّع مجتمعنا. هدفنا أن نصبح جميعًا Smarter With AI.
            </Reminder>
            <div className="content-card p-8 rounded-lg shadow-md max-w-2xl mx-auto text-center">
                <Icon name="gift" className="w-16 h-16 mx-auto text-[--accent-green]" />
                <h2 className="page-title text-2xl sm:text-3xl font-bold text-center my-4">شارك الكورس مع أحبابك!</h2>
                <p className="text-gray-700 mb-2">لأننا مبسوطين بوجودك معانا، نحب نشاركك الفرصة دي عشان أصحابك وحبايبك ينضموا لينا.</p>
                <p className="text-gray-700 font-semibold mb-6">احصل على كود دعوة خاص بيك يدي خصم يصل إلى 40% لأي حد من طرفك (تقدر تستخدمه مع 5 أشخاص).</p>
                <p className="text-gray-700 mb-8">خليك انت وحبايبك Smarter With AI! 💚</p>
                <a href="https://www.facebook.com/messages/t/675407645657010" target="_blank" rel="noopener noreferrer" className="text-white bg-gradient-to-r from-[--accent-green] to-[--accent-navy] hover:opacity-90 focus:ring-4 focus:outline-none focus:ring-green-300 font-medium rounded-lg text-lg w-full sm:w-auto px-8 py-3 text-center transition-transform transform hover:scale-105 inline-flex items-center justify-center gap-2">
                    <Icon name="message-circle" />
                    <span>اطلب كود الدعوة الخاص بيك</span>
                </a>
            </div>
            <div className="content-card p-8 rounded-lg shadow-md max-w-2xl mx-auto text-center">
                <h2 className="page-title text-2xl sm:text-3xl font-bold text-center mb-6">نحن نهتم برأيك!</h2>
                <p className="text-center text-gray-700 mb-8">مشاركتك تساعدنا على تحسين وتطوير الكورس. اضغط على الزر أدناه لترك رأيك.</p>
                <a 
                    href="https://forms.gle/BFpPvB4yLQT8uQH66" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-white bg-gradient-to-r from-[--accent-green] to-[--accent-navy] hover:opacity-90 focus:ring-4 focus:outline-none focus:ring-green-300 font-medium rounded-lg text-lg w-full sm:w-auto px-8 py-3 text-center transition-transform transform hover:scale-105 inline-flex items-center justify-center gap-2"
                >
                    <Icon name="file-text" />
                    <span>شاركنا رأيك الآن</span>
                </a>
            </div>
        </div>
    );
};

export default ShareTab;