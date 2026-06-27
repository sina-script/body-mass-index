let Modal_Screen;
let Continue_Button;
let Weight_Input;
let Height_Input;
let Result;
let Result_Number;
let Result_Text;
let Form;
let Close_Button;
let Weight_Small;
let Height_Small;




function Continue_Form(){

    if(Weight_Input.value.length==0||Height_Input.value.length==0)
        {
            window.alert(`Please enter Your "Weight" and Your "Height"`);
        }
    else if(isNaN(Weight_Input.value)==true||isNaN(Height_Input.value)==true){
            window.alert(`Please enter only number for "Weight" and "Height"`)
        }
    else
        {
            let Weight=Weight_Input.value;
            let Height=Height_Input.value;
            let Result=(Weight/(Math.pow(Height,2))).toFixed(2);
        
            Result_Number.innerHTML=Result;
        
            Modal_Screen.classList.remove("hidden");

            if(Result<18.5)
                {
                    Result_Text.innerHTML="Underweight";
                    Result_Number.classList.add("underweight");
                    Result_Text.classList.add("underweight");
                }
            else if(Result>=18.9&&Result<=24.9)
                {
                    Result_Text.innerHTML="Normal";
                    Result_Number.classList.add("normal");
                    Result_Text.classList.add("normal");
                }
            else
                {
                    Result_Text.innerHTML="Overweight";
                    Result_Number.classList.add("overweight");
                    Result_Text.classList.add("overweight");
                }
        }

}




function Close_Modal_Screen(){

    Modal_Screen.classList.add("hidden");
    Weight_Input.value="";
    Height_Input.value="";
    Weight_Small.innerHTML="";
    Height_Small.innerHTML="";

}




function Valid_Weight_Input(){

    if(Weight_Input.value.length==0)
        {
            Weight_Small.innerHTML="You did not enter your weight!";
        }
    else
        {
            Weight_Small.innerHTML="";
        }
        

}




function Valid_Height_Input(){

    if(Height_Input.value.length==0)
        {
            Height_Small.innerHTML="You did not enter your height!";
        }
        else
        {
            Height_Small.innerHTML="";
        }

}






function Load_Screen(){

    Modal_Screen=document.querySelector(".modal-screen");
    Continue_Button=document.querySelector(".continue-button");
    Weight_Input=document.querySelector(".weight-input");
    Height_Input=document.querySelector(".height-input");
    Result_Number=document.querySelector(".result-number");
    Result_Text=document.querySelector(".result-text");
    Form=document.querySelector(".form");
    Close_Button=document.querySelector(".close");
    Weight_Small=document.querySelector(".weight-small");
    Height_Small=document.querySelector(".height-small");

    Weight_Input.focus();
    

    Continue_Button.addEventListener("click",Continue_Form);
    Close_Button.addEventListener("click",Close_Modal_Screen);
    document.addEventListener("keydown",function(event){

        if(event.key=="Escape")
            {
                Close_Modal_Screen();
            }

    });
    Weight_Input.addEventListener("blur",Valid_Weight_Input);
    Height_Input.addEventListener("blur",Valid_Height_Input);

}