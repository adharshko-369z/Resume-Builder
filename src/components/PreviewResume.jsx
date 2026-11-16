import { toBulletPoints } from "../utils/formatText"


export default function PreviewResume({getData, skippedProjects, skippedExperience}){
   
    const projectsRenderEl = getData.projects.map(project =>{

        return(
            <div key={project.id} className="project-resume-container list-item-contanier">
                <div className="project-top">
                    <p className="text-bold">{project.projectTitle}</p>
                    <p className="project-technologies" >{(project.technologies)}</p>
                </div>
                <ul>
                    {toBulletPoints(project.description).map((sentence, index) => {
                        return(
                            <li key={index}>{sentence}</li>
                        )
                    })}
                </ul>
                <div className="project-links">
                    {project.projectGithub &&
                    <div className="project-link">
                        <a href={project.projectGithub} target="_blank" rel="noopener noreferrer">
                            GitHub
                        </a>
                    </div>
                    }
                    {project.projectLiveLink &&
                    <div className="project-link">
                        <a href={project.projectLiveLink} target="_blank" rel="noopener noreferrer">
                            Live Link
                        </a>
                    </div>
                    }
                </div>
            </div>
        ) 
    })

    const experiencesRenderEl = getData.experiences.map(experience =>{
        return(
            <div key={experience.id} className="experience-resume-container list-item-contanier">
                <div className="experience-top-style">
                    <p>{experience.role}</p>
                    <p>|</p>
                    <p className="education-period">{experience.experienceStartDate.split("-")[0]}-{experience.experienceEndDate.split("-")[0]}</p>
                </div>
                <p>{experience.companyName}</p>
                <p>{experience.description}</p>
                
            </div>
        )
    })

    const skillsRenderEl = getData.skills.map(skill =>{
        return(
            <div key={skill.id} className="skill-resume-container list-item-contanier">
                <p className="text-bold">{skill.category}:</p>
                <p>{skill.skillsList}</p>
            </div> 
        )
    })

    return (
     <div className="preview-container">
        <div className="preview-wrapper">
            <h2>Resume Preview</h2>
            <section className="preview-resume-section"> 
                    <h2>{getData.personalDetails.fullName}</h2>
                        <div className="contact-data">
                            <div className="location-data">
                                <p>{getData.personalDetails.city}</p>
                                <p className="seperater-comma">,</p>
                                <p>{getData.personalDetails.district}</p>
                                <p className="seperater-comma">,</p>
                                <p>{getData.personalDetails.state}</p>
                            </div>
                        {getData.personalDetails.phoneNumber && <p>|</p>}
                        <p>{getData.personalDetails.phoneNumber}</p>
                        {getData.personalDetails.email && <p>|</p>}
                        <p>{getData.personalDetails.email}</p>

                        {getData.personalDetails.github && <p>|</p>}
                        {getData.personalDetails.github && 
                        <a href={getData.personalDetails.github} target="_blank" rel="noopener noreferrer">
                            {getData.personalDetails.github.replace("https://", "")}
                        </a>}

                        {getData.personalDetails.linkedin && <p>|</p>}
                        {getData.personalDetails.linkedin && 
                        <a href={getData.personalDetails.linkedin} target="_blank" rel="noopener noreferrer">
                            {getData.personalDetails.linkedin.replace("https://www.", "")}
                        </a>}
                        
                        {getData.personalDetails.portfolio && <p>|</p>}
                        {getData.personalDetails.portfolio && 
                        <a href={getData.personalDetails.portfolio} target="_blank" rel="noopener noreferrer">
                            {getData.personalDetails.portfolio.replace("https://", "")}
                        </a>}
                    </div>
                <div className="summary-resume-section">
                    <h3 className="preview-resume-section-heading">Summary</h3>      
                    <p>{getData.summary.professionalSummary}</p>
                </div>
                {!skippedProjects && 
                <div className="projects-resume-section ">
                    <h3 className="preview-resume-section-heading">Projects</h3>
                        {projectsRenderEl}
                </div> 
                }
                {!skippedExperience &&
                <div className="experiences-resume-section">
                    <h3 className="preview-resume-section-heading">Experiences</h3>
                        {experiencesRenderEl}
                </div> 
                } 
                <div className="skills-resume-section ">
                    <h3 className="preview-resume-section-heading">Skills</h3>
                    {skillsRenderEl}
                </div>
                <div className="educatiion-resume-section">
                    <h3 className="preview-resume-section-heading">Education</h3>
                    <div className="education-resume-contanier">
                        <p className="text-bold">{getData.education.degreeName}</p> <p>-</p>
                        <p> {getData.education.institution}</p> <p>|</p>
                        <p className="education-period">{getData.education.educationStartDate.split("-")[0]}-{getData.education.educationEndDate.split("-")[0]}</p>
                    </div>
                </div>
            </section>              
        </div>    
     </div>   
)
}
