const OpenAI = require("openai");
const dotenv = require("dotenv");

dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_KEY,
  baseURL: process.env.BASE_URL
});

const chat = async(req, res) => {
  try{
    const {prompt} = req.body;
    console.log(prompt);
    const completion = await openai.chat.completions.create({
    model: "mistralai/mistral-medium-3.5-128b",
    messages: [
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.70,
      top_p: 100,
      max_tokens: 8192,
    });
    //console.log(completion.choices[0].message.content);
    console.log(JSON.stringify(completion, null, 2));
  return res.json({success:true, message: completion.choices[0].message.content});
  }catch(err){
    res.json({success: false, message: `Error: ${err.message}`});
  }
};

module.exports = {chat};
