import React, { useState, useEffect } from 'react';

interface WelcomeScreenProps {
    onStart: () => void;
}

const WelcomeScreen: React.FC<WelcomeScreenProps> = ({ onStart }) => {
    const [title, setTitle] = useState('');
    const [subtitle, setSubtitle] = useState('');
    const [showButton, setShowButton] = useState(false);
    const [isExiting, setIsExiting] = useState(false);

    const titleText = "Smarter With AI";
    const subtitleText = "مـبسوطين انك في الكورس معانا 💚";

    useEffect(() => {
        const type = (text: string, setter: React.Dispatch<React.SetStateAction<string>>, speed: number, callback?: () => void) => {
            let i = 0;
            setter('');
            const interval = setInterval(() => {
                if (i < text.length) {
                    setter(prev => prev + text.charAt(i));
                    i++;
                } else {
                    clearInterval(interval);
                    if (callback) setTimeout(callback, 500);
                }
            }, speed);
        };

        const startAnimation = () => {
          type(titleText, setTitle, 100, () => {
              document.getElementById('welcome-title')?.classList.remove('typewriter-anim', 'typewriter-ltr');
              type(subtitleText, setSubtitle, 75, () => {
                  document.getElementById('welcome-subtitle')?.classList.remove('typewriter-anim', 'typewriter-rtl');
                  setShowButton(true);
              });
          });
        }
        
        setTimeout(startAnimation, 1000);

    }, []);
    
    const handleStartClick = () => {
        setIsExiting(true);
        setTimeout(onStart, 700);
    };

    return (
        <div id="welcome-screen" className={`fixed inset-0 bg-[#1e2d44] flex flex-col justify-center items-center z-50 transition-opacity duration-700 ${isExiting ? 'opacity-0' : 'opacity-100'}`}>
            <div className="text-center">
                <img src="https://i.ibb.co/mrxY5d8z/Untitled-design-1.png" alt="Smarter With AI Logo" className="w-32 h-32 mx-auto mb-6 rounded-full bg-white p-2 shadow-lg animate-fadeIn" style={{ animationDelay: '0.5s' }}/>
                <div dir="ltr">
                    <h1 id="welcome-title" className={`text-4xl sm:text-5xl font-bold text-[--text-light] mb-4 ${title.length === 0 ? 'typewriter-anim typewriter-ltr' : ''}`}>
                        {title}
                    </h1>
                </div>
                <p id="welcome-subtitle" className={`text-lg sm:text-xl text-[--accent-green] mt-2 ${title.length > 0 && subtitle.length === 0 ? 'typewriter-anim typewriter-rtl' : ''}`}>
                    {subtitle}
                </p>
                {showButton && (
                    <button id="start-btn" onClick={handleStartClick} className="mt-12 bg-gradient-to-r from-[--accent-green] to-[--accent-navy] text-white font-bold py-3 px-10 rounded-lg text-xl transition-all transform animate-fadeInUp pulse-animate">
                        ابدأ الآن
                    </button>
                )}
            </div>
        </div>
    );
};

export default WelcomeScreen;