export const API_KEY = "AIzaSyBzG03yxcL4J0Q-6du41TOdWTbpcQpu1r8";


export const valueConverter = (value) => {
    if(value >= 1000000){
        return Math.floor(value/1000000)+"M";
    }
    else if (value >= 1000){
        return Math.floor(value/1000)+"K";
    }
    else{
        return value;
    }
}