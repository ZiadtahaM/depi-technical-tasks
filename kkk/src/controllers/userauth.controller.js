const registerservice=require('../services/registration.service')
const AuthService=require('../services/auth.service')
const{registerschema,loginsschema}=require('../validations/auth-schema')
class userauthcontroller{
    static  async register(req,res){
        try {
          const {error,value}=registerschema.validate(req.body)  
          if(error){
            return res.status(400).send({ message: error.details[0].message });
          }
          const user =await registerservice.registerUser(value)
          res.status(201).send({ message: 'User registered successfully.', user });
        } catch (error) {
            res.status(400).send({ message: error.message });
        }
    }
    static async login(req,res){
        try {
            const{error,value}=loginsschema.validate(req.body)
            if(error){
                return res.status(400).send({ message: error.details[0].message });
            }
            const {user,token}=await AuthService.login(value.email,value.password)
            res.status(200).send({ message: 'Logged in successfully.', user, token });
        } catch (error) {
            res.status(400).send({ message: error.message });
        }
    }
   

}
 module.exports=userauthcontroller