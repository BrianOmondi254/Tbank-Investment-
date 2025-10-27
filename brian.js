le// personal account main option display content
 function personalAccount(){
  document.getElementById("mainOptions").style.display="none";
  document.getElementById("optionMain").style.display="block";
}

//send money option
function personal() {
  document.getElementById("send").style.display="block";
  document.getElementById("optionMain").style.display="none";
}

// send money to personal account
function pAccount() {
  document.getElementById("sendPersonal").style.display="block";
  document.getElementById("send").style.display="none";   
}

//back to optionMain from send money
function backL() {
  document.getElementById("optionMain").style.display="block";
  document.getElementById("send").style.display="none";
}
    
//back to optionMain
function submitSend() {
  document.getElementById("send").style.display="block";
  document.getElementById("sendPersonal").style.display="none";

}
//options for send money to general account

function gAccount() {
  document.getElementById("sendGeneral").style.display="block";
  document.getElementById("send").style.display="none";
}
//back to sendGeneral
function sendGa() {
  document.getElementById("send").style.display="block";
  document.getElementById("sendGeneral").style.display="none";
  
}
//select account  a/c display 
function sendGl() {
  document.getElementById("sendGeneral").style.display="none";
  document.getElementById("selectC").style.display="block";
}
//select account back option display
function subS() {
  document.getElementById("selectC").style.display="none";
  document.getElementById("sendGeneral").style.display="block";
  
}
//selected group display
function soccoA() {
  document.getElementById("selectC").style.display="none";
  document.getElementById("selectN").style.display="block";
}
//selected group display
function soccoB() {
  document.getElementById("selectC").style.display="none";
  document.getElementById("selectN").style.display="block";
}
//selected group display
function soccoC() {
  document.getElementById("selectC").style.display="none";
  document.getElementById("selectN").style.display="block";
}
//selected group nome submit option
function nameM() {
  document.getElementById("optionMain").style.display="block";
  document.getElementById("selectN").style.display="none";
}
//select account submit options
function soccoD() {
  document.getElementById("selectC").style.display="none";
  document.getElementById("optionMain").style.display="block";
}
//pin input for account balance 
function personalA() {
  document.getElementById("accountB").style.display="block";
  document.getElementById("optionMain").style.display="none";
}
//account balance notification
function bal() {
  document.getElementById("accountB").style.display="none";
  document.getElementById("balance").style.display="block";
}
//account balance ok option display
function par() {
  document.getElementById("balance").style.display="none";
  document.getElementById("optionMain").style.display="block";
  alert("successful")
}
//min statement display options
function personalB() {
  document.getElementById("optionMain").style.display="none";
  document.getElementById("statement").style.display="block";
}
//short mini statements
function short  () {
  document.getElementById("statement").style.display="none";
  document.getElementById("month").style.display="block";
}
//pin entry for mini statements
function enterP() {
  alert("notification content comprizing of at list the last three latest  transaction")
  document.getElementById("month").style.display="none";
  document.getElementById("optionMain").style.display="block";
}
//mini statements for long statements
function long() {
  document.getElementById("statement").style.display="none";
  document.getElementById("state").style.display="block";
}
//long statement options
function month() {
  document.getElementById("state").style.display="none";
  document.getElementById("email").style.display="block";
}
//submit button option in entries of long statements 
function numberE() {
  document.getElementById("email").style.display="none";
  alert("notification content option for statement for long statements")
  document.getElementById("optionMain").style.display="block";
}
//back option for long statements input 
function monthY() {
  document.getElementById("state").style.display="none";
  document.getElementById("optionMain").style.display="block";
}

//option for withdraw
function shortS() {
  document.getElementById("statement").style.display="none";
  document.getElementById("optionMain").style.display="block";
}
function personalC() {
  document.getElementById("withdraw").style.display="block";
  document.getElementById("optionMain").style.display="none";
}//withdrawal options display
function draw() {
  document.getElementById("withdraw").style.display="none";
  document.getElementById("mpesa").style.display="block";
}
//withdrawal option back options display 
function withdrawA() {
  document.getElementById("withdraw").style.display="none";
  document.getElementById("optionMain").style.display="block";
}
//submit option in withdrawal to mpesa
function withD () {
  document.getElementById("mpesa").style.display="none";
  document.getElementById("not").style.display="block";
}
//ok option in transaction for withdrawal
function notR() {
  document.getElementById("not").style.display="none";
  document.getElementById("optionMain").style.display="block";
}
//change pin display
function personalD() {
  document.getElementById("optionMain").style.display="none";
  document.getElementById("change").style.display="block";
}
//change pin forgotten pin display
function forgotten() {
  document.getElementById("change").style.display="none";
  document.getElementById("for").style.display="block";
}
//forgotten pin submit option display
function tra() {
  document.getElementById("for").style.display="none";
  alert("notification statement base on related data entries ")
  document.getElementById("optionMain").style.display="block";
}
//new pin display options
function newPin() {
  document.getElementById("change").style.display="none";
  document.getElementById("newP").style.display="block";
}
//change pin submit display
function newC() {
  document.getElementById("newP").style.display="none";
  alert("change made  statement")
  document.getElementById("optionMain").style.display="block";
}

//entry of cord
function sendGr () {
  document.getElementById("sendGeneral").style.display="none";
  document.getElementById("groupNa").style.display="block"; 
}

//enter cord submission button
function nSubmit() {
  document.getElementById("optionMain").style.display="block";
  document.getElementById("groupNa").style.display="none";
  
}

//back option to personal account
function backT() {
  document.getElementById("mainOptions").style.display="block";
  document.getElementById("optionMain").style.display="none";
}
  
//display main options  
function backOptions(){
  document.getElementById("optionsMain").style.display="block";
  document.getElementById("accountOptions").style.display="none";
}
//general account main option display content
function generalAccount() {
  document.getElementById("generalMainOptions").style.display="block";
  document.getElementById("mainOptions").style.display="none";
}
//back to maim option main options
function goBackOption() {
  document.getElementById("mainOptions").style.display="block";
  document.getElementById("generalMainOptions").style.display="none";
} 
//display my account list (my group)
function myGroups() {
  document.getElementById("myGroup").style.display="block";
  document.getElementById("generalMainOptions").style.display="none"; 
}
//display back to general main options
function back() {
  document.getElementById("generalMainOptions").style.display="block";
  document.getElementById("myGroup").style.display="none";
  }
  //display create account options
  function create() {
    document.getElementById("createGroups").style.display="block";
    document.getElementById("generalMainOptions").style.display="none"; 
  }
  //display back option for general account options
  function backButton() {
    document.getElementById("generalMainOptions").style.display="block";
    document.getElementById("createGroups").style.display="none";
  }
  //pending account options
  function pendingAccount() {
    document.getElementById("pendingAccounts").style.display="block";
    document.getElementById("createGroups").style.display="none";
  }
  function backGo() {
    document.getElementById("generalMainOptions").style.display="block";
    document.getElementById("pendingAccounts").style.display="none";
  }
  function selectGroup() {
    document.getElementById("selectName").style.display="block";
    document.getElementById("pendingAccounts").style.display="none"; 
  }
  function backG() {
    document.getElementById("pendingAccounts").style.display="block";
    document.getElementById("selectName").style.display="none";
  } 

