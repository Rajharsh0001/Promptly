let prompt = document.querySelector("#prompt");
let container = document.querySelector(".container");
let btn = document.querySelector("#btn");
let chatContainer = document.querySelector(".chat-container")
let userMessage = null;
let Api_URL = "https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${put your security api key here}"

function createChatBox(html,className){
    let div = document.createElement("div")
    div.classList.add(className)
    div.innerHTML=html 
    return div
}
async function getAPIResponse(ai_chatbox)
{
    let textElement = ai_chatbox.querySelector(".lorem")

    try{
        let response = await fetch(Api_URL,{
            method:"POST",
            headers:{"Content-Type": "application/json"},
            body:JSON.stringify(
                            {
                                "contents": [{
                                    
                                  "parts":[{text: userMessage}]
                                }]
                            }
                        )
        })
        let data = await response.json()
        let API_Response = data?.candidates[0].content.parts[0].text;
        textElement.innerText = API_Response;

        //console.log(API_Response);

    }
    catch(error){
        console.log(error);
    }
    finally{
        ai_chatbox.querySelector(".loading").style.display="none"
    }

}

function showLoading(){
    let html = `<div class="img">
                <img src="chatbot.svg" alt="ai">

            </div>
            <p class="lorem"></p>
            <img class = "loading" src = "Loading.gif" alt="loading" height="40" width=40>`;
    let ai_chatbox = createChatBox(html,"aiChatbox")
    chatContainer.appendChild(ai_chatbox)
    getAPIResponse(ai_chatbox)

    
}


btn.addEventListener("click",()=>{
    userMessage = prompt.value
    if(userMessage=="")
    {
        container.style.display="flex"
    }
    {
        container.style.display="none"
    }

    //console.log(userMessage)
    if(!userMessage) return;
    let html = `
            <div class="img">
                <img src="user.svg" alt="user">

            </div>
            <p class="lorem"></p>`;
    let user_Chatbox = createChatBox(html,"userChatbox")
    user_Chatbox.querySelector(".lorem").innerText = userMessage
    chatContainer.appendChild(user_Chatbox)
    prompt.value = "";

    //chatbot response
    setTimeout(showLoading,500)

})
