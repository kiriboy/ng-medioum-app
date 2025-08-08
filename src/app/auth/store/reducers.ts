import { createFeature, createReducer, on } from "@ngrx/store";
import { authActions } from "./actions";
import { AuthStateInterface } from "../types/authState.interface";

const initialState: AuthStateInterface = {
    isSubmitting:false,
    isLoading:false,
    currentUser:undefined,
    validationErrors:null
}


// create a reducer inside of the create feature. we use createFeature for easy use of create reducer. 
const authFeature = createFeature({
    name:'auth',
    reducer:createReducer(
        initialState,
        on(authActions.register,(state)=>({...state,isSubmitting:true, validationErrors:null})),
        on(authActions.registerSuccess,(state,action)=>({...state,isSubmitting:true, currentUser:action.currentUser})),
        on(authActions.registerFailure,(state,action)=>({...state,isSubmitting:true, validationErrors:action.errors})),
    )
})


export const {
    name:authFeatureKey,
    reducer:authReducer, 
    selectIsSubmitting,
    selectIsLoading,
    selectCurrentUser,
    selectValidationErrors
} = authFeature