//ポンのボタン
/*
function message_return(){
    let result = document.getElementById("message");
    result.innerText =which_hand();
    result.style.cssText="color:green; font-size: 40px;";
}
*/

function message_return(){
    let result = document.getElementById("message");
    let fortune =  Math.floor(Math.random()*10)//0以上1未満
    if(fortune <= 3){
        result.innerText ="グー"
        result.style.cssText="color:green; font-size: 40px;";
    }else if(fortune <= 6){
        result.innerText ="チョキ"
        result.style.cssText="color:blue; font-size: 40px;";
    }else{
        result.innerText ="パー"
        result.style.cssText="color:red; font-size: 40px;";
    }
}
//グーのボタン
function rock_hand(){
    let rock =document.getElementById("hands");
    rock.innerText="Rock";
    rock.style.cssText="color:green; font-size: 50px;";
}
//チョキのボタン
function scissor_hand(){
    let rock =document.getElementById("hands");
    rock.innerText="Scissor";
    rock.style.cssText="color:blue; font-size: 50px;";
}
//パーのボタン
function paper_hand(){
    let rock =document.getElementById("hands");
    rock.innerText="Paper";
    rock.style.cssText="color:red; font-size: 50px;";
}

//リセットのボタン
function reset(){
    // messageの初期化
    let result = document.getElementById("message");
    result.innerHTML = "あとだし<br>じゃんけん";
    result.style.cssText = "color:black; font-size:20px;";

    // handsの初期化
    let hands = document.getElementById("hands");
    hands.innerText = "あなたの手";
    hands.style.cssText = "color:black; font-size:20px;";
}
