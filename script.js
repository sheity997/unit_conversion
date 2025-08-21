function convert_celsius_fahr(){
    const celsius_input = document.getElementById('celsius').value;
    console.log(celsius_input);
    const fahr_input = document.getElementById('fahrenheit');
    const fahr_result = (celsius_input*9/5)+32;
    fahr_input.value = fahr_result;
}

function convert_kg_pounds(){
    const kg_input = document.getElementById('kilo').value;
    console.log(kg_input);
    const pounds_input = document.getElementById('pounds');
    const pounds_result = (kg_input *2.2);
    pounds_input.value = pounds_result;

}

function convert_km_miles(){
    const km_input = document.getElementById('km').value;
    console.log(km_input);
    const miles_input = document.getElementById('miles');
    const miles_result = (km_input/1.609)
    miles_input.value = miles_result
}