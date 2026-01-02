const characters = ["A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z",
    "a","b","c","d","e","f","g","h","i","j","k","l","m","n","o","p","q","r","s","t","u","v","w","x","y","z", 
    "0", "1", "2", "3", "4", "5", "6", "7", "8", "9",
    "~","`","!","@","#","$","%","^","&","*","(",")","_","-","+","=","{","[","}","]",",","|",":",";","<",">",".","?","/"];
    

    
function generatePwd() {
    let genPwd1El = document.getElementById("pwd1-el")
    let genPwd2El = document.getElementById("pwd2-el")
    let pwdLength = document.getElementById("pwd-length").value

    if (pwdLength.length === 0) {
        // Default password size is 15
        pwdLength = 15
    }

    let genPwd1 = [];
    let genPwd2 = [];
    
    for (let index = 0; index < pwdLength; index++) {
        genPwd1 += characters[Math.floor(Math.random() * characters.length)]
        genPwd2 += characters[Math.floor(Math.random() * characters.length)]
    }

    
    genPwd1El.value = genPwd1
    genPwd2El.value = genPwd2
}


function copyClipboard(clickedPwd) {
  // Copy the text inside the text field
  navigator.clipboard.writeText(clickedPwd.value);
  
  // Alert the copied text
  alert("Copied to clipboard: " + clickedPwd.value);
}