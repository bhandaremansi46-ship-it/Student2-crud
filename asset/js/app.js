const c1=console.log
const stdForm=document.getElementById('stdForm')
const stdContainer=document.getElementById('stdContainer')
const fnamecontrol=document.getElementById('fname')
const lnamecontrol=document.getElementById('lname')
const emailcontrol=document.getElementById('email')
const contactcontrol=document.getElementById('contact')
const addStdBtn=document.getElementById('addStdBtn')
const updateStdBtn=document.getElementById('updateStdBtn')

let studentArray=[
    {
        fname:'Mansi',
        lname:'Bhandare',
        email:'mansi@gmail.com',
        contact:'1234567890',
        stdId:'1'
    }
];
if(localStorage.getItem('studentArray')){
    studentArray=JSON.parse(localStorage.getItem('studentArray'))
}
 
const uuid=()=>{
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g ,(character)=>{
        const random=(Math.random()*16)|0;
        const value =character=='x'
        ? random
        :(random & 0x3)|0x8;
        return value.toString(16);
    });
}
function create(arr){
    let result="";
    arr.forEach((std,i)=>{
        result+= ` 
          <tr id="${std.stdId}">
                                <td>${i+1}</td>
                                <td>${std.fname} </td>
                                <td>${std.lname}</td>
                                <td>${std.email}</td>
                                <td>${std.contact}</td>
                                <td>
                                <i  onclick="onEdit(this)" role="button" 
                                  class="fa-regular fa-pen-to-square fa-2x text-success"></i>
                                </td>
                                <td>
                                <i  onclick="onRemove(this)" role="button" 
                                class="fa-solid fa-trash fa-2x text-danger"></i>
                                </td>
                            </tr>
        
        `;
    })
    stdContainer.innerHTML=result;
}
create(studentArray)

function onsubmit(eve){
    eve.preventDefault()
    let NEW_STD={
        fname:fnamecontrol.value,
        lname:lnamecontrol.value,
        email:emailcontrol.value,
        contact:contactcontrol.value,
        stdId:uuid()
    }
    studentArray.push(NEW_STD)

   
    localStorage.setItem('studentArray',JSON.stringify(studentArray))
    let tr=document.createElement('tr')
    tr.id=NEW_STD.stdId
    tr.innerHTML=` 
                                <td>${studentArray.length}</td>
                                <td>${NEW_STD.fname} </td>
                                <td>${NEW_STD.lname}</td>
                                <td>${NEW_STD.email}</td>
                                <td>${NEW_STD.contact}</td>
                                <td>
                                <i onclick="onEdit(this)" role="button" 
                                 class="fa-regular fa-pen-to-square fa-2x text-success"></i>
                                </td>
                                <td>
                                <i onclick="onRemove(this)" role="button" 
                                class="fa-solid fa-trash fa-2x text-danger "></i>
                                </td>
    
    `
    stdContainer.append(tr)
     stdForm.reset()

}

function onRemove(ele){
    let REMOVE_ID=ele.closest('tr')

    let getIndex=studentArray.findIndex(std=>{
        return std.stdId===REMOVE_ID
    })

    let REMOVED_STD=studentArray.splice(getIndex,1)
    localStorage.setItem('studentArray',JSON.stringify(studentArray))
    ele.closest('tr').remove()
    let allTrs=document.querySelectorAll('#stdContainer tr')
    allTrs.forEach((tr,i)=>{
        tr.firstElementChild.innerText=i+1
    })
   
    
}

function onEdit(ele){
    let EDIT_ID=ele.closest('tr').id

    localStorage.setItem('EDIT_ID',EDIT_ID)

    let EDIT_OBJ=studentArray.find(std=>{
        return std.stdId===EDIT_ID
    })

    fnamecontrol.value=EDIT_OBJ.fname
    lnamecontrol.value=EDIT_OBJ.lname
    emailcontrol.value=EDIT_OBJ.email
    contactcontrol.value=EDIT_OBJ.contact

    addStdBtn.classList.add('d-none')
    updateStdBtn.classList.remove('d-none')

}

function onUpdate(){
    let UPDATE_ID=localStorage.getItem('EDIT_ID')

    let UPDATED_OBJ={
        fname:fnamecontrol.value,
        lname:lnamecontrol.value,
        email:emailcontrol.value,
        contact:contactcontrol.value,
        stdId:UPDATE_ID

    }
     stdForm.reset()
    let getIndex=studentArray.findIndex(std=>{
        return std.stdId===UPDATE_ID
    })
  
    studentArray[getIndex]=UPDATED_OBJ
    localStorage.setItem('studentArray',JSON.stringify(studentArray))
    
    create(studentArray)
    let tr=document.getElementById(UPDATE_ID)

    addStdBtn.classList.remove('d-none')
    updateStdBtn.classList.add('d-none')
}

stdForm.addEventListener('submit',onsubmit)
updateStdBtn.addEventListener('click',onUpdate)