

const IntialValue ={
    counter:0
}

 const counterFun = (state= IntialValue , action)=>{

switch(action.type){

case "INCRIMENT":
    return{
        ...state,
        counter:state.counter + 1
    }
  case "DECREMENT":
    return{
        ...state,
        counter:state.counter - 1
    }  
    default: return state


}


}


export default counterFun;