import { initializeApp } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-app.js"
import { getDatabase,
         ref,
         push,
         onValue,
         remove   } from "https://www.gstatic.com/firebasejs/12.2.1/firebase-database.js"


const firebaseConfig = 
{ 
    databaseURL : "https://mobapp-2d1d2-default-rtdb.asia-southeast1.firebasedatabase.app/"
}

const app = initializeApp(firebaseConfig);
const database = getDatabase(app)
const referenceInDB = ref(database, "leads")


const inputEl = document.getElementById("inputEl") 
const inputbutton = document.getElementById("iptbtn")
const ulEl = document.getElementById("ul-el")
const deletebtn = document.getElementById("dltbtn")


onValue(referenceInDB, function(snapshot){
const snapshotexits = snapshot.exists()
    if (snapshotexits){
            const snapshotvalues = snapshot.val()
            const leads = Object.values(snapshotvalues)
            render(leads)

    }

})


deletebtn.addEventListener("dblclick" , 
    function(){
        remove(referenceInDB)
        ulEl.innerHTML = " "
})





function render(leads) {
let listitems =" "
for (let i = 0; i < leads.length; i++) {
   listitems += 
`
   <li>
        <a target='_blank' href= '${leads[i]}' >
              ${leads[i]} 
        </a>
    </li> 
`
}
 ulEl.innerHTML = listitems;
}


inputbutton.addEventListener("click", function() {
    push( referenceInDB, inputEl.value)
    inputEl.value = " "
})

