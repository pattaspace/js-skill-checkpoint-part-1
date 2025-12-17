// Question #3
let userPassword = "";
// เริ่มเขียนโค้ดตรงนี้

 function checkPasswordStrength (userPassword) {
    if  (userPassword.length < 6) {
         return "Weak" ;
    }
        let userPassword = "Weak" ;
        console.log(userPassword) 
    

    if (userPassword.length >= 6 && userPassword.length <= 10) {
        return "Medium" ;
    }   
        let userPassword = "Medium" ;
        console.log(userPassword);
    

    if (userPassword.length > 10) {
        return "Strong" ;
    }
       let userPassword = "Strong" ;
       console.log(userPassword);
                            
 } 
