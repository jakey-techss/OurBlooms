import React from 'react'
import TextBox from './textBox/TextBox'

const SignUpContent = () => {
    return (
        <form>
            <div>
                <div>
                    <TextBox label={"FIRST NAME"} title={"JOHN"} name={"FN"} isRequired={true} />
                    <TextBox label={"LAST NAME"} title={"DOE"} name={"LN"} isRequired={true} />
                </div>
                <TextBox label={"EMAIL"} title={"EXAMPLE@EXAMPLE.COM"} name={"E"} isRequired={true} />
                <TextBox label={"PASSWORD"} title={"*************"} name={"P"} isRequired={true} />
            </div>
        </form>
    )
}

export default SignUpContent