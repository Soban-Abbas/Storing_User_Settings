exports.capitalizeFirstLetter=(value)=>{
    
    const updatedValue = value.charAt(0).toUpperCase() + value.slice(1);
    return updatedValue;
}