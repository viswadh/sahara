var form=document.getElementById("formid");
function submit(event){
    event.preventDefault();

}
form.addEventListener("submit",submit)


function fun_name(){
    var food_name=document.getElementById("foodName").value
    var quantity=document.getElementById("quantity").value
    var Donorname=document.getElementById('Donorname').value
    var mobilenumber=document.getElementById('mobilenumber').value
    var CityorVillage=document.getElementById('CityorVillage').value
    var expiry=document.getElementById("expiryDate").value
    console.log(food_name,quantity,Donorname,mobilenumber,CityorVillage,expiry)
    document.getElementById("editn").innerHTML=food_name
    document.getElementById('editq').innerHTML=quantity
    document.getElementById('editd').innerHTML=Donorname
    document.getElementById('edits').innerHTML=mobilenumber
    document.getElementById('edita').innerHTML=CityorVillage
    document.getElementById("edite").innerHTML=expiry
    
    document.getElementById("formid").reset();
}
document.getElementById("myBtn").addEventListener("click", fun_name);
function copyPhoneNumber() {
    // Get the text content of the element with the id 'phoneNumber'
    var edits = document.getElementById('edits').innerText;

    // Create a textarea element to hold the text
    var textarea = document.createElement('textarea');
    textarea.value = edits;

    // Append the textarea to the document
    document.body.appendChild(textarea);

    // Select the text in the textarea
    textarea.select();

    // Copy the selected text to the clipboard
    document.execCommand('copy');

    // Remove the textarea from the document
    document.body.removeChild(textarea);

    // Alert the user that the text has been copied
    alert('Phone number copied: ' +edits);
}