import {useState} from "react";
import ReactMarkdown from 'react-markdown'
import {SendHorizontal} from 'lucide-react'

const AIchat = () => {
  const [prompt, setPrompt] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [result, setResult] = useState("");

  const handleSubmit = async(e) => {
    e.preventDefault();
    const prompt = e.target.prompt.value
    setPrompt(prompt)
    setSubmitted(true);
    e.target.prompt.value = "";
    try {
      const res = await fetch("http://localhost:5000/api/ai/chat", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify({prompt}),
      });
      const data = await res.json();
      if(res) setResult(data.message);
    } catch(err){
      console.error(err);
    }
  }
    return(
       <div className="w-full h-26 flex items-center justify-center bg-blue-200">
        <form onSubmit={handleSubmit}>
          <input type="text" name="prompt" className="outline-solid h-10 w-128 rounded-full p-4"/>
          <button type="submit" className="fixed bg-black cursor-pointer h-12 w-12 rounded-full hover:bg-gray-500"><SendHorizontal className="relative left-1/4 text-white"/></button>
        </form>
        {submitted && <p>{prompt}</p>}
        <ReactMarkdown>{submitted && !result ? "Loading..." : result}</ReactMarkdown>
      </div>
    )      
};

export default AIchat;
