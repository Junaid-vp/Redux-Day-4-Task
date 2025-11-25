import BuyCakeReducer from "../BuyCake"
import counterFun from '../Counter'
import {createStore,applyMiddleware} from "redux"
import {combineReducers} from 'redux'
import {logger} from 'redux-logger'
import {composeWithDevTools} from '@redux-devtools/extension'

const reducerRoot =combineReducers({
counter : counterFun,
buyCake : BuyCakeReducer
})

const store = createStore(reducerRoot,composeWithDevTools())

export default store