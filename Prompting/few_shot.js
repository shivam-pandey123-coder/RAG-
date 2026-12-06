import {OpenAI} from 'openai'
process.loadEnvFile()
const client  = new OpenAI({
  apiKey : process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
})

async function main(){
   const result  = await client.chat.completions.create({
    model : 'openai/gpt-oss-120b',
    messages :[{role :'user' , content : `what is 2 + 2 equals ?
      Do not add anything else from your end , take sample form the example  
      Examples :
      - What is 3 + 3 equals ?
        Expected Output: 6 (Six)
      - What is 3 + 4 equals ?
        Expected Output: 7 (Seven)
      `}],
  })
  console.log(`Ans from OpenAI API :` , result.choices[0].message.content);
  
}

main();