import MoodInput from "@/components/ui/MoodInput"
import MoodOutput from "@/components/MoodOutput"
import { useState } from "react"

const Home = () => {

const [mood, setMood]= useState("");
const [subject,setSubject] = useState("");
const [footer,setFooter] = useState("")
const [generated, setGenerated]= useState(false);


const handleGenerate = () => {
  const lowerMood = mood.toLowerCase();

  if (lowerMood.includes("happy")) {
    setSubject("Happy Day Ahead!");
    setFooter("Stay positive and keep smiling!");
  } else if (lowerMood.includes("sad")) {
    setSubject("just another tough day ");
    setFooter("sending hugs");    
} else if (lowerMood.includes("angry")) {
    setSubject("Need to cool off...");
    setFooter("Deep breaths and relax.");
} else{
    setSubject("Mood Update");
    setFooter("Catch you later!");
}
setGenerated(true);
}

const handleReset = () => {
  setMood("");
  setSubject("");
  setFooter("");
  setGenerated(false);
  

}


  return (
    <div className='max-w-xl mx-auto mt-20 p-6 rounded-lg shadow-sm bg-white space-y-6'>
        <h1 className='text-2xl font-bold text-gray-800'>MoodMail Generator</h1>
        
        {!generated ?(
           <MoodInput mood={mood} setMood={setMood} 
         onGenerate={handleGenerate} 
        disabled={generated}
        />
        ) : (
             <MoodOutput subject={subject} footer={footer} onReset={handleReset} 
        />
        )
        }

    </div>
  )
}


export default Home