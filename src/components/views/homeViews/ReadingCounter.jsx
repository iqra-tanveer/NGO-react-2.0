import React, { useState } from 'react';

const ReadingCounter = () => {
    const [pagesRead, setPagesRead] = useState(0);

    const increment = () => setPagesRead(prev => prev + 1);
    const decrement = () => setPagesRead(prev => prev > 0 ? prev - 1 : 0);
    const reset = () => setPagesRead(0);

    return (
        <div className="bg-white p-8 rounded-3xl shadow-xl max-w-sm mx-auto my-12 border border-stone-100 reveal">
            <h3 className="text-2xl font-black text-forest-dark mb-2 text-center">Daily Reading Goal</h3>
            <p className="text-gray-500 text-sm text-center mb-8 uppercase tracking-widest font-bold">Track your progress</p>
            
            <div className="flex flex-col items-center justify-center space-y-6">
                <div className="text-7xl font-black text-amber flex items-baseline">
                    {pagesRead}
                    <span className="text-lg text-gray-400 font-bold ml-2 uppercase">Pages</span>
                </div>
                
                <div className="flex gap-4 w-full justify-center">
                    <button 
                        onClick={decrement}
                        className="w-16 h-16 rounded-2xl bg-cream border-2 border-forest-light text-forest font-black text-2xl hover:bg-forest-light hover:text-white transition-all flex items-center justify-center"
                    >
                        -
                    </button>
                    <button 
                        onClick={increment}
                        className="h-16 flex-1 rounded-2xl bg-forest text-white font-black text-xl hover:bg-forest-dark shadow-lg shadow-forest/20 transition-all flex items-center justify-center"
                    >
                        + 1 Page
                    </button>
                </div>
                
                <button 
                    onClick={reset}
                    className="text-xs font-bold text-gray-400 hover:text-red-500 uppercase tracking-widest transition-colors flex items-center gap-2"
                >
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
                    </svg>
                    Reset Progress
                </button>
            </div>
            
            <div className="mt-8 pt-6 border-t border-stone-100">
                <p className="text-xs text-center text-gray-400 italic">
                    "Iqra" - Read in the name of your Lord who created.
                </p>
            </div>
        </div>
    );
};

export default ReadingCounter;
