import { supabase } from "../supabaseClient"

export async function signUp(email, first_name, last_name, password, confirm_password, tandc) {
    if (first_name.length < 2) {
        return "Invalid first name"
    }
    if(first_name.includes(" ")){
        return "First name should have no spaces"
    }
    if(last_name.includes(" ")){
        return "Last name should have no spaces"
    }
    if (last_name.length < 2) {
        return "Invalid last name"
    }
    if (!email.includes("@") || !email.includes(".")) {
        return "Invalid email"
    }
    if (password.length < 8) {
        return "Password must be more than 8 characters long"
    }
    if (/\d/.test(password) == false) {
        return "Password must contain a number"
    }
    if (/[!@#$%^&*(),.?":{}|<>_\-\\[\]\/~`+=;]/.test(password) == false) {
        return "Password must contain a special character"
    }
    if (/[A-Z]/.test(password) == false) {
        return "Password must contain an uppercase letter"
    }
    if (/[a-z]/.test(password) == false) {
        return "Password must contain a lowecase letter"
    }
    if (password.trim() != confirm_password.trim()) {
        return "Passwords do not match"
    }
    if (!tandc) {
        return "You must agree to terms and conditions"
    }

    const { user, error } = await supabase.auth.signUp({
        email: email,
        password: password
    })

    if (error) {
        return error.message
    }
    const { data: { session }, sessionErrorMessage } = await supabase.auth.getSession()
    if (sessionErrorMessage){
        return sessionErrorMessage.message
    } 

    const { errorMessage } = await supabase.from('users')
        .insert({ 
            id: session.user.id, 
            full_name: first_name+'_'+last_name,
            cart: [],
            order_ids: [],
            payment_info: [],
        })

    if (errorMessage) {
        return errorMessage.message
    }

    
    return null
}



