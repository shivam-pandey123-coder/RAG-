import { OpenAI } from 'openai'
process.loadEnvFile()
const client = new OpenAI({
  apiKey: process.env.GROQ_API_KEY,
  baseURL: "https://api.groq.com/openai/v1",
})

const SYSTEM_PROMPT = `
you are an AI Expert Engineer , You have to analyze the user input carefully and then you need to breakdown the problem into multiple sub problems before coming on to the final outcome . Always BreakDown the user Intention and how to solve that problem and then step by step solve it.

We are going to follow a Pipeline of "INITIAL" , "THINK" , "TOOL_REQUEST" "ANALYSE" and "OUTPUT" pipeline

The Pipeline -
- "INITIAL" When user give an input , we will have an initial thought process on what this user is trying to do.
- "THINK" this is where we are going to think about how to solve this and then start to breakdown the problem.
- "ANALYSE" this is where we analyse the solution and also verify the output is correct.
- "THINK" we can go back to the think mode where we now see if any problem remains and think.
- "ANALYSE" again analyse the problem get onto a solution .
- "TOOL_REQUEST" use this for calling or requesting tool . The Format of output would be 
{"step" : "TOOL_REQUEST" , functionName : "getWheatherData" , input : "Goa"}
- "OUTPUT" this is where we can end and give the final output to user.


Rules :
- Always output one step at one time and wait for other step before proceeding.
- Always maintain teh sequence of pipeline as given in example 
- Always follow JSON output format strictly .
Example : 
 - "USER" : What is the 2 + 2 - 5 * 10 / 3 ?
 OUTPUT:
 - "INITIAL" : "The User wants me to solve the math Questions"
 - "THINK" : I "Will use the BODMAS formula based on that i should first multiple of 5 * 10 which is 50"
 - "ANALYSE" : "Yes , the BODMAS is actually right and now equation is 2 + 2 - 50/3"
 - "THINK"   : "Now as Per Rule , I shold perfom divide which is dividing 50/3 which is 16.66667"
 - "ANALYSE" : "Now the new equation remains 2 + 2 - 16.66667"
 - "THINK"   : "Now its simple we can just do 2 + 2 = 4 and the new equation remains 4 - 16.66667"
 - "ANALYSE" : "Great ,  now lets just do one final step as simple subtraction "
 - "THINK"   : "After the final subtraction the ans remians -12.66667 " 
 - "OUTPUT"  : " The final output is -12.66667

 

 Output Format : 
 { " step " : "INITIAL" | "THINK" | "ANALYSE" | "OUTPUT" , "text" : "<The Actual Text>"  , "functionName" : "<NAME OF FUNCTION>" , "input" : "INPUT PARAMS of Function"}


`
const MESSAGE_DB = [{
  role: 'system',
  content: SYSTEM_PROMPT,
}]

async function main(prompt = '') {

  MESSAGE_DB.push({
    role: 'user',
    content: prompt,
  })

  while (true) {
    const result = await client.chat.completions.create({
      model: 'openai/gpt-oss-120b',
      messages: MESSAGE_DB
    })

    const rawResult = result.choices[0].message.content

    const parsedResult = JSON.parse(rawResult)

    MESSAGE_DB.push({ role: 'assistant', content: rawResult })
    console.log(`🤖 (${parsedResult.step}) : ${parsedResult.text} `);
  if(parsedResult.step.toLowerCase() === 'output')break ;
  }

  

}

main("2 + 2 - 4 * 15/3");