import React from "react";

type Person = {
    name: string;
    role: string;
    score: number;
    avatarUrl?: string;
    section: string;
};

type PersonCellProps = {
    person: Person;
};

const PersonCellComponent: React.FC<PersonCellProps> = ({ person }) => {
    const { name, role, score, avatarUrl, section } = person;

    return (
        <div className={`person-cell ${section.toLowerCase()}`}>
            <div className="avatar">
                {avatarUrl ? <img src={avatarUrl} alt={`${name}'s avatar`} /> : <div className="placeholder-avatar" />}
            </div>
            <div className="details">
                <div className="name">{name}</div>
                <div className="role">{role}</div>
            </div>
            <div className="score">{score.toFixed(2)}</div>
        </div>
    );
};

export default PersonCellComponent;