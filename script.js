 function regist() {
   
     var Name= document.getElementById('first_name').value;
     var  last_Name= document.getElementById('last_name').value;
     var email= document.getElementById('email').value;
     var phone= document.getElementById('phone').value;
     var password= document.getElementById('password').value;
     var gender= document.getElementById('gender').value; 
     var reset_password= document.getElementById('reset_password').value; 
     var error= document.getElementById('error');
     var text = '' ;
 
 if(Name.length <3 && last_Name.length<3){
    text ='Please Enter Valid Name';
    error.innerHTML =text;
    return false;
 }
 else if(email.indexOf('@gmail.com')==-1 ){
text ='Please Enter Valid Gmail Address!';
error.innerHTML =text;
return false;
 }
 else if(phone.length !=11){
    text ='Please Enter Valid Number!'
    error.innerHTML =text
    return false;
 }
 else if( password.length >16 || password.length<8){
    text ='Please Enter Valid Password between 8 and 16'
    error.innerHTML =text
    return false;
 }
 else if( reset_password != password){
   text =' Confirm password must match the password '
   error.innerHTML =text
    return false; 
 }
 else if(gender===""){
    text ='Please Select a Gender'
    error.innerHTML =text
    return false;  
 }
 else {
    alert("Form Submitted Successfully")
    return true;
 }

 }

 //name not less than  3
 //email must have @gmail .com
 //number phone only 11 num
 //gender female or male just
 // password greater than 8 and less than 11
 //reset password