import React from "react"
import "./MainTab.css"

type UserMetaData = {
    imageUrl: string | undefined,
    name: string,
    surname: string
};

type DataWithTitle = {
    title: string,
    data: string[]
}

interface ProfileCardProps {
    userMetaData: UserMetaData
    userData: DataWithTitle
}

interface SkillsCardProps {
    skillsData: DataWithTitle
}

const ProfileCard: React.FC<ProfileCardProps> = ({ userMetaData, userData }) => {
    return (
        <div className="profile-card">
            <div className="image-container">
                {userMetaData.imageUrl === undefined ? (
                    <img alt="" />
                ) : (
                    <img src={userMetaData.imageUrl} alt="" />
                )}
            </div>
            <div className="data-container">
                <h3 className="data-title">{userMetaData.name} {userMetaData.surname}</h3>
                <ul className="data-table">
                    {userData.data.map(item => ( 
                        <li>{item}</li>
                    ))}
                </ul>
            </div>
        </div>
    )
}

const SkillsCard: React.FC<SkillsCardProps> = ({ skillsData }) => {
    return (
        <div className="skills-card">
            <h3 className="data-title">{skillsData.title}</h3>
            <ul className="data-table">
                {skillsData.data.map(item => ( 
                    <li>{item}</li>
                ))}
            </ul>
        </div>
    )
}

export default function MainTab({}) {

    let MyShortData: UserMetaData = {
        imageUrl: `data:image/jpg;base64, ${import.meta.env.VITE_MY_IMAGE_URL}`,
        name: import.meta.env.VITE_MY_NAME || "Mikhail",
        surname: import.meta.env.VITE_MY_SURNAME || "Sofin"
    };

    let MyHardSkills: DataWithTitle = {
        title: "Hard skills",
        data: [
            "Python",
            "React/React Native",
            "C/C++",
            "GoLang",
            "Docker",
            "Kubernetes"
        ]
    }

    let MySoftSkills: DataWithTitle = {
        title: "Soft skills",
        data: [
            "Agile",
            "Scrum"
        ]
    }

    let MyData: DataWithTitle = {
        title: "",
        data: [
            "Full-Stack Developer with 5 years in production",
            "DevOps deep knowladge and expirience",
            "Specialist in Computer Vision"
        ]
    }

    // if (import.meta.env.PROD) {
    //     TODO: Implement here backend fetch call   
    // }

    return (
        <div className="main-tab">
            <ProfileCard userMetaData={MyShortData} userData={MyData}/>
            <div className="skills-block">
                <SkillsCard skillsData={MyHardSkills}/>
                <SkillsCard skillsData={MySoftSkills}/>
            </div>
        </div>
    );
}