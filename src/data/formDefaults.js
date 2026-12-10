export const initialFormData = {
    personalDetails:{
      fullName : "",
      phoneNumber : "",
      email : "",
      city: "",
      district : "",
      state : "",
      github : "",
      linkedin : "",
      portfolio : ""
    },
    education : {
      degreeName : "",
      institution : "",
      educationStartDate : "",
      educationEndDate : ""
    },
    projects : [
      {
        id : crypto.randomUUID(),
        projectTitle : "",
        technologies : "",
        description : "",
        projectGithub : "",
        projectLiveLink : ""
      }
    ],
    experiences : [
      {
        id : crypto.randomUUID(),
        companyName : "",
        role : "",
        description : "",
        experienceStartDate : "",
        experienceEndDate : ""
      }
    ],
    skills : [
        {
          id : crypto.randomUUID(),
          category : "",
          skillsList : ""
        }
      ],
    summary : {
      professionalSummary : ""
    }
  }

  
export const formCloneObjs = {
      projects: {
        projectTitle : "",
        technologies : "",
        description : "",
        projectGithub : "",
        projectLiveLink : ""
      },
      experiences: {
        companyName : "",
        role : "",
        description : "",
        experienceStartDate : "",
        experienceEndDate : ""
      },
      skills: {
        category : "",
        skillsList : ""
      }
    }
  