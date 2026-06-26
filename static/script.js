const chatBox=document.getElementById("chat-box");
const input=document.getElementById("user-input");

function addMessage(message,type){

    const div=document.createElement("div");

    div.className=type==="user" ? "user-message" : "bot-message";

    div.innerHTML=message;

    chatBox.appendChild(div);

    chatBox.scrollTop=chatBox.scrollHeight;

}

async function sendMessage(){

    const message=input.value.trim();

    if(message==="") return;

    addMessage(message,"user");

    input.value="";

    const loading=document.createElement("div");

    loading.className="bot-message";

    loading.innerHTML="Typing...";

    chatBox.appendChild(loading);

    chatBox.scrollTop=chatBox.scrollHeight;

    const response=await fetch("/chat",{

        method:"POST",

        headers:{

            "Content-Type":"application/json"

        },

        body:JSON.stringify({

            message:message

        })

    });

    const data=await response.json();

    loading.remove();

    addMessage(data.response,"bot");

}

input.addEventListener("keypress",function(e){

    if(e.key==="Enter"){

        sendMessage();

    }

});