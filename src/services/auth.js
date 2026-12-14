import { supabase } from "../supabaseClient"


export async function signUp(email, first_name, last_name, password, confirm_password, tandc) {
    if (first_name.length < 2) {
        return "Invalid first name"
    }
    if (first_name.includes(" ")) {
        first_name.trim()
    }
    if (last_name.includes(" ")) {
        last_name.trim()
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
        return "Password must contain a lowercase letter"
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
    if (sessionErrorMessage) {
        return sessionErrorMessage.message
    }

    const { errorMessage } = await supabase.from('users')
        .insert({
            id: session.user.id,
            full_name: first_name + '_' + last_name,
            cart: [],
            order_ids: [],
            payment_info: [],
        })

    if (errorMessage) {
        return errorMessage.message
    }

    return null

}

export async function login(email, password, remMe) {
    if (!email.includes("@") || !email.includes(".")) {
        return "Invalid email"
    }
    const { user, error } = await supabase.auth.signInWithPassword(
        {
            email: email,
            password: password
        }
    )

    if (error) {
        return error.message
    }

    return null

}


export async function logOut() {
    const { error } = await supabase.auth.signOut();
    if (error) {
        console.error('Error during logout:', error.message);
    }
}

export async function resetPassword(email) {
    
}