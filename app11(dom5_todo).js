let btn=document.querySelector("button");
let inp=document.querySelector("input");
let ul=document.querySelector("ul");

btn.addEventListener("click",function(){
    // console.log("clicked");
    // console.log(inp.value);


    let item=document.createElement("li");
    item.innerText=inp.value;


    let delBtn=document.createElement("button");
    delBtn.innerText="delete";
    delBtn.classList.add("delete");

    item.appendChild(delBtn);
    ul.appendChild(item);
    inp.value="";   //for reset value
});


// concept of event delegation(using event bubbling)
ul.addEventListener("click",function(event){
    if(event.target.nodeName="BUTTON"){
        let listItem=event.target.parentElement;
        listItem.remove();
        console.log("deleted");
    }
})



// // It's only for existing element not for new created elemnet
// let delBtns=document.querySelectorAll(".delete");
// for(delBtn of delBtns){
//     delBtn.addEventListener("click",function(){
//         // console.log("element deleted");            //for check it's use

//         let par=this.parentElement;
//         console.log(par);
//         par.remove();
//     });
// }