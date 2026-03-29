const joi=require("joi")


///////////////Validation in SingIN ////////////////////////////

const newDoctorschema = joi.object({
    firstName: joi.string()
        .required(),
    LastName: joi.string()
        .required(),
    email : joi.string()
        .email()
        .required(),
    password:joi.string()
         .pattern(new RegExp('^[a-zA-Z0-9]{3,30}$'))
         .required(),
    // password: joi.string()
    //      .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,30}$/)
    //      .required()
    //      .messages({
    //          'string.pattern.base': 'Password must contain at least one uppercase letter, one lowercase letter, one digit, and one special character.',
    //          'string.empty': 'Password is required.'
    //      }),
    
    // repeat_password: joi.ref('password'),

});
///////////////Validation in Login ////////////////////////////
const LoginSchema = joi.object({
    
    email : joi.string()
        .email()
        .required(),
    password: joi.string()
        .pattern(new RegExp('^[a-zA-Z0-9]{3,30}$'))
        .required(),

    // password: joi.string()
    // .regex(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,30}$/)
    // .required()
    // .messages({
    //     'string.pattern.base': 'Password must contain at least one uppercase letter, one lowercase letter, one digit, and one special character.',
    //     'string.empty': 'Password is required.'
    // }),
    repeat_password: joi.ref('password'),

})
module.exports ={
    newDoctorschema,
    LoginSchema,
}