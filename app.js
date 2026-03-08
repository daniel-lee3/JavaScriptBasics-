// User is selecting between 2 options, they must select only 1
const optionOneSelected = false;
const optionTwoSelected = true;

if(optionOneSelected !== optionTwoSelected) {
    console.log("Pass")
} else if (optionOneSelected || optionTwoSelected) {
    console.log("You can only select 1 option")
} else {
    console.log("You must select something")
}
