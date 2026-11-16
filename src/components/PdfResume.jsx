import { Document, Page, Text, View, Link , StyleSheet, Font } from '@react-pdf/renderer'
import { toBulletPoints } from '../utils/formatText'

Font.registerHyphenationCallback(word => [word])

export default function PdfResume({getData, skippedProjects, skippedExperience}){
    
    const styles = StyleSheet.create({
    page :{
        flexDirection : "column",
        backgroundColor : "#FFFFFF",
        color : "#161616",
        paddingTop : 40,
        paddingBottom : 40,
        paddingLeft : 50,
        paddingRight: 50
    },
    name : {
        fontWeight : "bold",
        fontSize : 18,
        paddingBottom : 10
    },
    sectionHeading : {
        fontSize :  12,
        fontWeight : "bold",
        marginTop : 10,
        marginBottom : 5
    },
    textBold :{
        fontWeight : "bold"
    },
    paragraph : {
        fontSize : 10,
        lineHeight : 1.6,
    },
    links : {
        color : "#161616"
    },
    contactData : {
        flexDirection : "row",
        flexWrap : "wrap",
        gap : 5
    },
    locationData :{
        flexDirection : "row"
    },
    educationData : {
        flexDirection : "row",
        gap : 5,
    },
    skillContainer :{
        flexDirection : "row",
        gap : 5,
        paddingTop : 0,
        paddingBottom : 0
    },
    listItemContanier : {
        paddingTop : 5,
        paddingBottom : 5,
        // paddingLeft : 10,   
        paddingRight : 10
        
    },
    projectLink :{
        flexDirection : "row",
        gap : 3
    },
    experienceTopStyle : {
        flexDirection : "row",
        gap : 3
    },
    bulletRow : {
        flexDirection : "row",
    }
   
})


const projectsEl = getData.projects.map(project =>{
    return(
        <View key={project.id} style={[styles.paragraph, styles.listItemContanier]}>
            <View style={{flexDirection : "row", justifyContent : "space-between"}}>
                <Text style={styles.textBold}>{project.projectTitle}</Text>
                <Text style={{alignContent : "center", fontStyle : "italic"}}>{(project.technologies)}</Text>
            </View>
            <View style={{margin : 2}}>
                {toBulletPoints(project.description).map((sentence, index) => {
                                        return(
                                            <View style={styles.bulletRow} key={index}>
                                                <Text>• </Text>
                                                <Text>{sentence.endsWith(".") ? sentence : `${sentence}.` }</Text>
                                            </View>
                                        )
                                    })}
            </View>
            <View style={{flexDirection : "row", gap: "5"}}>
                {project.projectGithub &&<View style={styles.projectLink}>
                    <Link style={styles.links} src={project.projectGithub}>GitHub</Link>
                </View>}
                {project.projectLiveLink && <View style={styles.projectLink}>
                    <Link style={styles.links} src={project.projectLiveLink}>Live Link</Link>
                </View>}
            </View>
        </View>
    )
})

const experiencesEl = getData.experiences.map(experience =>{
    return(
        <View key={experience.id} style={[styles.paragraph,styles.listItemContanier]}>
            <View style={styles.experienceTopStyle}>
                <Text>{experience.role}</Text>
                <Text>|</Text>
                <Text>{experience.experienceStartDate.split("-")[0]}-{experience.experienceEndDate.split("-")[0]}</Text>
            </View>
            <Text>{experience.companyName}</Text>
            <Text>{experience.description}</Text>
        </View>
    )
})

const skillsEl = getData.skills.map(skill =>{
    return(
        <View key={skill.id} style={[styles.paragraph, styles.listItemContanier,styles.skillContainer]}>
            <Text style={styles.textBold}>{skill.category}:</Text>
            <Text>{skill.skillsList}</Text>
        </View>
    )
})


return (
    <Document>
        <Page size="A4" style={styles.page}> 
            <View style={styles.name}>
                <Text>{getData.personalDetails.fullName}</Text>
            </View>
            
            <View style={[styles.paragraph,styles.contactData]}>
                 <View style={[styles.locationData, styles.paragraph]}>
                    <Text>{getData.personalDetails.city}</Text>
                    {getData.personalDetails.district && <Text style={{marginRight : 2}}>,</Text>}
                    <Text>{getData.personalDetails.district}</Text>
                    {getData.personalDetails.state && <Text style={{marginRight : 2}}>,</Text>}
                    <Text>{getData.personalDetails.state}</Text>
                </View>
                {getData.personalDetails.phoneNumber && <Text>|</Text>}
                <Text>{getData.personalDetails.phoneNumber}</Text>
                {getData.personalDetails.email && <Text>|</Text>}
                <Text>{getData.personalDetails.email}</Text>
                {getData.personalDetails.github && <Text>|</Text>}
                {getData.personalDetails.github && 
                <Link style={styles.links} src={getData.personalDetails.github}>{getData.personalDetails.github.replace("https://", "")}</Link>}
                {getData.personalDetails.linkedin && <Text>|</Text>}
                {getData.personalDetails.linkedin && 
                <Link style={styles.links} src={getData.personalDetails.linkedin} >{getData.personalDetails.linkedin.replace("https://www.", "")}</Link>}
                {getData.personalDetails.portfolio && <Text>|</Text>}
                {getData.personalDetails.portfolio && 
                <Link style={styles.links} src={getData.personalDetails.portfolio} >{getData.personalDetails.portfolio.replace("https://", "")}</Link>}
            </View>
            <View style={styles.summarySection}>
                <Text style={styles.sectionHeading}>Summary</Text> 
                <Text style={styles.paragraph}>{getData.summary.professionalSummary}</Text>     
            </View>
            {!skippedProjects &&
            <View>
                <Text style={styles.sectionHeading}>Projects</Text>
                {projectsEl}
            </View>
            }
            { !skippedExperience &&
            <View>
                <Text style={styles.sectionHeading}>Experiences</Text>
                {experiencesEl}
            </View>
            }
            <View>
                <Text style={styles.sectionHeading}>Skills</Text>
                {skillsEl}
            </View>
            <View>
                  <Text style={styles.sectionHeading}>Education</Text>
                  <View style={[styles.paragraph,styles.educationData]}>
                    <Text style={styles.textBold}>{getData.education.degreeName}</Text> 
                    <Text>-</Text>
                    <Text>{getData.education.institution}</Text>
                    <Text>|</Text>
                    <Text>{getData.education.educationStartDate.split("-")[0]}-{getData.education.educationEndDate.split("-")[0]}</Text>
                  </View>
            </View>
        </Page>              
    </Document>  

)
}