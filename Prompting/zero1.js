import {OpenAI} from 'openai'
process.loadEnvFile()
const client  = new OpenAI({
  apiKey : process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
})

async function main(){
   const result  = await client.chat.completions.create({
    model : 'openai/gpt-oss-120b',
    messages :[{role :'user' , content : 'tell me story about little red ridding hood'}],
  })
  console.log(`Ans from OpenAI API :` , result.choices[0].message.content);
  
}

main();