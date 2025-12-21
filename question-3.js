// Question #3
let userPassword = "";
// เริ่มเขียนโค้ดตรงนี้


 function checkPasswordStrength (userPassword) {
    if  (userPassword.length < 6) {
         return "Weak" ;
    } else if (userPassword.length >= 6 && userPassword.length <= 10) {
        return "Medium" ;
    } else (userPassword.length > 10); {
        return "Strong" ;
    }
                            
 } 

// ทดสอบฟังก์ชันด้วยรหัสผ่านตัวอย่าง
let userPassword1 = "ssswnalWadqQ"
console.log(checkPasswordStrength(userPassword1)); 
    
let userPassword2 = "TechUp"
console.log(checkPasswordStrength(userPassword2)); 
    
let userPassword3 = "abcde"
console.log(checkPasswordStrength(userPassword3));
    