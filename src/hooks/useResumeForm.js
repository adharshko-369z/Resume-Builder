import { useState, useEffect } from "react";
import { exampleResumeData } from "../data/exampleResumeData";
import { initialFormData, formCloneObjs } from "../data/formDefaults";


export function loadSavedData(){
    try{
      return JSON.parse(localStorage.getItem("resumeData")) ?? initialFormData
    } catch {
      return initialFormData
    }
  }

export default function useResumeForm(){
    const [formData, setFormData] = useState(loadSavedData)

    useEffect(()=>{
        localStorage.setItem("resumeData", JSON.stringify(formData))
      },[formData])
    
      function clearResumeData(){
        setFormData(initialFormData)
      }
    
      function handleSubmit(e){
        e.preventDefault()
      }
    
      function handleChange(e){
        const {name,value} = e.target
        const section = e.target.dataset.section
    
        const arraySections = ["projects", "experiences", "skills"]
    
        if(!section) return
    
        if(arraySections.includes(section)){
          const arrayId = e.target.dataset.id
          setFormData(prevFormData => {
            return{
              ...prevFormData,
              [section] : prevFormData[section].map(arrayItem=>{
                if( arrayId === arrayItem.id){
                  return {...arrayItem,[name] : value}
                }
                return arrayItem
              })      
            }
          })
        }else{
          setFormData(prevFormData=>{
            return{
              ...prevFormData,
              [section]:{
               ...prevFormData[section],
                [name] : value
              }
            }
          })
        }
      }
    
      function addArrayItem(section){
        setFormData(prevFormData => {
          return{
            ...prevFormData,
            [section] : [
              ...prevFormData[section],
            {...formCloneObjs[section],id:crypto.randomUUID()}
          ]
          }
        })
      }
    
      function deleteArrayItem(id,section){
        setFormData(prevFormData => {
          return{
            ...prevFormData,
            [section] : prevFormData[section].filter(arrayItem => arrayItem.id !== id)
          }
        })
      }

      function loadExampleData(){
        setFormData(exampleResumeData)
      }

    return{
        formData,
        setFormData,
        handleChange,
        handleSubmit,
        addArrayItem,
        deleteArrayItem,
        clearResumeData,
        loadExampleData
    }  
}