const IntialValue = {
    noOfCakes : 10
}

 const BuyCakeReducer = (state=IntialValue,action)=>{
switch(action.type){
    case "BuyCake":
    return{
        ...state,
        noOfCakes: state.noOfCakes -1
    }
      case "AddCake":
    return{
        ...state,
        noOfCakes: state.noOfCakes + 1
    }
    default : return state
}
}


export default BuyCakeReducer
