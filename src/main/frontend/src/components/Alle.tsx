import React, { useState } from 'react';
import '../styles/Flip.css'; // CSS enthält die Flip-Logik

const Card: React.FC<{
    imgSrc: string;
    title: string;
    description: string;
    link: string;
}> = ({ imgSrc, title, description, link }) => {
    const [flipped, setFlipped] = useState(false);

    return (
        <div
            className={`card relative w-[1000px] h-[200px] cursor-pointer ${flipped ? 'flipped' : ''}`}
            onClick={() => setFlipped(!flipped)}
        >
            {/* Front Face */}
            <div className="face front bg-gray-800 flex justify-center items-center">
                <div className="text-center">
                    <span className="material-symbols-outlined">person</span>
                    <h3 className="text-white text-xl">{title}</h3>
                </div>
            </div>

            {/* Back Face */}
            <div className="face back bg-white flex justify-center items-center shadow-lg p-4">
                <div className="text-center">

                    <p className="text-gray-800 mb-4">{description}</p>
                    <a
                        href={link}
                        className="inline-block px-4 py-2 border border-gray-800 text-gray-800 font-bold hover:bg-gray-800 hover:text-white transition-colors"
                    >
                        Read More
                    </a>
                </div>
            </div>
        </div>
    );
};

const Alle: React.FC = () => {
    return (
        <div className="flex space-x-6 justify-center items-center h-screen bg-gray-900">
            <Card
                imgSrc="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&icon_names=person_cancel"
                title="Design"
                description="Lorem ipsum dolor sit amet consectetur adipisicing elit. Quas cum cumque minus iste veritatis provident at."
                link="#"
            />

        </div>
    );
};

export default Alle;
